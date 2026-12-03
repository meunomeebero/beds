import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
test('shared loading preserves labels, busy semantics and completed states', async () => {
  const server = await createServer({ root: fileURLToPath(new URL('../../../', import.meta.url)), configFile: false, plugins: [react()], resolve: { dedupe: ['react', 'react-dom'] }, server: { middlewareMode: true } });
  try {
    const { LoadingIndicator } = await server.ssrLoadModule('/packages/beds/src/feedback.tsx');
    const { Button } = await server.ssrLoadModule('/packages/beds/src/controls.tsx');
    const { AgentActivity, TodoList } = await server.ssrLoadModule('/packages/beds/src/chat-agents.tsx');
    const { DecisionStatus } = await server.ssrLoadModule('/packages/beds/src/decisions.tsx');
    const render = (Component, props) => renderToStaticMarkup(React.createElement(Component, props));
    const status = render(LoadingIndicator, { label: 'Carregando vagas' });
    assert.match(status, /role="status"/);
    assert.match(status, /Carregando vagas/);
    assert.equal((status.match(/origin-bottom/g) || []).length, 4);
    const busy = render(Button, { label: 'Salvar perfil', busy: true });
    for (const value of ['aria-busy="true"', 'disabled', 'Salvar perfil', 'loading-bars']) assert.ok(busy.includes(value));
    assert.doesNotMatch(render(Button, { label: 'Salvar perfil' }), /loading-bars/);
    assert.match(render(AgentActivity, { label: 'Lendo PDF' }), /loading-bars/);
    assert.match(render(DecisionStatus, { state: 'processing', label: 'Processando' }), /loading-bars/);
    assert.doesNotMatch(render(DecisionStatus, { state: 'success', label: 'Concluído' }), /loading-bars/);
    const tasks = render(TodoList, { title: 'Perfil', items: [{ id: 'a', title: 'Importando', status: 'in-progress' }, { id: 'b', title: 'Concluído', status: 'completed' }] });
    assert.equal((tasks.match(/data-slot="loading-bars"/g) || []).length, 1);
  } finally { await server.close(); }
});
test('reduced motion removes spatial motion; no fake progress or timers', () => {
  const source = readFileSync(new URL('../src/loading-bars.tsx', import.meta.url), 'utf8');
  assert.match(source, /useReducedMotionPreference/);
  assert.ok(source.includes("reduce ? { transform: 'scaleY(1)', opacity: [0.4, 1, 0.4] }"));
  assert.match(source, /aria-hidden="true"/);
  assert.doesNotMatch(source, /setInterval|setTimeout|progressbar|aria-valuenow|scaleY:/);
});
