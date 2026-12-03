import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { animate, motion, useInView } from 'motion/react';
import { Inbox } from 'lucide-react';
import { Home, Activity, BarChart3, Plug, Folder, MessageSquare, Plus, Search, PanelLeftClose, PanelLeftOpen, ChevronDown, ChevronRight, Check, X, Settings2, CircleHelp, Sun, Moon, LogOut, MoreHorizontal, ArrowUp, ArrowDown, ArrowRight, ArrowUpRight, Paperclip, Command, FileText, CheckCircle2, AlertCircle, Info, Loader2, User, Sparkles, Globe, Bell, Copy, CreditCard, House, MessageCircle, ChartColumn, UserRound, Briefcase, Coins, ScanText, Bookmark, CalendarDays, ChevronsUpDown, Play, Pause, ArrowLeft, ShieldCheck, Image, Table2, BadgePercent, Link2 } from 'lucide-react';
import { useReducedMotionPreference } from './lib/hooks/use-reduced-motion';
import { suppressThemeTransitions } from './lib/suppress-theme-transitions';

const icons = { Home, Activity, BarChart3, Plug, Folder, MessageSquare, Plus, Search, PanelLeftClose, PanelLeftOpen, ChevronDown, ChevronRight, Check, X, Settings2, CircleHelp, Sun, Moon, LogOut, MoreHorizontal, ArrowUp, ArrowDown, ArrowRight, ArrowUpRight, Paperclip, Command, FileText, CheckCircle2, AlertCircle, Info, Loader2, User, Sparkles, Globe, Bell, Copy, CreditCard, House, MessageCircle, ChartColumn, UserRound, Briefcase, Coins, ScanText, Bookmark, CalendarDays, ChevronsUpDown, Play, Pause, ArrowLeft, ShieldCheck, Inbox, Image, Table2, BadgePercent, Link2 };
export type IconName = keyof typeof icons;
export type Theme = 'light' | 'dark';
type SystemContext = { theme: Theme; brandColor: string; onThemeChange?: (theme: Theme) => void };
const Context = createContext<SystemContext | null>(null);

export function useDesignSystem() {
  const value = useContext(Context);
  if (!value) throw new Error('Use components inside DesignSystemProvider.');
  return value;
}

/**
 * `brandColor` is required: every product picks one deliberate contrast color
 * (FOUNDATIONS.md, "Contrast color — mandatory choice") and records why in its AGENTS.md.
 *
 * `fieldBorder` sets the boundary of text-entry controls (fields, text areas,
 * selects, OTP slots, file dropzone). `soft`, the default, draws the structural
 * card border (`--es-border`): the field reads through its label, fill,
 * placeholder and the soft focus ring, never a heavy outline. `strong` restores
 * the 3:1 functional-contrast outline (`--es-control-border`) for products that
 * need it; `default` is kept as a deprecated alias of `strong` for consumers
 * written before 0.3. Checkbox, radio and switch marks always keep the
 * functional boundary.
 */
export function DesignSystemProvider({ children, theme, brandColor, fieldBorder = 'soft', onThemeChange }: {
  children: ReactNode; theme: Theme; brandColor: string; fieldBorder?: 'soft' | 'strong' | 'default'; onThemeChange?: (theme: Theme) => void;
}) {
  if (!brandColor) throw new Error('brandColor is required: choose this product\'s contrast color (FOUNDATIONS.md, "Contrast color — mandatory choice").');
  if (!/^#[0-9a-f]{6}$/i.test(brandColor)) throw new Error('brandColor must be one six-digit hex color.');
  if (theme !== 'light' && theme !== 'dark') throw new Error('theme must be light or dark.');
  if (fieldBorder !== 'soft' && fieldBorder !== 'strong' && fieldBorder !== 'default') throw new Error('fieldBorder must be soft or strong.');
  const root = useRef<HTMLDivElement>(null);
  const previousTheme = useRef(theme);
  useLayoutEffect(() => {
    if (previousTheme.current === theme) return;
    previousTheme.current = theme;
    if (root.current) return suppressThemeTransitions(root.current);
  }, [theme]);
  // Fixed black/white foreground selected for contrast; not a second configurable color.
  const rgb = [1, 3, 5].map(index => parseInt(brandColor.slice(index, index + 2), 16) / 255)
    .map(channel => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4);
  const luminance = rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
  const onBrand = luminance > .179 ? '#000000' : '#ffffff';
  const style = { '--es-brand': brandColor, '--es-on-brand': onBrand } as CSSProperties;
  return <Context.Provider value={{ theme, brandColor, onThemeChange }}><div ref={root} className="es-root" data-theme={theme} data-field-border={fieldBorder === 'soft' ? undefined : 'strong'} style={style}>{children}</div></Context.Provider>;
}

export function Icon({ name, purpose = 'navigation' }: { name: IconName; purpose?: 'navigation' | 'action' | 'small' | 'feature' }) {
  const Glyph = icons[name];
  return <Glyph className={`es-icon es-icon--${purpose}`} aria-hidden="true" focusable="false" strokeWidth={1.5} />;
}

/**
 * Adapted from beUI `number` (MIT, https://beui.dev/r/number/raw, retrieved 2026-09-16).
 * Upstream Tailwind classes, `cn` helper and easing module are dropped; motion intent and
 * in-view/reduced-motion behavior are re-expressed with BEDS easing and tokens.
 * Missing evidence stays missing: a null or non-finite value never animates toward a fabricated number.
 * Without `initialValue`, the first frame is the caller's real value and no
 * invented zero is shown. Pass `initialValue` only when it is a known prior
 * value from the same controlled source.
 */
export function AnimatedNumber({ value, format, fallback = '—', duration = 1.1, startOnView = false, initialValue }: {
  value: number | null; format: (value: number) => string; fallback?: string; duration?: number; startOnView?: boolean; initialValue?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: .6 });
  const prefersReducedMotion = useReducedMotionPreference();
  const animationStart = value !== null && Number.isFinite(value)
    ? typeof initialValue === 'number' && Number.isFinite(initialValue) ? initialValue : value
    : null;
  const [frame, setFrame] = useState<number | null>(animationStart);
  const unavailable = value === null || !Number.isFinite(value);
  const waitingForView = startOnView && !inView;

  useEffect(() => {
    if (unavailable || waitingForView) return;

    if (prefersReducedMotion) {
      setFrame(value);
      return;
    }

    if (animationStart === value || animationStart === null || animationStart === undefined) {
      setFrame(value);
      return;
    }

    const snapToInteger = Number.isInteger(value);
    const controls = animate(animationStart, value, {
      duration,
      ease: [.16, 1, .3, 1],
      onUpdate: current => setFrame(snapToInteger ? Math.round(current) : current),
    });
    return () => controls.stop();
  }, [animationStart, unavailable, waitingForView, prefersReducedMotion, value, duration]);

  if (unavailable) return <span className="es-animated-number">{fallback}</span>;

  // Synchronously fall back to the current true value when a previously unavailable
  // value becomes ready before the passive effect can settle the frame.
  const renderedFrame = prefersReducedMotion
    ? value
    : animationStart !== null && animationStart !== value
    ? frame ?? animationStart
    : value;
  // Single text node: the last frame equals the true value, so no duplicated or doubly announced number.
  return <span ref={ref} className="es-animated-number">{format(renderedFrame)}</span>;
}

export type TextVariant = 'page-title' | 'section-title' | 'chat-title' | 'body' | 'body-small' | 'label' | 'caption' | 'overline' | 'option' | 'metric';
export function Text({ children, variant = 'body-small', tone = 'default' }: {
  children: ReactNode; variant?: TextVariant; tone?: 'default' | 'secondary';
}) {
  const Tag = variant === 'page-title' ? 'h1' : variant === 'section-title' ? 'h2' : variant === 'chat-title' ? 'h2' : 'span';
  return <Tag className={`es-text es-text--${variant} es-text--${tone}`}>{children}</Tag>;
}

/**
 * Identity image with a deterministic account-linked fallback. A broken or
 * changed image URL falls back to the initials once per URL; the fallback is
 * never a retry loop and never a network-generated identity.
 */
export function Avatar({ name, src, purpose = 'account' }: { name: string; src?: string; purpose?: 'account' | 'workspace' | 'profile' | 'forum' }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  // Error state remembers every exact failed URL: a new src retries once,
  // but a previously failed URL never re-requests during the same mount.
  const [failedSrc, setFailedSrc] = useState<Set<string>>(() => new Set());
  const showImage = src !== undefined && !failedSrc.has(src);
  return <span className={`es-avatar es-avatar--${purpose}`} role="img" aria-label={name}>{showImage
    ? <img src={src} alt="" onError={() => setFailedSrc(previous => previous.has(src) ? previous : new Set(previous).add(src))} />
    : initials || '?'}</span>;
}

/** Text-level link with the shared hover/focus contract. External links open a new context safely. */
/** `inline`: prose link · `nav`: no underline at rest, drawn on hover/focus · `quiet`: a secondary 13px status link with a soft underline (0.3.0-rc.4). */
export type TextLinkPurpose = 'inline' | 'nav' | 'quiet';

/**
 * Text-level native link. `inline` (default) stays underlined inside prose so it
 * is recognizable without color. `nav` is for headers, footers and link lists
 * whose position already says "link": no underline at rest, a 1.5px underline
 * draws from the inline start on hover or keyboard focus. Instant under reduced motion.
 */
const UNDERLINE_EASE = [0.23, 1, 0.32, 1] as const;

function useDrawnUnderline(purpose: TextLinkPurpose) {
  const reduce = useReducedMotionPreference();
  const [active, setActive] = useState(false);
  const handlers = purpose === 'nav' ? {
    onPointerEnter: (event: React.PointerEvent) => { if (event.pointerType === 'mouse') setActive(true); },
    onPointerLeave: () => setActive(false),
    onFocus: (event: React.FocusEvent<HTMLElement>) => setActive(event.currentTarget.matches(':focus-visible')),
    onBlur: () => setActive(false),
  } : {};
  const label = (content: ReactNode) => purpose === 'nav'
    ? <motion.span className="es-text-link-label" data-active={active || undefined} initial={false} animate={{ backgroundSize: active ? '100% 1.5px' : '0% 1.5px' }} transition={reduce ? { duration: 0 } : { duration: 0.22, ease: UNDERLINE_EASE }}>{content}</motion.span>
    : <span className="es-text-link-label">{content}</span>;
  return { handlers, label };
}

const QUIET_FADE = ' transition-colors duration-150 motion-reduce:transition-none';

export function TextLink({ href, children, external = false, ariaLabel, purpose = 'inline' }: { href: string; children: ReactNode; external?: boolean; ariaLabel?: string; purpose?: TextLinkPurpose }) {
  const { handlers, label } = useDrawnUnderline(purpose);
  return <a className={`es-text-link${purpose === 'quiet' ? QUIET_FADE : ''}`} data-purpose={purpose} href={href} aria-label={ariaLabel} {...handlers} {...external ? { target: '_blank', rel: 'noopener noreferrer' } : {}}>
    {label(children)}{external && <Icon name="ArrowUpRight" purpose="small" />}
  </a>;
}

/**
 * A button that reads as a link: for in-page actions (open a dialog, switch a
 * view) placed among links, where a filled or ghost button would compete with
 * the page's one primary CTA. Same `purpose` contract and focus ring as TextLink.
 * Navigation to a URL must use TextLink.
 */
export function LinkButton({ label, onClick, purpose = 'inline', disabled = false, dot = false, underline = false }: {
  label: string; onClick: () => void; purpose?: TextLinkPurpose; disabled?: boolean;
  /** A 6px brand dot before the label: something waits for the person (e.g. "3 itens faltando"). Pair it with `purpose="quiet"`. */
  dot?: boolean;
  /** A standalone `nav` action that must read as a link at rest (inline links are always underlined). */
  underline?: boolean;
}) {
  const drawn = useDrawnUnderline(disabled ? 'inline' : purpose);
  return <button type="button" className={`es-text-link es-link-button${purpose === 'quiet' ? QUIET_FADE : ''}`} data-purpose={purpose} data-dot={dot || undefined} data-underline={underline || undefined} onClick={onClick} disabled={disabled} {...drawn.handlers}>
    {dot && <span className="es-link-dot" aria-hidden="true" />}{drawn.label(label)}
  </button>;
}

/**
 * Displays caller-owned identity artwork; BEDS supplies no product logo.
 * Use a native image in the app for a wordmark or a differently sized composition.
 * Before composing UI, read ../docs/INTERFACE-QUALITY.md and its linked SKILL.md files.
 */
export function BrandMark({ src, label }: { src: string; label: string }) {
  if (!src?.trim()) throw new Error('BrandMark requires a caller-owned image src.');
  if (!label?.trim()) throw new Error('BrandMark requires an accessible label.');
  return <img className="es-brand-mark" src={src} alt={label} />;
}

export function ThemeToggle({ label = 'Appearance', lightLabel = 'Light', darkLabel = 'Dark' }: { label?: string; lightLabel?: string; darkLabel?: string }) {
  const { theme, onThemeChange } = useDesignSystem();
  return <div className="es-theme-toggle" role="group" aria-label={label}>{(['light', 'dark'] as const).map(value =>
    <button key={value} type="button" aria-pressed={theme === value} disabled={!onThemeChange} onClick={() => onThemeChange?.(value)}>{value === 'light' ? lightLabel : darkLabel}</button>
  )}</div>;
}
