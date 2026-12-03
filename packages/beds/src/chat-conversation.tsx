import type { ReactNode } from 'react';
import type { ChatWorkspaceProps } from './chat-workspace';
import { AgentActivity, MessageScroller, PromptInput, StreamingResponse, TodoList, type AgentTodoItem } from './chat-agents';
import { Button } from './controls';

export type ChatConversationProps = ChatWorkspaceProps & {
  composerActions?: ReactNode;
  tasks?: readonly AgentTodoItem[]; taskLabel?: string; activityLabel?: string;
};

/** beUI chat-app composition without its sidebar. BEDS owns all geometry. */
export function ChatConversation({ title, label, messages, draft, onDraftChange, onSubmit, state, disabled, error, onCancel, onRetry, emptyState, composerLabel = 'Mensagem', placeholder, sendLabel, cancelLabel, retryLabel = 'Tentar novamente', streamingLabel = 'Respondendo', activityLabel, composerActions, tasks, taskLabel = 'Seu perfil' }: ChatConversationProps) {
  const streaming = state === 'streaming';
  return <section aria-label={title} className="es-chat-conversation flex h-dvh min-h-0 w-full flex-col bg-background text-foreground">
    <h1 className="sr-only">{title}</h1>
    <MessageScroller label={label} busy={streaming}>
      {messages.map(message => <article key={message.id} data-slot="message" data-from={message.role} aria-label={message.label ?? (message.role === 'user' ? 'Sua mensagem' : title)} className={message.role === 'user' ? 'ml-auto max-w-[88%] whitespace-pre-wrap break-words rounded-2xl bg-muted px-4 py-3 text-sm leading-6' : 'w-full min-w-0'}>
        {message.role === 'assistant' ? <StreamingResponse streaming={message.state === 'streaming'} reveal={message.reveal}>{message.content}</StreamingResponse> : message.content}
      </article>)}
      {!messages.length && !activityLabel && !streaming && <div className="py-12 text-sm leading-7 text-muted-foreground">{emptyState}</div>}
      {(streaming || activityLabel) && <AgentActivity label={activityLabel ?? streamingLabel} />}
      {tasks && tasks.length > 0 && <TodoList title={taskLabel} items={tasks} />}
    </MessageScroller>
    <footer className="mx-auto w-full max-w-3xl shrink-0 px-5 pt-2 pb-[max(20px,env(safe-area-inset-bottom))] sm:px-8">
      {error && <div role="alert" className="mb-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm"><p>{error.message}</p>{onRetry && <Button label={retryLabel} compact onClick={onRetry} disabled={disabled} />}</div>}
      <PromptInput value={draft} onValueChange={onDraftChange} onSubmit={onSubmit} loading={streaming} disabled={disabled} onStop={onCancel} label={composerLabel} placeholder={placeholder} sendLabel={sendLabel} stopLabel={cancelLabel} leadingAction={composerActions} />
    </footer>
  </section>;
}
