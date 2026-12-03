import type { Locator, Page } from '@playwright/test';

/**
 * Touch floors follow the live pointer, not the project name: Chromium drops the mobile project's
 * `pointer: coarse` emulation after a full-page screenshot, so later measurements see a fine pointer.
 * Coarse pointers: md buttons grow to 44px and compact pills extend their hit area to 44px.
 */
export const coarsePointer = (page: Page) => page.evaluate(() => matchMedia('(pointer: coarse)').matches);

/**
 * Border box plus the negative-inset `::before` hit area compact pills add on coarse pointers. An absolute inset starts at
 * the padding edge, inside the border, so the area past the visible edge is the outset minus that side's border.
 */
export const hitBox = (target: Locator) => target.evaluate(element => {
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const before = getComputedStyle(element, '::before');
  const extended = before.content !== 'none' && before.position === 'absolute';
  const outset = (value: string, border: string) => extended ? Math.max(0, -(parseFloat(value) || 0) - (parseFloat(border) || 0)) : 0;
  return {
    width: box.width + outset(before.left, style.borderLeftWidth) + outset(before.right, style.borderRightWidth),
    height: box.height + outset(before.top, style.borderTopWidth) + outset(before.bottom, style.borderBottomWidth),
  };
});
