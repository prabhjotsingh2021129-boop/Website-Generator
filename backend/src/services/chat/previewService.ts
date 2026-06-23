import type { WhatsappAnswers } from '../../data/sampleConfigs.js';
import { TelegramSessionModel } from '../../models/TelegramSession.js';
import { WhatsappSessionModel } from '../../models/WhatsappSession.js';

export async function getPreviewByToken(token: string) {
  const telegram = await TelegramSessionModel.findOne({ previewToken: token }).lean();
  if (telegram?.configData) {
    return {
      businessType: (telegram.answers as WhatsappAnswers)?.businessType,
      configData: telegram.configData,
      businessName: (telegram.answers as WhatsappAnswers)?.businessName,
    };
  }

  const whatsapp = await WhatsappSessionModel.findOne({ previewToken: token }).lean();
  if (whatsapp?.configData) {
    return {
      businessType: (whatsapp.answers as WhatsappAnswers)?.businessType,
      configData: whatsapp.configData,
      businessName: (whatsapp.answers as WhatsappAnswers)?.businessName,
    };
  }

  return null;
}
