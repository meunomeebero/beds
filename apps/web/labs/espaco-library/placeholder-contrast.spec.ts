import { expect, test, type Page } from '@playwright/test';

/** Field placeholders read at ≥ 4.5:1 on the field; a read-only value reads as a value; disabled stays lighter (rc.8). */
type Measure = { readOnlySameAsValue: boolean; readOnlyVsField: number; disabledVsField: number };

async function measure(page: Page, placeholderLabels: string[]): Promise<Record<string, number> & { readOnly: Measure }> {
  return page.evaluate((labels) => {
    const parse = (value: string) => {
      const numbers = value.match(/[\d.]+/g)!.map(Number);
      // `color(srgb r g b / a)` (from color-mix) uses 0–1 channels; `rgb()`/`rgba()` use 0–255.
      const scale = value.startsWith('color(') ? 255 : 1;
      return { r: numbers[0] * scale, g: numbers[1] * scale, b: numbers[2] * scale, a: numbers[3] ?? 1 };
    };
    const lum = ({ r, g, b }: { r: number; g: number; b: number }) => {
      const channel = (c: number) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    };
    const over = (fg: ReturnType<typeof parse>, bg: ReturnType<typeof parse>, alpha = 1) => {
      const a = fg.a * alpha;
      return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a), a: 1 };
    };
    const ratio = (fg: ReturnType<typeof parse>, bg: ReturnType<typeof parse>) => {
      const [x, y] = [lum(fg), lum(bg)].sort((p, q) => q - p);
      // Raw ratio: WCAG thresholds are not rounded (round only when displaying).
      return (x + 0.05) / (y + 0.05);
    };
    const fieldOf = (label: string) => {
      const labelNode = [...document.querySelectorAll('label')].find(node => node.textContent?.trim() === label)!;
      return document.getElementById(labelNode.htmlFor) as HTMLInputElement;
    };
    const backgroundOf = (node: Element) => {
      for (let current: Element | null = node; current; current = current.parentElement) {
        const bg = parse(getComputedStyle(current).backgroundColor);
        if (bg.a > 0) return bg;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    const result: Record<string, unknown> = {};
    for (const label of labels) {
      const field = fieldOf(label);
      result[label] = ratio(over(parse(getComputedStyle(field, '::placeholder').color), backgroundOf(field)), backgroundOf(field));
    }
    const readOnly = fieldOf('Identificador de somente leitura');
    const editable = fieldOf('Nome do exemplo');
    const disabled = fieldOf('Campo indisponível');
    const readOnlyBg = backgroundOf(readOnly);
    // The field paints its own background, then the whole control is drawn at its opacity over what sits behind it.
    const disabledBehind = backgroundOf(disabled.parentElement ?? disabled);
    const disabledOpacity = Number(getComputedStyle(disabled).opacity);
    const disabledOwn = parse(getComputedStyle(disabled).backgroundColor);
    const disabledField = disabledOwn.a > 0 ? over(disabledOwn, disabledBehind) : disabledBehind;
    const disabledBg = over(disabledField, disabledBehind, disabledOpacity);
    result.readOnly = {
      readOnlySameAsValue: getComputedStyle(readOnly).color === getComputedStyle(editable).color,
      readOnlyVsField: ratio(over(parse(getComputedStyle(readOnly).color), readOnlyBg), readOnlyBg),
      disabledVsField: ratio(over(over(parse(getComputedStyle(disabled).color), disabledField), disabledBehind, disabledOpacity), disabledBg),
    };
    return result as Record<string, number> & { readOnly: Measure };
  }, placeholderLabels);
}

for (const theme of ['light', 'dark'] as const) {
  test(`field placeholders reach 4.5:1 and read-only values read as values (${theme})`, async ({ page }) => {
    await page.goto(`/?view=catalog&theme=${theme}`);
    const labels = ['Nome do produto (exemplo)', 'Nota do produto (exemplo)', 'Buscar exemplos'];
    await expect(page.getByLabel(labels[0])).toBeVisible();
    const result = await measure(page, labels);
    const shown = JSON.stringify(result, (_key, value) => typeof value === 'number' ? Math.round(value * 100) / 100 : value);
    test.info().annotations.push({ type: 'measure', description: shown });
    for (const label of labels) expect(result[label], label).toBeGreaterThanOrEqual(4.5);
    expect(result.readOnly.readOnlySameAsValue).toBe(true);
    expect(result.readOnly.readOnlyVsField).toBeGreaterThanOrEqual(7);
    // Disabled stays lighter than the active placeholder.
    expect(result.readOnly.disabledVsField).toBeLessThan(Math.min(...labels.map(label => result[label])));
  });
}
