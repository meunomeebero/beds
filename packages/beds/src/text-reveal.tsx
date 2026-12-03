import './text-reveal.css';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from './lib/hooks/use-reduced-motion';

export type TextRevealProps = { text: string };

/** Word reveal inspired by beUI Text Animation. One entrance per mount; no simulated data. */
export function TextReveal({ text }: TextRevealProps) {
  const reduce = useReducedMotionPreference();
  let word = 0;
  return <span className="es-text-reveal">
    <span className="es-text-reveal-accessible">{text}</span>
    <span aria-hidden="true">{text.split(/(\s+)/).map((part, index) =>
      /^\s*$/.test(part) ? part : <motion.span key={index} className="es-text-reveal-word"
        initial={reduce ? false : { opacity: 0, transform: 'translateY(.35em)' }}
        animate={{ opacity: 1, transform: 'translateY(0)' }}
        transition={{ duration: reduce ? 0 : .28, delay: reduce ? 0 : Math.min(word++ * .025, .3), ease: [.22, 1, .36, 1] }}>{part}</motion.span>
    )}</span>
  </span>;
}
