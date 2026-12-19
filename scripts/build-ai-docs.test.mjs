import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build, collect, SITE } from './build-ai-docs.mjs';

const exported = [...fs.readFileSync('src/index.ts', 'utf8').matchAll(/export \{ ?([A-Z]\w*)/g)].map((m) => m[1]);

describe('AI docs', () => {
  const items = collect();
  const comps = items.filter((i) => i.kind === 'component');

  it('every component page has a full contract', () => {
    const missing = comps.filter((c) => !c.whatItIs || !c.useFor || !c.never || !c.checks).map((c) => c.title);
    expect(missing).toEqual([]);
  });

  it('every exported component with a story is in the manifest with an import line', () => {
    const named = new Set(comps.map((c) => c.name));
    const withStory = exported.filter((n) => named.has(n));
    expect(withStory.length).toBeGreaterThanOrEqual(80);
    for (const c of comps) expect(c.import, c.title).toContain(c.name);
  });

  it('writes llms.txt, llms-full.txt, components.json and one page per component', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-docs-'));
    const r = build(dir);
    const llms = fs.readFileSync(path.join(dir, 'llms.txt'), 'utf8');
    expect(llms.startsWith('# Quiet Agentic Design System')).toBe(true);
    for (const c of comps) expect(llms).toContain(c.markdown);
    const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'components.json'), 'utf8'));
    expect(manifest.components).toHaveLength(r.components);
    for (const c of manifest.components) expect(fs.existsSync(path.join(dir, c.markdown.replace(SITE, '')))).toBe(true);
    expect(fs.readFileSync(path.join(dir, 'llms-full.txt'), 'utf8')).toContain('# Components');
  });
});
