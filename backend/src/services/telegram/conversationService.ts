import { projectTypePrompt, resolveProjectType } from '../../data/businessTypes.js';
import { TelegramSessionModel } from '../../models/TelegramSession.js';
import {
  processConversationMessage,
  welcomeMessage,
  type ChatAnswers,
} from '../chat/conversationEngine.js';
import { sendTelegramText } from './telegramApi.js';

async function getOrCreateSession(chatId: string) {
  let session = await TelegramSessionModel.findOne({ chatId });
  if (!session) {
    session = await TelegramSessionModel.create({ chatId, step: 'project_type', answers: {} });
  }
  return session;
}

export async function handleIncomingText(
  chatId: string,
  text: string,
  messageId: string,
): Promise<void> {
  const session = await getOrCreateSession(chatId);

  if (session.processedMessageIds?.includes(messageId)) return;

  const lower = text.toLowerCase();
  if (lower === 'restart' || lower === 'start') {
    await sendTelegramText(chatId, `${welcomeMessage(false)}\n\n${projectTypePrompt()}`);
    await TelegramSessionModel.updateOne(
      { chatId },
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
      await sendTelegramText(chatId, `${welcomeMessage(false)}\n\n${projectTypePrompt()}`);
      await TelegramSessionModel.updateOne(
        { chatId },
        { $set: { hasWelcomed: true }, $addToSet: { processedMessageIds: messageId } },
      );
      return;
    }
    await sendTelegramText(chatId, welcomeMessage(false));
    await TelegramSessionModel.updateOne({ chatId }, { $set: { hasWelcomed: true } });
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
    false,
  );

  if (result.welcomeOnly) {
    await sendTelegramText(chatId, result.reply);
    await TelegramSessionModel.updateOne(
      { chatId },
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

  await TelegramSessionModel.updateOne(
    { chatId },
    { $set: update, $addToSet: { processedMessageIds: messageId } },
  );

  await sendTelegramText(chatId, result.reply);
}
