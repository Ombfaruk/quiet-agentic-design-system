// Builds the AI docs that tools read from the Storybook site:
//   llms.txt        short index with links
//   llms-full.txt   every rule, map and component contract in one file
//   components.json manifest: name, import, props, use for, never, checks
//   md/...          one markdown page per doc and per component
// Source: AGENTS.md, docs/*.md, each component's stories contract and props.
// Usage: node scripts/build-ai-docs.mjs [outDir]   (default storybook-static)
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.resolve(root, process.argv[2] ?? 'storybook-static');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
export const SITE = 'https://ombfaruk.github.io/quiet-agentic-design-system/';
const REPO = 'https://github.com/Ombfaruk/quiet-agentic-design-system';

const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const parse = (file) => ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const storyId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function walk(node, fn) { fn(node); ts.forEachChild(node, (c) => walk(c, fn)); }
const propName = (n) => (n.name && (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name)) ? n.name.text : undefined);

function readStories(file) {
  const sf = parse(file);
  let title, component, description;
  const imports = {};
  walk(sf, (n) => {
    if (ts.isImportDeclaration(n) && n.importClause?.namedBindings && ts.isNamedImports(n.importClause.namedBindings)) {
      for (const el of n.importClause.namedBindings.elements) imports[el.name.text] = n.moduleSpecifier.text;
    }
    if (ts.isPropertyAssignment(n)) {
      const k = propName(n);
      if (k === 'title' && !title && ts.isStringLiteral(n.initializer)) title = n.initializer.text;
      if (k === 'component' && !component && ts.isIdentifier(n.initializer)) component = n.initializer.text;
      if (k === 'component' && !description && (ts.isNoSubstitutionTemplateLiteral(n.initializer) || ts.isStringLiteral(n.initializer))) description = n.initializer.text;
    }
  });
  return { title, component, description, from: component ? imports[component] : undefined };
}

function contract(text = '') {
  const pick = (label) => {
    const m = text.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*[A-Z][^*]+:\\*\\*|$)`));
    return m ? m[1].trim() : undefined;
  };
  const what = pick('What it is') ?? (text.split(/\n\s*\*\*/)[0].trim() || undefined);
  const figma = what?.match(/Figma:\s*([^.]+)\./)?.[1]?.trim();
  return { whatItIs: what, figma, useFor: pick('Use for'), never: pick('Never'), checks: pick('Checks') };
}

function readProps(file, name) {
  const sf = parse(file);
  const docOf = (n) => ts.getJSDocCommentsAndTags(n).map((d) => (typeof d.comment === 'string' ? d.comment : (d.comment ?? []).map((c) => c.text).join(''))).join(' ').trim();
  let iface, defaults = {};
  walk(sf, (n) => {
    if ((ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) && n.name.text === `${name}Props`) iface = n;
    if ((ts.isArrowFunction(n) || ts.isFunctionExpression(n) || ts.isFunctionDeclaration(n)) && !Object.keys(defaults).length) {
      const p = n.parameters[0];
      if (p && ts.isObjectBindingPattern(p.name)) {
        for (const el of p.name.elements) if (el.initializer && ts.isIdentifier(el.name)) defaults[el.name.text] = el.initializer.getText(sf);
      }
    }
  });
  if (!iface) return { props: [], extends: undefined };
  if (ts.isTypeAliasDeclaration(iface) && !ts.isTypeLiteralNode(iface.type)) return { props: [], extends: iface.type.getText(sf) };
  const members = ts.isInterfaceDeclaration(iface) ? iface.members : ts.isTypeLiteralNode(iface.type) ? iface.type.members : [];
  const ext = ts.isInterfaceDeclaration(iface) ? iface.heritageClauses?.flatMap((h) => h.types.map((t) => t.getText(sf))) : undefined;
  const props = members.filter(ts.isPropertySignature).map((m) => ({
    name: propName(m),
    type: m.type ? m.type.getText(sf).replace(/\s+/g, ' ') : 'unknown',
    required: !m.questionToken,
    ...(defaults[propName(m)] !== undefined ? { default: defaults[propName(m)] } : {}),
    description: docOf(m) || undefined,
  }));
  return { props, extends: ext?.length ? ext.join(', ') : undefined };
}

export function collect() {
  const exported = new Set([...read('src/index.ts').matchAll(/export \{([^}]*)\}/g)].flatMap((m) => m[1].split(',').map((s) => s.trim()).filter((s) => s && !s.startsWith('type '))));
  const dirs = ['src/components', 'src/patterns'];
  const items = [];
  for (const d of dirs) {
    for (const f of fs.readdirSync(path.join(root, d), { recursive: true })) {
      if (!String(f).endsWith('.stories.tsx')) continue;
      const file = path.join(root, d, String(f));
      const s = readStories(file);
      if (!s.title) continue;
      const c = contract(s.description);
      const isPattern = d === 'src/patterns';
      let props = { props: [], extends: undefined };
      if (s.component && s.from) {
        const target = path.resolve(path.dirname(file), s.from) + '.tsx';
        if (fs.existsSync(target)) props = readProps(target, s.component);
      }
      const parts = s.title.split('/');
      items.push({
        name: isPattern ? parts.at(-1) : s.component ?? parts.at(-1),
        kind: isPattern ? 'pattern' : 'component',
        title: s.title,
        category: parts.length > 2 ? parts[1] : parts[0],
        figma: c.figma,
        import: !isPattern && s.component && exported.has(s.component) ? `import { ${s.component} } from 'quiet-agentic-design-system';` : undefined,
        storybook: `${SITE}?path=/docs/${storyId(s.title)}--docs`,
        markdown: `${SITE}md/${isPattern ? 'patterns' : 'components'}/${slug(parts.at(-1))}.md`,
        source: `${REPO}/blob/main/${path.relative(root, file).replace(/\\/g, '/')}`,
        whatItIs: c.whatItIs, useFor: c.useFor, never: c.never, checks: c.checks,
        extends: props.extends,
        props: props.props,
      });
    }
  }
  return items.sort((a, b) => a.title.localeCompare(b.title));
}

function componentMd(c) {
  const lines = [`# ${c.name}`, '', `${c.kind === 'pattern' ? 'Pattern' : 'Component'} · ${c.title}${c.figma ? ` · Figma: ${c.figma}` : ''}`, ''];
  if (c.import) lines.push('```tsx', c.import, '```', '');
  const cap = (v) => v.charAt(0).toUpperCase() + v.slice(1);
  for (const [h, v] of [['What it is', c.whatItIs], ['Use for', c.useFor], ['Never', c.never], ['Checks', c.checks]]) if (v) lines.push(`## ${h}`, '', cap(v), '');
  if (c.props.length) {
    lines.push('## Props', '', '| Prop | Type | Default | Notes |', '| --- | --- | --- | --- |');
    for (const p of c.props) lines.push(`| \`${p.name}\`${p.required ? ' (required)' : ''} | \`${p.type.replace(/\|/g, '\\|')}\` | ${p.default ? `\`${p.default}\`` : ''} | ${(p.description ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`);
    if (c.extends) lines.push('', `Also takes the attributes of \`${c.extends}\`.`);
    lines.push('');
  } else if (c.extends) lines.push('## Props', '', `Takes the attributes of \`${c.extends}\`.`, '');
  lines.push(`Live: ${c.storybook}`, `Source: ${c.source}`, '');
  return lines.join('\n');
}

const docPages = [
  { file: 'AGENTS.md', md: 'agents.md', title: 'AGENTS.md: entry point', note: 'What this is, the rules, where things live.' },
  { file: 'docs/rules.md', md: 'rules.md', title: 'Rules', note: 'Testable rules with values and the check behind each.' },
  { file: 'docs/decision-map.md', md: 'decision-map.md', title: 'Decision map', note: 'Which component to use for which job.' },
  { file: 'docs/newpart.md', md: 'newpart.md', title: 'NewPart tokens', note: 'Values Figma hardcodes, kept as labelled tokens.' },
  { file: 'docs/contrast-findings.md', md: 'contrast-findings.md', title: 'Contrast findings', note: 'Known token pairs below WCAG AA.' },
  { file: 'CHANGELOG.md', md: 'changelog.md', title: 'Changelog', note: 'What changed in each version.' },
];

export function build(dir = outDir) {
  const items = collect();
  const comps = items.filter((i) => i.kind === 'component');
  const patterns = items.filter((i) => i.kind === 'pattern');
  fs.mkdirSync(path.join(dir, 'md', 'components'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'md', 'patterns'), { recursive: true });

  for (const p of docPages) fs.writeFileSync(path.join(dir, 'md', p.md), read(p.file));
  for (const c of items) fs.writeFileSync(path.join(dir, 'md', c.kind === 'pattern' ? 'patterns' : 'components', `${slug(c.title.split('/').at(-1))}.md`), componentMd(c));

  const manifest = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    name: pkg.name, version: pkg.version, description: pkg.description,
    storybook: SITE, repository: REPO, figmaFile: 'wBEY4b6FJEwgzlgqR4PZSp',
    styles: "import 'quiet-agentic-design-system/styles.css';",
    modes: { brand: ['mono', 'blue', 'forest'], theme: ['light', 'dark'], density: ['compact', 'default', 'comfortable'], setOn: 'data-brand, data-theme, data-density on <html> or any wrapper' },
    docs: Object.fromEntries(docPages.map((p) => [p.md.replace('.md', ''), `${SITE}md/${p.md}`])),
    components: comps, patterns,
  };
  fs.writeFileSync(path.join(dir, 'components.json'), JSON.stringify(manifest, null, 2) + '\n');

  const byCat = {};
  for (const c of comps) (byCat[c.category] ??= []).push(c);
  const short = (s = '') => s.replace(/\s+/g, ' ').split(/(?<=\.)\s/)[0];
  const llms = [
    `# Quiet Agentic Design System`, '',
    `> ${comps.length} React components, 78 icons and tokens coded from Omar's Figma design system, with docs written for AI agents. Version ${pkg.version}. Tokens only, 3 brands × light/dark × 3 densities, every component tested with axe.`, '',
    'Read AGENTS.md first, then the rules and the decision map. Each component page has a contract: what it is, use for, never, checks, and its props.', '',
    '## Start here', '',
    ...docPages.map((p) => `- [${p.title}](${SITE}md/${p.md}): ${p.note}`),
    `- [components.json](${SITE}components.json): machine-readable manifest of every component and its props.`,
    `- [llms-full.txt](${SITE}llms-full.txt): all of the above in one file.`, '',
    ...Object.entries(byCat).flatMap(([cat, list]) => [`## Components: ${cat}`, '', ...list.map((c) => `- [${c.name}](${c.markdown}): ${short(c.whatItIs)}`), '']),
    '## Patterns', '', ...patterns.map((p) => `- [${p.name}](${p.markdown}): ${short(p.whatItIs) || 'Components working together.'}`), '',
    '## Optional', '', `- [Storybook](${SITE}): live components with every variant.`, `- [Repository](${REPO}): source, tests and tokens.`, '',
  ].join('\n');
  fs.writeFileSync(path.join(dir, 'llms.txt'), llms);

  const full = [
    `# Quiet Agentic Design System ${pkg.version}: full docs for AI agents`, '', `Source: ${REPO}. Live: ${SITE}.`, '',
    ...docPages.filter((p) => p.md !== 'changelog.md').flatMap((p) => ['---', '', read(p.file).trim(), '']),
    '---', '', '# Components', '', ...comps.map((c) => componentMd(c).replace(/^# /, '## ').replace(/\n## /g, '\n### ')),
    '---', '', '# Patterns', '', ...patterns.map((c) => componentMd(c).replace(/^# /, '## ').replace(/\n## /g, '\n### ')),
  ].join('\n');
  fs.writeFileSync(path.join(dir, 'llms-full.txt'), full);
  return { components: comps.length, patterns: patterns.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const r = build();
  console.log(`AI docs: ${r.components} components, ${r.patterns} patterns → ${path.relative(root, outDir)}`);
}
