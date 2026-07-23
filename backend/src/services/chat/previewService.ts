import type { WhatsappAnswers } from '../../data/sampleConfigs.js';
import { TelegramSessionModel } from '../../models/TelegramSession.js';
import { WhatsappSessionModel } from '../../models/WhatsappSession.js';

export async function getPreviewByToken(token: string) {
  const telegram = await TelegramSessionModel.findOne({ previewToken: token }).lean();
  if (telegram?.configData) {
    const cfg = telegram.configData as { businessType?: string };
    return {
      businessType: cfg.businessType ?? 'salon',
      configData: telegram.configData,
      businessName: (telegram.answers as WhatsappAnswers)?.businessName,
    };
  }

  const whatsapp = await WhatsappSessionModel.findOne({ previewToken: token }).lean();
  if (whatsapp?.configData) {
    const cfg = whatsapp.configData as { businessType?: string };
    return {
      businessType: cfg.businessType ?? 'salon',
      configData: whatsapp.configData,
      businessName: (whatsapp.answers as WhatsappAnswers)?.businessName,
    };
  }

  return null;
}
