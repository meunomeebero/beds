import { expect, test, type Page } from '@playwright/test';

test.use({ browserName: 'webkit' });

/** Dialog `stickyActions`: only the body scrolls, so a focused control is never covered by the actions row. */
async function focusedFitsBody(page: Page) {
  return page.evaluate(() => {
    const surface = document.querySelector('.es-dialog-shell[data-sticky-actions] .es-dialog-surface');
    const body = surface?.querySelector('.es-dialog-body')?.getBoundingClientRect();
    const actions = surface?.querySelector('.es-dialog-actions')?.getBoundingClientRect();
    const active = document.activeElement;
    if (!body || !actions || !active || !surface?.querySelector('.es-dialog-body')?.contains(active)) return { inBody: false, fits: true, label: '' };
    const rect = active.getBoundingClientRect();
    return { inBody: true, fits: rect.top >= body.top - 0.5 && rect.bottom <= body.bottom + 0.5 && rect.bottom <= actions.top + 0.5, label: active.getAttribute('aria-label') ?? (active as HTMLInputElement).labels?.[0]?.textContent ?? '' };
  });
}

for (const [width, height] of [[320, 568], [390, 844]] as const) {
  test(`WebKit: sticky actions never cover a focused field at ${width}px (Tab and Shift+Tab)`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/?view=catalog&theme=light');
    await page.getByRole('button', { name: 'Abrir ações fixas', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Revisão longa' });
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(600);
    // The surface itself does not scroll: the body does.
    expect(await dialog.locator('.es-dialog-surface').evaluate(node => getComputedStyle(node).overflowY)).toBe('hidden');
    expect(await dialog.locator('.es-dialog-body').evaluate(node => node.scrollHeight > node.clientHeight)).toBe(true);

    const seen: string[] = [];
    for (let step = 0; step < 8; step += 1) {
      await page.keyboard.press('Tab');
      const state = await focusedFitsBody(page);
      if (state.inBody) { seen.push(state.label); await expect.poll(async () => (await focusedFitsBody(page)).fits, { message: `${state.label} visible on Tab`, timeout: 1500 }).toBe(true); }
    }
    expect(seen).toEqual(expect.arrayContaining(['Nota do item 9', 'Nota do item 21', 'Nota do item 40']));
    for (let step = 0; step < 8; step += 1) {
      await page.keyboard.press('Shift+Tab');
      const state = await focusedFitsBody(page);
      if (state.inBody) await expect.poll(async () => (await focusedFitsBody(page)).fits, { message: `${state.label} visible on Shift+Tab`, timeout: 1500 }).toBe(true);
    }
    await expect(dialog.getByRole('button', { name: 'Confirmar revisão' })).toBeInViewport();
  });
}
