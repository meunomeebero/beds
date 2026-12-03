import { test, expect } from '@playwright/test';
import { coarsePointer } from './touch-target';

/** rc.9: on touch every Select option is its own ≥ 44px target (measured where a tap lands); the desktop row floor stays 28px. */
test('Select options are 44px touch targets on coarse pointers and keep the 28px floor on fine pointers', async ({ page }) => {
  await page.goto('/?view=components&theme=light');
  const trigger = page.getByRole('button', { name: 'Modo de trabalho: Auto', exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const options = page.getByRole('listbox', { name: 'Modo de trabalho', exact: true }).getByRole('option');
  await expect(options.first()).toBeVisible();
  const coarse = await coarsePointer(page);
  const targets = await options.evaluateAll(nodes => nodes.map(node => {
    const box = node.getBoundingClientRect();
    const x = box.left + box.width / 2;
    // Tappable height: points on the option's vertical centre line that land on this option.
    let hits = 0;
    for (let y = Math.floor(box.top) - 10; y <= Math.ceil(box.bottom) + 10; y += 0.5) {
      const hit = document.elementFromPoint(x, y);
      if (hit && (hit === node || node.contains(hit))) hits += 0.5;
    }
    return { height: box.height, hits, floor: getComputedStyle(node).minHeight };
  }));
  expect(targets.length).toBeGreaterThan(1);
  for (const target of targets) {
    if (coarse) {
      expect(target.floor).toBe('44px');
      expect(target.height).toBeGreaterThanOrEqual(44);
      expect(target.hits).toBeGreaterThanOrEqual(44);
    } else {
      expect(target.floor).toBe('28px');
    }
  }
});
