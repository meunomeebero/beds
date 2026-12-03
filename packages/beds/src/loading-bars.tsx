import { motion } from 'motion/react';
import { EASE_IN_OUT } from './lib/ease';
import { useReducedMotionPreference } from './lib/hooks/use-reduced-motion';

/** beUI loader/bars (MIT), retrieved 2026-09-21.
 * https://beui.dev/components/motion/loader
 * Four bottom-anchored bars, 1s cycle and 120ms stagger.
 * Full transform avoids layout animation; reduced motion keeps opacity only.
 * Decorative: the enclosing status/button owns the accessible name.
 */
export function LoadingBars() {
  const reduce = useReducedMotionPreference();
  return <span data-slot="loading-bars" aria-hidden="true" className="inline-flex h-4 w-4 shrink-0 items-end gap-[1.6px]">
    {[0, 1, 2, 3].map(index => <motion.span
      key={index}
      className="h-full w-[2.56px] shrink-0 origin-bottom rounded-full bg-current"
      initial={false}
      animate={reduce ? { transform: 'scaleY(1)', opacity: [0.4, 1, 0.4] } : { transform: ['scaleY(0.3)', 'scaleY(1)', 'scaleY(0.3)'], opacity: 1 }}
      transition={{ duration: reduce ? 1.4 : 1, ease: EASE_IN_OUT, repeat: Infinity, delay: reduce ? 0 : index * 0.12 }}
    />)}
  </span>;
}
