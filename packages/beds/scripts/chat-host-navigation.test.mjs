import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
test('host navigation removes the entire redundant header but preserves the chat', async () => {
  const server = await createServer({ root: fileURLToPath(new URL('../../../', import.meta.url)), configFile: false, plugins: [react()], resolve: { dedupe: ['react', 'react-dom'] }, server: { middlewareMode: true } });
  try {
    const { ChatConversation } = await server.ssrLoadModule('/packages/beds/src/chat-conversation.tsx');
    const props = { title: 'Lucy', label: 'Conversa', draft: '', messages: [{id: 'hello', role: 'assistant', content: 'Olá'}], onDraftChange() {}, onSubmit() {}, onClose() {}, subtitle: 'Legacy subtitle', headerActions: React.createElement('button', null, 'Ver perfil') };
    const embedded = renderToStaticMarkup(React.createElement(ChatConversation, props));
    assert.doesNotMatch(embedded, /conversation-header|Ver perfil|Legacy subtitle|Fechar conversa/);
    assert.match(embedded, /<h1 class="sr-only">Lucy<\/h1>/);
    assert.match(embedded, /Olá/);
    assert.match(embedded, /textarea/);
  } finally { await server.close(); }
});
