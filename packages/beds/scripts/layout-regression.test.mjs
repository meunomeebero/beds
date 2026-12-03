import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const layoutPath = fileURLToPath(new URL('../src/layout.tsx', import.meta.url));

test('Surface exposes a narrow semantic target without creating a tab stop', async () => {
  const source = await readFile(layoutPath, 'utf8');

  assert.match(source, /export type SurfaceProps = \{[\s\S]*?id\?: string;[\s\S]*?focusTarget\?: boolean;/);
  assert.match(source, /export function Surface\(\{ children, role = 'panel', id, focusTarget = false \}: SurfaceProps\)/);
  assert.match(source, /<div id=\{id\} tabIndex=\{focusTarget \? -1 : undefined\} className=\{`es-surface es-surface--\$\{role\}`\}>/);
});
