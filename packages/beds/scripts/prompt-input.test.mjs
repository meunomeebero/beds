import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/chat-agents.tsx', import.meta.url), 'utf8');
test('prompt owns native textarea chrome without requiring Tailwind preflight', () => {
  const field = source.match(/data-slot="prompt-input-textarea" className="([^"]+)"/)?.[1] ?? '';
  for (const token of ['appearance-none', 'border-0', 'shadow-none', 'focus-visible:outline-none', 'pointer-coarse:text-lg']) assert.ok(field.split(' ').includes(token), token);
  assert.doesNotMatch(source, /has-\[:focus-visible\]:outline/);
});
test('prompt retains keyboard submission and icon-only send-stop semantics', () => {
  assert.match(source, /event.nativeEvent.isComposing/);
  assert.match(source, /event.nativeEvent.keyCode === 229/);
  assert.match(source, /aria-label=\{loading \? stopLabel : sendLabel\}/);
  assert.match(source, /rounded-full border-0/);
  assert.match(source, /Math.min\(192, Math.max\(48,/);
});
