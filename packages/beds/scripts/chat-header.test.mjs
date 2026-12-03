import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/chat-conversation.tsx', import.meta.url), 'utf8');
test('conversation delegates visible navigation to its host', () => {
  assert.doesNotMatch(source, /<header|headerActions|closeLabel|onClose|subtitle/);
  assert.ok(source.includes('<h1 className="sr-only">{title}</h1>'));
});
