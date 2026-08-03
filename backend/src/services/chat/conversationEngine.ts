import {
  businessTypePrompt,
  resolveBusinessType,
  resolveProjectType,
  projectTypePrompt,
  type ChatProjectTypeId,
  type WhatsappBusinessTypeId,
} from '../../data/businessTypes.js';
import {
  resolveTemplateForProjectType,
  templatePromptForProjectType,
} from '../../data/projectTemplateChoices.js';
import {
  buildConfigFromAnswers,
  type WhatsappAnswers,
} from '../../data/sampleConfigs.js';
import {
  buildPayAndPublishUrl,
  buildPreviewUrl,
  createPreviewToken,
} from './previewUtils.js';

export type ConversationStep =
  | 'business_type'
  | 'project_type'
  | 'template_choice'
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
    `Welcome to SiteGen Pro! I will help you build your business presence in a few quick questions.\n\n` +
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
      reply: `${welcomeMessage(useMarkdown)}\n\n${projectTypePrompt()}`,
      nextStep: 'project_type',
      answers: {},
      configData: null,
      previewToken: null,
      setHasWelcomed: true,
    };
  }

  if (!ctx.hasWelcomed) {
    const typeOnFirst =
      ctx.step === 'project_type'
        ? resolveProjectType(text)
        : ctx.step === 'business_type'
          ? resolveBusinessType(text)
          : null;
    if (!typeOnFirst) {
      return {
        reply: `${welcomeMessage(useMarkdown)}\n\n${
          ctx.step === 'project_type' ? projectTypePrompt() : businessTypePrompt()
        }`,
        nextStep: ctx.step,
        answers,
        setHasWelcomed: true,
        welcomeOnly: true,
      };
    }
    ctx = { ...ctx, hasWelcomed: true };
  }

  switch (ctx.step) {
    case 'project_type':
    case 'business_type': {
      const type = ctx.step === 'project_type' ? resolveProjectType(text) : resolveBusinessType(text);
      if (!type) {
        reply = `I didn't recognize that type.\n\n${
          ctx.step === 'project_type' ? projectTypePrompt() : businessTypePrompt()
        }`;
        break;
      }
      answers.projectType = type;
      if (ctx.step === 'business_type') {
        (answers as Record<string, unknown>).businessType = type;
        nextStep = 'business_name';
        reply = `Great! What is your ${bold('business name', useMarkdown)}?`;
        break;
      }

      if (type === 'website') {
        nextStep = 'business_type';
        reply = `Great! ${businessTypePrompt()}`;
        break;
      }

      nextStep = 'template_choice';
      reply = `Great! ${templatePromptForProjectType(type as ChatProjectTypeId)}`;
      break;
    }
    case 'template_choice': {
      const projectType = answers.projectType;
      if (projectType !== 'business-card' && projectType !== 'mini-site') {
        nextStep = 'project_type';
        reply = `Please choose a valid project type first.\n\n${projectTypePrompt()}`;
        break;
      }
      const templateId = resolveTemplateForProjectType(projectType, text);
      if (!templateId) {
        reply = `I didn't recognize that template.\n\n${templatePromptForProjectType(projectType)}`;
        break;
      }
      answers.templateId = templateId;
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
      const configBusinessType = String((configData as { businessType?: string })?.businessType ?? '');
      const activeType = answers.projectType ?? (answers as Record<string, string | undefined>).businessType;
      if (!configData || !activeType || !configBusinessType) {
        return {
          reply: `Something went wrong. Reply ${bold('restart', useMarkdown)} to try again.`,
          nextStep: 'project_type',
          answers: {},
        };
      }
      const token = createPreviewToken();
      const previewUrl = buildPreviewUrl(configBusinessType, token, activeType, answers.templateId);
      const payUrl = buildPayAndPublishUrl(configBusinessType, token, activeType, answers.templateId);
      reply =
        `Your website preview is ready!\n\n` +
        `${answers.businessName} (${activeType})\n` +
        `${previewUrl}\n\n` +
        `You can edit this project anytime in the app before payment:\n` +
        `${payUrl}\n\n` +
        `Next steps:\n` +
        `1) Open preview link to review the design\n` +
        `2) Open app link to edit details and continue payment\n` +
        `3) After payment, your live shareable link will be generated automatically\n\n` +
        `Tip: After login in app, you can also manage it from My Projects.\n\n` +
        `Reply ${bold('restart', useMarkdown)} to build another.`;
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
        (ctx.previewToken && answers.projectType
          ? buildPreviewUrl('salon', ctx.previewToken, answers.projectType as WhatsappBusinessTypeId)
          : '');
      break;
    }
    default:
      reply = `Reply ${bold('restart', useMarkdown)} to begin.`;
  }

  return { reply, nextStep, answers };
}
