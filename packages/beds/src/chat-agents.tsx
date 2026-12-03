import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { LoadingBars } from './loading-bars';
import { Icon } from './foundation';
import { Button } from './controls';
import { useReducedMotionPreference } from './lib/hooks/use-reduced-motion';

/** Bounded adaptations of beui.dev/components/agents. No transport or invented activity. */
export function MessageScroller({ children, label, busy = false }: { children: ReactNode; label: string; busy?: boolean }) {
  const viewport = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const [atEnd, setAtEnd] = useState(true);
  const scrollToEnd = () => {
    const node = viewport.current;
    if (node) node.scrollTop = node.scrollHeight;
  };
  useLayoutEffect(scrollToEnd, []);
  useEffect(() => {
    if (!content.current || !viewport.current) return;
    const observer = new ResizeObserver(() => { if (following.current) scrollToEnd(); });
    observer.observe(content.current);
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);
  return <div className="relative min-h-0 flex-1">
    <section ref={viewport} tabIndex={0} aria-label={label} onScroll={() => {
      const node = viewport.current;
      if (!node) return;
      const next = node.scrollHeight - node.scrollTop - node.clientHeight <= 56;
      following.current = next;
      setAtEnd(next);
    }} className="h-full overflow-y-auto overscroll-contain outline-none [overflow-anchor:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
      <div ref={content} role="log" aria-live="polite" aria-relevant="additions text" aria-busy={busy} className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-5 py-8 sm:px-8">{children}</div>
    </section>
    {!atEnd && <div className="absolute inset-x-0 bottom-3 flex justify-center"><Button label="Ir para a última mensagem" icon="ChevronDown" compact onClick={() => { following.current = true; setAtEnd(true); scrollToEnd(); }} /></div>}
  </div>;
}

export function StreamingResponse({ children, streaming = false, reveal = false }: { children: ReactNode; streaming?: boolean; reveal?: boolean }) {
  const reduce = useReducedMotionPreference();
  // Capture eligibility on mount: finishing a network stream must not replay it.
  const [initialText] = useState(() => reveal && !streaming && typeof children === 'string' ? children : null);
  const [cursor, setCursor] = useState(0);
  const eligible = initialText !== null && children === initialText && !streaming;
  useEffect(() => {
    if (!eligible || reduce) return;
    const startedAt = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(initialText.length, Math.floor((now - startedAt) * 110 / 1000));
      setCursor(next);
      if (next < initialText.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [eligible, initialText, reduce]);
  const revealing = eligible && !reduce && cursor < initialText.length;
  return <div data-slot="streaming-response" data-state={streaming ? 'streaming' : 'complete'} data-revealing={revealing || undefined} className="w-full whitespace-pre-wrap break-words text-sm leading-7 text-foreground [&_a]:underline [&_pre]:overflow-x-auto">
    {eligible ? <><span className="sr-only">{initialText}</span><span aria-hidden="true">{revealing ? initialText.slice(0, cursor) : children}</span></> : children}
  </div>;
}

export function AgentActivity({ label }: { label: string }) {
  return <div role="status" className="flex min-h-7 items-center gap-2 text-sm text-muted-foreground">
    <LoadingBars />
    <span>{label}</span>
  </div>;
}

export type AgentTodoItem = { id: string; title: string; status: 'pending' | 'in-progress' | 'completed' };
export function TodoList({ title, items }: { title: string; items: readonly AgentTodoItem[] }) {
  const labels = { pending: 'Pendente', 'in-progress': 'Em andamento', completed: 'Concluído' };
  return <details className="w-full rounded-2xl border border-border/70" open>
    <summary className="cursor-pointer rounded-2xl px-4 py-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">{title} · {items.filter(item => item.status === 'completed').length}/{items.length}</summary>
    <ol className="space-y-1 px-4 pb-3">{items.map(item => <li key={item.id} className="flex items-center gap-2 py-1.5 text-sm text-muted-foreground">{item.status === 'in-progress' ? <LoadingBars /> : <Icon name={item.status === 'completed' ? 'CheckCircle2' : 'MoreHorizontal'} purpose="small" />}<span className="sr-only">{labels[item.status]}: </span>{item.title}</li>)}</ol>
  </details>;
}

export type PromptInputProps = {
  value: string; onValueChange: (value: string) => void; onSubmit: (value: string) => void;
  loading?: boolean; disabled?: boolean; onStop?: () => void; leadingAction?: ReactNode;
  label: string; placeholder?: string; sendLabel?: string; stopLabel?: string;
};
export function PromptInput({ value, onValueChange, onSubmit, loading, disabled, onStop, leadingAction, label, placeholder, sendLabel = 'Enviar mensagem', stopLabel = 'Parar resposta' }: PromptInputProps) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const measurement = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const resize = () => {
      if (textarea.current && measurement.current) textarea.current.style.height = `${Math.min(192, Math.max(48, measurement.current.scrollHeight))}px`;
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (measurement.current) observer.observe(measurement.current);
    return () => observer.disconnect();
  }, [value]);
  const submit = () => { if (value.trim() && !disabled && !loading) { onSubmit(value.trim()); textarea.current?.focus({ preventScroll: true }); } };
  return <form onSubmit={event => { event.preventDefault(); submit(); }} data-slot="prompt-input" className="relative w-full rounded-2xl border border-solid border-border/80 bg-background p-2 focus-within:border-foreground/25">
    <div ref={measurement} aria-hidden="true" className="pointer-events-none invisible absolute inset-x-2 top-0 whitespace-pre-wrap px-2 pt-1.5 text-sm leading-6 [overflow-wrap:break-word] pointer-coarse:text-lg">{`${value}\u200b`}</div>
    <textarea ref={textarea} rows={2} value={value} disabled={disabled} aria-label={label} placeholder={placeholder} onChange={event => onValueChange(event.target.value)} onKeyDown={event => {
      if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
      event.preventDefault(); submit();
    }} data-slot="prompt-input-textarea" className="block w-full resize-none appearance-none overflow-y-auto rounded-none border-0 bg-transparent px-2 pt-1.5 pb-0 text-sm leading-6 text-foreground shadow-none outline-none focus-visible:outline-none placeholder:text-muted-foreground pointer-coarse:text-lg disabled:opacity-50" />
    <div className="mt-1 flex min-h-8 items-center gap-1">
      {leadingAction}
      <button type={loading ? 'button' : 'submit'} aria-label={loading ? stopLabel : sendLabel} disabled={loading ? !onStop : !value.trim() || disabled} onClick={loading ? onStop : undefined} className="ms-auto grid size-8 shrink-0 place-items-center rounded-full border-0 bg-primary p-0 text-primary-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:size-11">
        {loading ? <span aria-hidden="true" className="size-3 rounded-xs bg-current" /> : <Icon name="ArrowUp" purpose="action" />}
      </button>
    </div>
  </form>;
}
