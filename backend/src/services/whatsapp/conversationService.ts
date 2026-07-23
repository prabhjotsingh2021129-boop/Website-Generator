import {
  projectTypePrompt,
  resolveProjectType,
} from '../../data/businessTypes.js';
import { WhatsappSessionModel } from '../../models/WhatsappSession.js';
import {
  processConversationMessage,
  welcomeMessage,
  type ChatAnswers,
} from '../chat/conversationEngine.js';
import { sendWhatsappText } from './whatsappApi.js';

async function getOrCreateSession(phone: string) {
  let session = await WhatsappSessionModel.findOne({ phone });
  if (!session) {
    session = await WhatsappSessionModel.create({ phone, step: 'project_type', answers: {} });
  }
  return session;
}

export async function handleIncomingText(
  phone: string,
  text: string,
  messageId: string,
): Promise<void> {
  const session = await getOrCreateSession(phone);

  if (session.processedMessageIds?.includes(messageId)) return;

  const lower = text.toLowerCase();
  if (lower === 'restart' || lower === 'start') {
    await sendWhatsappText(phone, `${welcomeMessage(true)}\n\n${projectTypePrompt()}`);
    await WhatsappSessionModel.updateOne(
      { phone },
      {
        $set: {
          step: 'project_type',
          answers: {},
          configData: null,
          previewToken: null,
          hasWelcomed: true,
        },
        $addToSet: { processedMessageIds: messageId },
      },
    );
    return;
  }

  if (!session.hasWelcomed) {
    const typeOnFirst =
      session.step === 'project_type' || session.step === 'business_type'
        ? resolveProjectType(text)
        : null;
    if (!typeOnFirst) {
      await sendWhatsappText(phone, `${welcomeMessage(true)}\n\n${projectTypePrompt()}`);
      await WhatsappSessionModel.updateOne(
        { phone },
        { $set: { hasWelcomed: true }, $addToSet: { processedMessageIds: messageId } },
      );
      return;
    }
    await sendWhatsappText(phone, welcomeMessage(true));
    await WhatsappSessionModel.updateOne({ phone }, { $set: { hasWelcomed: true } });
    session.hasWelcomed = true;
  }

  const result = processConversationMessage(
    {
      step: session.step,
      hasWelcomed: session.hasWelcomed,
      answers: (session.answers ?? {}) as ChatAnswers,
      previewToken: session.previewToken,
    },
    text,
    true,
  );

  if (result.welcomeOnly) {
    await sendWhatsappText(phone, result.reply);
    await WhatsappSessionModel.updateOne(
      { phone },
      { $set: { hasWelcomed: true }, $addToSet: { processedMessageIds: messageId } },
    );
    return;
  }

  const update: Record<string, unknown> = {
    step: result.nextStep,
    answers: result.answers,
  };
  if (result.setHasWelcomed) update.hasWelcomed = true;
  if (result.configData !== undefined) update.configData = result.configData;
  if (result.previewToken !== undefined) update.previewToken = result.previewToken;

  await WhatsappSessionModel.updateOne(
    { phone },
    { $set: update, $addToSet: { processedMessageIds: messageId } },
  );

  await sendWhatsappText(phone, result.reply);
}

export { getPreviewByToken } from '../chat/previewService.js';
