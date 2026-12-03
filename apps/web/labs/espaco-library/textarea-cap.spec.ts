import { expect, test } from '@playwright/test';

/** Product `TextAreaField`: grows from a 96px floor up to a 280px cap, then scrolls inside; what follows stays put. */
for (const [width, height] of [[390, 844], [1440, 900]] as const) {
  test(`product text area grows from 96px and stops at 280px at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/?view=catalog&theme=light');
    const field = page.getByLabel('Nota do produto (exemplo)');
    await field.scrollIntoViewIfNeeded();
    const supported = await page.evaluate(() => CSS.supports('field-sizing', 'content'));
    test.skip(!supported, 'Browser without field-sizing keeps the fixed field with its resize handle.');
    const empty = await field.evaluate(node => node.getBoundingClientRect().height);
    expect(empty).toBeGreaterThanOrEqual(95.5);
    expect(empty).toBeLessThan(120);
    const next = page.getByText('Etapa do produto (exemplo)').first();
    await field.fill(Array.from({ length: 6 }, (_, index) => `Linha ${index + 1}`).join('\n'));
    const grown = await field.evaluate(node => node.getBoundingClientRect().height);
    expect(grown).toBeGreaterThan(empty);
    await field.fill(Array.from({ length: 40 }, (_, index) => `Linha ${index + 1}`).join('\n'));
    const capped = await field.evaluate(node => ({ height: node.getBoundingClientRect().height, scrolls: node.scrollHeight > node.clientHeight, overflow: getComputedStyle(node).overflowY }));
    expect(capped.height).toBeLessThanOrEqual(280.5);
    expect(capped.scrolls).toBe(true);
    expect(capped.overflow).toBe('auto');
    const fieldBottom = await field.evaluate(node => node.getBoundingClientRect().bottom);
    const nextTop = await next.evaluate(node => node.getBoundingClientRect().top);
    expect(nextTop - fieldBottom).toBeLessThan(48);
  });
}

/** While focused, typing keeps the growing field's foot in view (rc.7), even when it started at the viewport edge. */
test('typing in a product text area at the viewport edge keeps the line being typed in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto('/?view=catalog&theme=light');
  const supported = await page.evaluate(() => CSS.supports('field-sizing', 'content'));
  test.skip(!supported, 'Browser without field-sizing does not grow the field while typing.');
  const field = page.getByLabel('Nota do produto (exemplo)');
  // Put the empty field's count line exactly at the viewport's bottom edge.
  await field.evaluate(node => { const count = [...node.parentElement!.querySelectorAll('p')].find(p => /\/500$/.test(p.textContent ?? ''))!; const rect = count.getBoundingClientRect(); window.scrollBy(0, rect.bottom - window.innerHeight); });
  await field.focus();
  for (let line = 0; line < 12; line += 1) { await page.keyboard.type(`Linha ${line + 1} da nota`); await page.keyboard.press('Enter'); }
  const state = await field.evaluate(node => {
    const count = [...node.parentElement!.querySelectorAll('p')].find(p => /\/500$/.test(p.textContent ?? ''))!;
    return { height: node.getBoundingClientRect().height, fieldBottom: node.getBoundingClientRect().bottom, countText: count.textContent, countBottom: count.getBoundingClientRect().bottom, viewport: window.innerHeight };
  });
  expect(state.height).toBeGreaterThan(120);
  expect(state.countText).toMatch(/^\d+\/500$/);
  // The field and the count under it (the foot) stay in view while typing.
  expect(state.fieldBottom).toBeLessThanOrEqual(state.viewport + 0.5);
  expect(state.countBottom).toBeLessThanOrEqual(state.viewport + 0.5);
});

/** Editing above the last line never scrolls the line being edited away (review of beds#6). */
test('editing the first line of a full field in a short viewport keeps that line in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 220 });
  await page.goto('/?view=catalog&theme=light');
  const supported = await page.evaluate(() => CSS.supports('field-sizing', 'content'));
  test.skip(!supported, 'Browser without field-sizing does not grow the field while typing.');
  const field = page.getByLabel('Nota do produto (exemplo)');
  await field.fill(Array.from({ length: 40 }, (_, index) => `Linha ${index + 1}`).join('\n'));
  // Field (280px, capped) starts 10px below the top of a 220px viewport (a short visible area, as with a keyboard open): only its top part is visible.
  await field.evaluate(node => { window.scrollBy(0, node.getBoundingClientRect().top - 10); });
  await field.evaluate(node => { (node as HTMLTextAreaElement).focus(); (node as HTMLTextAreaElement).setSelectionRange(0, 0); node.scrollTop = 0; });
  const before = await page.evaluate(() => window.scrollY);
  await page.keyboard.type('Início: ');
  const after = await field.evaluate(node => ({ scrollY: window.scrollY, top: node.getBoundingClientRect().top, caret: (node as HTMLTextAreaElement).selectionStart }));
  expect(after.caret).toBe(8);
  expect(after.scrollY).toBe(before);
  expect(after.top).toBeGreaterThanOrEqual(0);
});

test('a new line typed at the start of a growing field keeps the first lines in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 220 });
  await page.goto('/?view=catalog&theme=light');
  const supported = await page.evaluate(() => CSS.supports('field-sizing', 'content'));
  test.skip(!supported, 'Browser without field-sizing does not grow the field while typing.');
  const field = page.getByLabel('Nota do produto (exemplo)');
  await field.fill('Linha 1\nLinha 2\nLinha 3');
  await field.evaluate(node => { window.scrollBy(0, node.getBoundingClientRect().top - 10); (node as HTMLTextAreaElement).focus(); (node as HTMLTextAreaElement).setSelectionRange(0, 0); });
  const before = await field.evaluate(node => node.getBoundingClientRect().height);
  for (let line = 0; line < 4; line += 1) await page.keyboard.press('Enter');
  const after = await field.evaluate(node => ({ height: node.getBoundingClientRect().height, top: node.getBoundingClientRect().top }));
  expect(after.height).toBeGreaterThan(before);
  // The caret sits in the field's first lines: the field's top stays on screen.
  expect(after.top).toBeGreaterThanOrEqual(0);
});

/** A soft-wrapped paragraph has no '\n' after the caret: typing at its start must not follow growth (review of beds#6 @ 7e7801fe4). */
test('typing at the start of a soft-wrapped paragraph that grows the field keeps the edited line in view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 220 });
  await page.goto('/?view=catalog&theme=light');
  const supported = await page.evaluate(() => CSS.supports('field-sizing', 'content'));
  test.skip(!supported, 'Browser without field-sizing does not grow the field while typing.');
  const field = page.getByLabel('Nota do produto (exemplo)');
  // One paragraph, no '\n', tall enough to pass the 220px viewport but still under the 280px cap.
  const paragraph = await field.evaluate(node => {
    const area = node as HTMLTextAreaElement;
    let text = '';
    while (area.getBoundingClientRect().height < 236) { text += 'palavra '; area.value = text; }
    area.value = '';
    return text;
  });
  await field.fill(paragraph);
  expect(paragraph).not.toContain('\n');
  await field.evaluate(node => { window.scrollBy(0, node.getBoundingClientRect().top - 10); (node as HTMLTextAreaElement).focus(); (node as HTMLTextAreaElement).setSelectionRange(0, 0); });
  const before = await field.evaluate(node => ({ height: node.getBoundingClientRect().height, scrollY: window.scrollY }));
  expect(before.height).toBeLessThan(280);
  const typed = 'Começo do parágrafo com várias palavras novas ';
  await page.keyboard.type(typed);
  const after = await field.evaluate(node => ({ height: node.getBoundingClientRect().height, top: node.getBoundingClientRect().top, scrollY: window.scrollY, caret: (node as HTMLTextAreaElement).selectionStart }));
  expect(after.height).toBeGreaterThan(before.height);
  expect(after.caret).toBe(typed.length);
  // The edited first line stays visible: the page did not jump to the counter.
  expect(after.scrollY).toBe(before.scrollY);
  expect(after.top).toBeGreaterThanOrEqual(0);
});
