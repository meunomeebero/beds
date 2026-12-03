import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
test('word reveal preserves full accessible text and caps stagger', async () => {
  const server = await createServer({ root: fileURLToPath(new URL('../../../', import.meta.url)), configFile: false, plugins: [react()], resolve: { dedupe: ['react', 'react-dom'] }, server: { middlewareMode: true } });
  try {
    const { TextReveal } = await server.ssrLoadModule('/packages/beds/src/text-reveal.tsx');
    const text = 'Resultado pronto:  87% — ' + 'palavra '.repeat(30);
    const html = renderToStaticMarkup(React.createElement(TextReveal, { text }));
    assert.ok(html.includes(text));
    assert.match(html, /aria-hidden="true"/);
    assert.equal((html.match(/class="es-text-reveal-word"/g) || []).length, text.trim().split(/\s+/).length);
    const source = readFileSync(new URL('../src/text-reveal.tsx', import.meta.url), 'utf8');
    assert.ok(source.includes('Math.min(word++ * .025, .3)'));
    assert.ok(source.includes('duration: reduce ? 0'));
    const css = readFileSync(new URL('../src/text-reveal.css', import.meta.url), 'utf8');
    assert.match(css, /prefers-reduced-motion: reduce/);
    assert.match(css, /transform: none !important/);
    assert.match(css, /@media print/);
  } finally { await server.close(); }
});
