import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/chat-agents.tsx', import.meta.url), 'utf8');
const conversation = readFileSync(new URL('../src/chat-conversation.tsx', import.meta.url), 'utf8');
test('reveal is opt-in and captured before a live stream can finish', () => {
  assert.ok(source.includes("useState(() => reveal && !streaming && typeof children === 'string'"));
  assert.ok(conversation.includes('reveal={message.reveal}'));
});
test('reveal respects reduced motion and cancels frames', () => {
  assert.ok(source.includes('if (!eligible || reduce) return'));
  assert.ok(source.includes('cancelAnimationFrame(frame)'));
  assert.ok(source.includes('110 / 1000'));
});
test('complete accessible text is separate from visual reveal', () => {
  assert.ok(source.includes('className="sr-only">{initialText}'));
  assert.ok(source.includes('aria-hidden="true">{revealing'));
});
