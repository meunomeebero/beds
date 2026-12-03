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
