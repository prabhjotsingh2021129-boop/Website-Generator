import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templatesDir = path.join(__dirname, '..', 'src', 'templates');
const registryPath = path.join(templatesDir, 'previewRegistry.tsx');
const registry = ts.createSourceFile(
  registryPath, fs.readFileSync(registryPath, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX,
);
const registered = new Set();
const errors = [];

function inspect(node) {
  if (
    ts.isCallExpression(node) &&
    node.expression.kind === ts.SyntaxKind.ImportKeyword &&
    node.arguments.length > 0 &&
    ts.isStringLiteral(node.arguments[0])
  ) {
    const target = node.arguments[0].text;
    if (target.startsWith('@templates/') && target.endsWith('/src/App')) {
      registered.add(target.slice('@templates/'.length, -'/src/App'.length));
    }
  }
  ts.forEachChild(node, inspect);
}
inspect(registry);

function findTemplates(dir, prefix = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_') ||
        entry.name.startsWith('.') || ['node_modules', 'dist'].includes(entry.name)) continue;
    const relative = path.join(prefix, entry.name);
    const absolute = path.join(dir, entry.name);
    if (entry.name === 'src' && fs.existsSync(path.join(absolute, 'App.tsx'))) {
      if (!registered.has(prefix)) errors.push(`Unregistered template: ${prefix}`);
    } else {
      findTemplates(absolute, relative);
    }
  }
}
findTemplates(templatesDir);

if (registered.size === 0) errors.push('No templates registered for preview.');
for (const template of registered) {
  const appPath = path.join(templatesDir, template, 'src', 'App.tsx');
  if (!fs.existsSync(appPath)) {
    errors.push(`[${template}] missing src/App.tsx`);
    continue;
  }
  const source = ts.createSourceFile(
    appPath, fs.readFileSync(appPath, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX,
  );
  for (const diagnostic of source.parseDiagnostics) {
    errors.push(`[${template}] ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`);
  }
  console.log(`✓ ${template}`);
}

for (const error of errors) console.error(error);
console.log(`${registered.size} preview templates checked; ${errors.length} errors.`);
process.exitCode = errors.length > 0 ? 1 : 0;
