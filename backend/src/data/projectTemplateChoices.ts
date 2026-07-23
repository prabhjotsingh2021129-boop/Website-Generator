import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ChatProjectTypeId } from './businessTypes.js';

type TemplateChoice = { id: string; label: string };
type TemplateProjectType = Extract<ChatProjectTypeId, 'business-card' | 'mini-site'>;

const TEMPLATE_ROOTS: Record<TemplateProjectType, string> = {
  'business-card': 'business-card',
  'mini-site': 'mini-site',
};

const FALLBACK_TEMPLATE_CHOICES: Record<TemplateProjectType, TemplateChoice[]> = {
  'business-card': [
    { id: 'classic-card', label: 'Classic Card' },
    { id: 'modern-card', label: 'Modern Card' },
  ],
  'mini-site': [
    { id: 'starter-mini', label: 'Starter Mini Site' },
    { id: 'showcase-mini', label: 'Showcase Mini Site' },
  ],
};

function toTitleCase(input: string): string {
  return input
    .split(/[-_]/g)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function toTemplateId(dirName: string, projectType: TemplateProjectType): string {
  const suffix = projectType === 'business-card' ? '-card' : '-mini';
  return dirName.endsWith(suffix) ? dirName : `${dirName}${suffix}`;
}

function discoverTemplateChoices(projectType: TemplateProjectType): TemplateChoice[] {
  try {
    const currentFilePath = fileURLToPath(import.meta.url);
    const backendSrcPath = path.resolve(path.dirname(currentFilePath), '..', '..');
    const templatesPath = path.resolve(backendSrcPath, '..', 'src', 'templates', TEMPLATE_ROOTS[projectType]);
    const entries = fs.readdirSync(templatesPath, { withFileTypes: true });

    const discovered = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((dirName) => {
        const appPath = path.join(templatesPath, dirName, 'src', 'App.tsx');
        return fs.existsSync(appPath);
      })
      .sort((a, b) => a.localeCompare(b))
      .map((dirName) => ({
        id: toTemplateId(dirName, projectType),
        label: toTitleCase(dirName),
      }));

    return discovered.length > 0 ? discovered : FALLBACK_TEMPLATE_CHOICES[projectType];
  } catch {
    return FALLBACK_TEMPLATE_CHOICES[projectType];
  }
}

const TEMPLATE_CHOICES: Record<TemplateProjectType, TemplateChoice[]> = {
  'business-card': discoverTemplateChoices('business-card'),
  'mini-site': discoverTemplateChoices('mini-site'),
};

export function templatePromptForProjectType(projectType: ChatProjectTypeId): string {
  const choices =
    projectType === 'business-card' || projectType === 'mini-site'
      ? TEMPLATE_CHOICES[projectType]
      : null;
  if (!choices) return '';
  const lines = choices.map((choice, index) => `${index + 1}. ${choice.label}`);
  return `Choose your template (reply with a number):\n${lines.join('\n')}`;
}

export function resolveTemplateForProjectType(
  projectType: ChatProjectTypeId,
  input: string,
): string | null {
  const choices =
    projectType === 'business-card' || projectType === 'mini-site'
      ? TEMPLATE_CHOICES[projectType]
      : null;
  if (!choices) return null;
  const trimmed = input.trim().toLowerCase();
  const asNumber = Number.parseInt(trimmed, 10);
  if (!Number.isNaN(asNumber) && asNumber >= 1 && asNumber <= choices.length) {
    return choices[asNumber - 1].id;
  }
  const byId = choices.find((choice) => choice.id === trimmed);
  if (byId) return byId.id;
  const byLabel = choices.find((choice) => choice.label.toLowerCase().includes(trimmed));
  return byLabel?.id ?? null;
}
