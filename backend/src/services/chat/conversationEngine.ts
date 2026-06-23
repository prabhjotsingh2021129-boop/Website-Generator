import {
  businessTypePrompt,
  resolveBusinessType,
  type WhatsappBusinessTypeId,
} from '../../data/businessTypes.js';
import {
  buildConfigFromAnswers,
  type WhatsappAnswers,
} from '../../data/sampleConfigs.js';
import { buildPreviewUrl, createPreviewToken } from './previewUtils.js';

export type ConversationStep =
  | 'business_type'
  | 'business_name'
  | 'owner_name'
  | 'phone'
  | 'city'
  | 'address'
  | 'done';

export type ChatAnswers = WhatsappAnswers;

export type ConversationContext = {
  step: ConversationStep;
  hasWelcomed: boolean;
  answers: ChatAnswers;
  previewToken?: string | null;
};

export type ConversationResult = {
  reply: string;
  nextStep: ConversationStep;
  answers: ChatAnswers;
  configData?: Record<string, unknown> | null;
  previewToken?: string | null;
  setHasWelcomed?: boolean;
  /** Welcome sent; do not advance step yet. */
  welcomeOnly?: boolean;
  /** Flow finished at address step. */
  completed?: boolean;
};

function bold(text: string, useMarkdown: boolean): string {
  return useMarkdown ? `*${text}*` : text;
}

export function welcomeMessage(useMarkdown: boolean): string {
  const restart = bold('restart', useMarkdown);
  return (
    `Welcome to SiteGen Pro! I will help you build a website preview in a few quick questions.\n\n` +
    `Reply ${restart} anytime to start over.`
  );
}

export function processConversationMessage(
  ctx: ConversationContext,
  text: string,
  useMarkdown = false,
): ConversationResult {
  const answers = { ...ctx.answers };
  let nextStep = ctx.step;
  let reply = '';

  const lower = text.toLowerCase();
  if (lower === 'restart' || lower === 'start') {
    return {
      reply: `${welcomeMessage(useMarkdown)}\n\n${businessTypePrompt()}`,
      nextStep: 'business_type',
      answers: {},
      configData: null,
      previewToken: null,
      setHasWelcomed: true,
    };
  }

  if (!ctx.hasWelcomed) {
    const typeOnFirst = ctx.step === 'business_type' ? resolveBusinessType(text) : null;
    if (!typeOnFirst) {
      return {
        reply: `${welcomeMessage(useMarkdown)}\n\n${businessTypePrompt()}`,
        nextStep: ctx.step,
        answers,
        setHasWelcomed: true,
        welcomeOnly: true,
      };
    }
    ctx = { ...ctx, hasWelcomed: true };
  }

  switch (ctx.step) {
    case 'business_type': {
      const type = resolveBusinessType(text);
      if (!type) {
        reply = `I didn't recognize that type.\n\n${businessTypePrompt()}`;
        break;
      }
      answers.businessType = type;
      nextStep = 'business_name';
      reply = `Great! What is your ${bold('business name', useMarkdown)}?`;
      break;
    }
    case 'business_name': {
      if (text.length < 2) {
        reply = 'Please send a business name (at least 2 characters).';
        break;
      }
      answers.businessName = text;
      nextStep = 'owner_name';
      reply = `Who is the ${bold('owner name', useMarkdown)} shown on the site?`;
      break;
    }
    case 'owner_name': {
      if (text.length < 2) {
        reply = 'Please send an owner name (at least 2 characters).';
        break;
      }
      answers.ownerName = text;
      nextStep = 'phone';
      reply = `What ${bold('phone number', useMarkdown)} should customers call? (e.g. +91 98765 43210)`;
      break;
    }
    case 'phone': {
      if (text.replace(/\D/g, '').length < 8) {
        reply = 'Please send a valid phone number.';
        break;
      }
      answers.phone = text;
      nextStep = 'city';
      reply = `Which ${bold('city', useMarkdown)} is your business in?`;
      break;
    }
    case 'city': {
      if (text.length < 2) {
        reply = 'Please send your city name.';
        break;
      }
      answers.city = text;
      nextStep = 'address';
      reply = `What is your business ${bold('address', useMarkdown)}?`;
      break;
    }
    case 'address': {
      if (text.length < 5) {
        reply = 'Please send a fuller address (at least 5 characters).';
        break;
      }
      answers.address = text;
      const configData = buildConfigFromAnswers(answers);
      if (!configData || !answers.businessType) {
        return {
          reply: `Something went wrong. Reply ${bold('restart', useMarkdown)} to try again.`,
          nextStep: 'business_type',
          answers: {},
        };
      }
      const token = createPreviewToken();
      const previewUrl = buildPreviewUrl(answers.businessType, token);
      reply =
        `Your website preview is ready!\n\n` +
        `${answers.businessName} (${answers.businessType})\n` +
        `${previewUrl}\n\n` +
        `Open the link to view your site. Reply ${bold('restart', useMarkdown)} to build another.`;
      return {
        reply,
        nextStep: 'done',
        answers,
        configData,
        previewToken: token,
        completed: true,
      };
    }
    case 'done': {
      reply =
        `You already have a preview. Reply ${bold('restart', useMarkdown)} to create a new website.\n\n` +
        (ctx.previewToken && answers.businessType
          ? buildPreviewUrl(answers.businessType as WhatsappBusinessTypeId, ctx.previewToken)
          : '');
      break;
    }
    default:
      reply = `Reply ${bold('restart', useMarkdown)} to begin.`;
  }

  return { reply, nextStep, answers };
}
