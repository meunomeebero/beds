# Lucy conversation composition

RC25 prompt correction (2026-09-21): follow the upstream PromptInput surface and
round icon-send control rather than generic text buttons. Explicitly reset textarea
border/appearance/shadow because this package has no Tailwind preflight. A single
keyboard-only outer focus indicator replaces nested textarea/composer outlines.
Desktop controls remain 32px, touch targets 44px; textarea and measurement copy
both use 16px on coarse pointers. Regression: `node --test scripts/prompt-input.test.mjs`.
Source/build checks are not rendered visual approval.

Local rc.24 adds `ChatConversation` without a sidebar. `ChatWorkspace` and the older chat primitives remain available.

Bounded source adaptations from https://beui.dev/r/chat-app.json (retrieved 2026-09-21): `message-scroller.tsx`, `prompt-input.tsx`, `streaming-response.tsx`, `agent-activity/index.tsx`, and `todo-list.tsx`. The original chat-app is a sidebar shell; BEDS composes its conversation anatomy without that dependency. No runtime beUI imports.

- MessageScroller retains the 56px live-edge threshold and ResizeObserver following. Scrolling upward suspends following; an explicit button returns to the latest message. Following is instant to avoid repeatedly interrupting smooth scrolling during streaming.
- PromptInput keeps controlled text, measured 2–8-line sizing, composition-safe Enter, Shift+Enter, attachment slot and stop/send controls. The host owns draft clearing and delivery.
- StreamingResponse defaults to rendering host content directly. RC27 adds opt-in `reveal` for complete plain-text greetings, following the beUI demo (110 characters/second). Eligibility is captured on mount so finishing SSE cannot replay the response. Reduced motion shows the complete text; frames are canceled on cleanup. Assistive technology receives complete text, not repeated character updates. This visual effect never changes transport state or invents activity. Static checks only; visual acceptance remains with the user.
- AgentActivity displays only supplied processing labels; reduced motion disables its passive opacity pulse.
- TodoList accepts factual task statuses. No simulated percentage or timer. Native disclosure keeps the list keyboard accessible.
- Existing ApprovalCard/QuestionCard handle explicit choices and consent; payment tokens remain host-only.

No public className/style escape hatches. No model selector, sidebar, image generation, syntax highlighter or agent runtime. API, auth, SSE, uploads and persistence belong to the host.

Static motion review: only the passive processing opacity pulse was added, with reduced-motion handling; no animated transcript layout or per-token entrances. Visual acceptance remains with the user; no frontend E2E was run.
