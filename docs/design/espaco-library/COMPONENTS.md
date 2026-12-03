# Espaço library — public component contract

Visual decisions: [Foundations](FOUNDATIONS.md). Executed checks: [Validation](VALIDATION.md). Historical prototypes do not supply current defaults.

Public entry: `packages/beds/src/index.ts`. Exact TypeScript declarations are the API authority. Import reusable components from `beds`; no private subpaths or arbitrary className/style props on BEDS components. Apps may compose them with native elements and app-owned layout CSS. Named variants select component contexts, not whole-page designs. States: [STATES.md](STATES.md); component dimensions/type: [FOUNDATIONS.md](FOUNDATIONS.md).

The inventory is being classified under [Agnostic DS](AGNOSTIC-DS.md). The source
barrel, not historical section counts below, is authoritative during migration.
Landing, benefits, footer, onboarding, checkout, processing and results are now
app-owned recipes; their names and types are no longer imports from `beds`.
`brands` was removed; identity and presets are caller-owned.

## Parity patterns (0.3.0-rc.4) — 14

Contract: [Document editor, rating and board drag](RC4-PATTERNS.md). Lab: `?view=document-editor`, `?view=kanban` (drag), `?view=editing` (pressed chip, quiet link), `?view=commerce` (struck price).

| Component | Job |
|---|---|
| `DocumentWorkspace` | Document stage + resizable side pane + footer strip; one tab pill below a 960px frame |
| `DocumentToolbar` | The stage's top bar: version status, actions, notes |
| `DocumentSheet` | One paper sheet on the stage (light in both themes) |
| `RevisionList` | Version history, newest first, with state dots and one open action |
| `EditorPane` | The side pane: heading, fit line, version status, section cards at pane density |
| `VersionNote` | Which version is on screen, as a dotted line with one action |
| `PendingLine` | One live line with a pulsing dot for work that replaces a block |
| `BulletFields` | One field per bullet, each with a quiet ×, plus a ghost add |
| `ChipInput` | Chips with a quiet × and a field with Adicionar; refuses repeats |
| `EntryList` | Flat rows that open their fields; the open row carries ↑ ↓ and remove |
| `RatingStrip` | Star radios + submit, receipt with a low-score follow-up, one trailing feedback action; two rows on phones |
| `KanbanCard` | One draggable card slot on a `KanbanBoard` with `drag` |
| `KanbanDragHandle` | The grip inside a card (32px, 44px on phones), the keyboard pick-up |
| `StruckPrice` | A struck list price before the price that applies |

Changed: `KanbanBoard` `drag` and `KanbanColumn` `id`; `EditableSection` `index` (staggered entrance); `EditFooter` `layout="stacked"` + `children`; `Chip` `pressed` + `onPressedChange`; `LinkButton`/`TextLink` `purpose="quiet"` and `LinkButton` `dot`; `PricingCard` `price.listLabel`; `Icon` gains `ArrowDown`.

## Parity patterns (0.3.0-rc.3) — 22

Contract: [Result, board, editing and commerce patterns](RC3-PATTERNS.md). Lab: `?view=result-patterns`, `?view=kanban`, `?view=editing`, `?view=commerce`.

| Component | Job |
|---|---|
| `ScoreComparison` | Before/after score board: count-up, two segmented rows, optional celebrated gain, band, criteria and notes |
| `ScoreMeter` | 28-segment score bar with gain segments and caller-owned level palettes |
| `ConfettiBurst` | One-off confetti for a real win; absent under reduced motion |
| `NextStepCard` | The one next step: full-width stacked actions, note, emphasis state |
| `ChangeSummary` | What changed: neutral chip groups, lines and a closing note |
| `SelectionNote` | Which items went in, were left out or were shortened, with reason tags |
| `ChipChecklist` | Pressable confirm chips with locked/frozen states and a status line |
| `BinaryQuestionList` | A few yes/no questions saved on tap |
| `KanbanBoard`, `KanbanColumn` | Sideways stage board with fixed columns and count pills |
| `EditModeBar`, `EditableSection`, `EditFooter`, `AddSectionTile` | Single in-place edit mode |
| `StepList` | One-question-at-a-time checklist or progress steps |
| `VersionCompare` | Keep or replace one value (stays / goes / unused) |
| `PromptCard` | Tinted-tile prompt that collapses away |
| `SuccessMark` | Drawn completion mark |
| `CouponField` | Coupon toggle, field with Apply, applied and kept rows |
| `InlineSuggestion` | A hint with one action that never acts by itself |
| `ConsentNotice` | First-run usage-data notice (floating or inline) |
| `InstructionSteps` | Numbered setup steps with embedded content |

`CodeSnippet` adds `variant="pill"` and `hideLabel`.

## Reusable segmented meter

`MeterSegments` exposes the existing shared meter anatomy without prescribing
label/value layout. Required: `label` and `value` (number or null). Optional:
`max` (100), semantic `tone`, `rounding`, accessible `valueText`, `role` (meter or
progressbar), `animateFill` and `paused`. Null/invalid evidence stays unavailable;
known values clamp to the valid range. Animation does not delay accessible values.
Use `SegmentedMeter` when the standard visible label/value row is appropriate.
Storage quota and background-task progress are independent reuse cases. This is
the existing sourced implementation, not a newly invented or duplicated widget;
its motion provenance remains in [Provenance](PROVENANCE.md).

## Checkout — 3

Optional app recipe, not exported from `beds`.

`CheckoutLayout`,`OrderSummary`,`CheckoutSection`:focused purchase composition,
host-formatted order summary,named form/status sections. No payment SDK,pricing
logic or invoice assertion. Reuse fields,radio groups and confirmed-payment
presentation. [Contract and source mapping](CHECKOUT.md).

## Results — 5

Optional app recipe, not exported from `beds`.

`ResultLayout`,`ResultScore`,`ResultFindings`,`ResultSection`,`ResultOffer`:
proof first,contextual next action,readable findings and host-owned detail.
Finite0–100 scores,missing value preserved,raw signed delta;max2 displayed
decimals,sub0.01 change explicit. `locale` controls numeric formatting.
Offers accept mutually exclusive native href or callback actions;price/terms
describe the primary control. No entitlement,pricing,checkout or delivery logic.
[Contract and source mapping](RESULTS.md). No slot machine or conversion promise.

## Processing — 1

Optional app recipe, not exported from `beds`.

`ProcessingView`: controlled ordered phases,estimated progress,narrative,
disclosed activity,optional metrics,pause and host terminal/recovery actions.
Types:`ProcessingViewProps`,`ProcessingStep`,`ProcessingStory`.
[Contract and source mapping](PROCESSING.md);no application timing in the DS.

## Landing composition — 7

Optional app recipe, not exported from `beds`.

`LandingPageLayout`, `LandingHero`, `LandingSection`, `ProductDemo`,
`DocumentPreview`, `ProcessSteps`, `FAQSection`: product-neutral native
landmarks/navigation/CTAs, controlled demo tabs, readable document sample,
ordered workflow and native disclosures. No new consumer styling API.
Reuse existing benefits, pricing, footer and application card.
[API, flow and scoped review](LANDING-PAGE.md).

## Landing benefits — 2

Optional app recipe, not exported from `beds`.

`BenefitsSection`: heading, optional description, ordered benefit items, optional
native action/note. Fixed first-card emphasis; page/section semantic contexts.
`BenefitIllustration`: static decorative documents/profile/match/conversation/board
miniatures. No metrics or behavior. [Contract](BENEFITS.md).

## Landing footer — 1

Optional app recipe, not exported from `beds`.

`LandingFooter`: site-level closing message, named link groups, optional
community/legal navigation, native primary CTA and decorative brand wordmark.
No generated destinations or product state. [Contract](LANDING-FOOTER.md).

## Application kanban — optional app recipe

`ApplicationBoard` and `ApplicationCard` are not package exports. Their job,
resume and ATS/FIT model belongs to the optional catalog recipes; it is not a
generic collection or board contract. The table below describes that recipe.

| Component | Contract | Evidence / constraint |
|---|---|---|
|`ApplicationBoard` |`label/columns`;optional `destinations/onMove/announcement/emptyLabel` |Controlled status lanes;derived counts;per-item `moveTo ∩ destinations`;an optional host catalog may name destinations without visible lanes, while omitted catalog preserves the legacy columns fallback. Host owns permissions/transitions;compact shared ApplicationCard;no drag/persistence;[contract](KANBAN.md). F3 NO_FIT for beUI `kanban` (registry slug 404) and `swipeable-list`: mobile swipe actions/refresh would add a different item contract and interaction model |

`ApplicationCard purpose="kanban"`: named compact layout, small folio beside
identity, options menu for supplied destinations; default purpose unchanged.

## Blog posts — 2

| Component | Contract | Evidence / constraint |
|---|---|---|
|`BlogPostCard` |`title/href`;optional `image/author/excerpt/published/readingTime/tags/headingLevel` |Native editorial link;passive topics;no nested actions;full title and recovered excerpt;[contract](BLOG-POST.md) |
|`BlogPostList` |`label/children` |Named ul,one direct child per item;fixed reading width and rhythm;no data fetching |

## Date items — 2

| Component | Contract | Evidence / constraint |
|---|---|---|
|`DateItem` |`title/date`;optional `description/status`;zero or one `href/onOpen` |Mini calendar + full wrapping content;native action/link or static row;host-formatted date;[Date item](DATE-ITEM.md) |
|`DateItemList` |`label/children` |Semantic named ul;one direct item per child;fixed quiet rhythm,no inferred selection |

## Payment confirmation — 1

| Component | Contract | Evidence / constraint |
|---|---|---|
|`PaymentConfirmation` (app recipe, not a package export) |`title/merchant/purchase/receipt`;optional `description/mark/invoice/continueAction/animate/headingLevel` |Confirmed-only example;paper motion never confirms payment or emits an invoice;[recipe contract](PAYMENT-CONFIRMATION.md) |

## Foundation — 7

| Component | Contract | Evidence / constraint |
|---|---|---|
|`DesignSystemProvider` |`children`, required `theme` and `brandColor`; optional `onThemeChange`, `fieldBorder=soft` (`soft/strong`; `default` is a deprecated alias of `strong`) |Fixed light/dark roles; single validated brand; no palette/font/style object. `soft` (default since 0.3) gives text-entry controls the structural card border; `strong` restores the 3:1 outline. Marks never soften |
|`Icon` |`name:IconName`, `purpose=navigation` (`navigation/action/small/feature`) |Lucide 24×24 viewBox/1.5 stroke/round caps and joins/monochrome currentColor; fixed 14/16/12/20px respective purpose sizes; existing sidebar 16px override |
|`Text` |`children`; `variant=body-small`, `tone=default` |Fixed contextual type; variants page-title/section-title/chat-title/body/body-small/label/caption/overline/option/metric; default/secondary tone only |
|`Avatar` |`name`, optional `src`; `purpose=account` (`account/workspace/profile/forum`) |Fixed size by identity context;forum40px/r8;fallback initials;no caller pixel size. Broken image recovers once per URL to the deterministic initials — no retry loop,no network-generated identity;a changed `src` retries from scratch |
|`TextLink` |`href`; optional `external/ariaLabel/purpose` |Text-level native link. `purpose="inline"` (default, prose) keeps an underline from the border token. `purpose="nav"` (header, footer, link lists) has no underline at rest and draws a 1.5px `currentColor` underline from the inline start on fine-pointer hover or `:focus-visible`, 220ms, instant under reduced motion, `text-decoration` under forced colors. `external` adds a 12px up-right glyph and safe `rel`; no color/style overrides |
|`LinkButton` |`label/onClick`; optional `purpose/disabled/dot/underline` (`dot`: a 6px brand dot, pair with `purpose="quiet"`; `underline`: a standalone `nav` action underlined at rest) |Native `<button type="button">` that looks like `TextLink`, for in-page actions (open a dialog, switch a view) placed among links where a filled or ghost `Button` would compete with the screen's primary CTA. Same `inline`/`nav` purposes and focus ring; disabled never draws the underline. Navigation to a URL uses `TextLink` |
|`BrandMark` |Required caller-owned `src` and accessible `label` |18×18 contained image; no embedded logo or recoloring. Larger wordmarks belong in app-owned image composition. |
|`ThemeToggle` |Optional `label/lightLabel/darkLabel` |Reads actual provider theme; invokes provider callback; disabled when callback absent; real theme control, unlike legacy fixture |
|`AnimatedNumber` |`value` (`number \| null`), `format`; optional `fallback=—`, `duration=1.1`, `startOnView=false`, `initialValue` (known prior number) |Tabular count-up to the true value. The first ready frame uses the current value unless `initialValue` supplies a known prior frame; `null` or non-finite → renders `fallback` from the first frame and never paints a fabricated zero. `startOnView` delays motion while preserving the truthful ready frame; the live reduced-motion preference is observed after mount and jumps straight to the final value; integer targets snap per frame. Not for evidence whose displayed text must stay stable, such as result scores. A adaptation of beUI `number` |
|`ExpandingButton` |`label`; optional onClick/type/icon=ArrowRight/mark/context (deprecated)/accessibleLabel/disabled/busy/state/loadingLabel/successLabel/errorLabel |The focal call to action since 0.3: the shared `Button` pill in the `outline` variant with a trailing `ArrowRight` (md 40px, 44px coarse). Other icons are dropped; `mark` is a decorative leading `currentColor` glyph (16px); `context` no longer changes geometry. No brand-filled chip. [ExpandingButton](EXPANDING-BUTTON.md) |
|`HandDrawnArrow` |optional label/direction/shape/context/tone/drawIn |Decorative pen stroke pointing at a nearby target; three fixed shapes (curve/loop/straight), six directions, compact/default/hero geometry; note in `--font-hand`, stroke `aria-hidden`, whole component `pointer-events:none`; `brand` tints only the stroke via `--es-brand-ink`; one-time draw-in on view, full stroke under reduced motion and print. No path, color or size escape. [HandDrawnArrow](HAND-DRAWN-ARROW.md) |

Icon registry additions: `House`, `MessageCircle`, `ChartColumn`, `UserRound`, `Briefcase`, `Coins`, `ScanText`, `Bookmark`, `CalendarDays`, `ChevronsUpDown`, `Play`, `Pause`, `ArrowLeft`, `ShieldCheck` (privileged/admin rows). Existing names remain accepted. Former `SourceIcon` paths are [historical text evidence](../../../packages/beds/evidence/marketer-source-icons.txt), not runtime components. Callers cannot provide SVG paths, stroke, color or pixel size. Registry entries do not create configurable styling.

## Layout and navigation — 18

| Component | Required / optional API | Constraint |
|---|---|---|
|`Sidebar` |`children/label`; optional `collapsed/onCollapsedChange/onDismiss` |Named navigation surface; controlled compact mode and optional host close action. No page width, mobile query, main landmark or route ownership. See [navigation boundary](NAVIGATION.md). |
|`AppShell` (app recipe, not a package export) |Controlled sidebar and mobile state; optional header and content-width preset |Catalog-only page geometry and mobile focus/inert/skip-link orchestration. Not a universal layout contract. |
|`SidebarHeader` |`children`; optional search `{label,onClick}`, `closeLabel/expandLabel/collapseLabel` |Header controls read the nearest Sidebar context; collapse or close appears only when the host supplies its callback; labels are localizable. |
|`WorkspaceTrigger` |`name/onClick`; optional `mark/expanded/menuLabel` |40px profile control;17px mark/14px text; caller-owned ReactNode artwork in the mark slot, without overriding private component styles; menu accessible name accepts translated copy |
|`SidebarSection` |`children`; optional `label`; purpose primary/default/history |Default17px top;12/16px medium label inset 10px (on the row text edge),6px bottom gap,2px row gap;history15px top;primary horizontal40px controls/31px selected pill; unique heading relationship |
|`NavItem` |`label/icon`; either `href` or `onClick`; optional `active/badge/locked` |Primary active glyph filled currentColor with sidebar-color stroke;inactive outlined;no caller styling prop. Native link/button; beUI ai-sidebar row as the reference app ships it: 36px (44px coarse), 14/20px medium, 16px icon, gap10px, r10, padding10px; active = selected fill + heading text; accessible current state; icon registry. `locked` carries the truthful reason: the row stays visible and non-interactive (`disabled`, muted), keeps its accessible name and exposes the reason through `title` and the label — never a no-op handler |
|`SidebarFooter` |`children` |Anchored footer region; no plan policy |
|`ContentHeader` |`children`; optional `actions` |Compact header/location region; fixed slots |
|`PageContentHeader` (app recipe, not package export) |`title`; optional `description/leading/actions` |Example page-identity composition. Its784px measure and desktop/mobile page insets belong to the app, not the reusable heading contract. |
|`Breadcrumbs` |`items:{id,label,href?}[]`; optional label |Named ordered navigation; last item current page; preceding href items native links. beUI Breadcrumb as the reference app ports it (0.3.0-rc.2): 13/20px medium trail that wraps, ancestors as quiet 32px pills (8px inset, 6px radius, hover tint, 44px on coarse pointers), a 60% chevron inside the following item (mirrored in RTL), the current page in heading ink; a changed path fades and lifts levels 6px while siblings glide on the layout spring (reduced motion: fade only). Pull the trail back 8px in app layout so the first crumb's text meets the content edge |
|`PageHeader` |`title`; optional description/leading/actions |Page identity (the reference app `PageContentHeader`): H1 30/36px medium, -0.025em, balanced; lead 15/22px secondary, 60ch, 10px below; 36px leading slot; actions aligned to the bottom row; 26/32px H1 under 768px. No page margins or bottom padding: the page stack owns the header→content rhythm (48px). |
|`SectionHeader` |`title`; optional description/actions |Named section rhythm; no per-screen style |
|`Stack` |`children`; gap tight/default/section |Fixed semantic rhythm, not numeric spacing |
|`Inline` |`children`; gap tight/default; align start/center/between |Fixed wrapping/action grouping |
|`ResponsiveGrid` |`children` |Presentational relationship only: two equal columns from768px, one column through767px; fixed16px token gap and `min-width:0` containment. No grid ARIA, state, focus handling or visual props. |
|`Divider` |No props |Canonical theme boundary |
|`Surface` |`children`; role panel/subtle/raised; optional `id/focusTarget` |Panel transparent,r20,p16;subtle/raised intentional inset roles;no arbitrary fill. `id` is only a stable host-owned deep-link or relationship target. `focusTarget` adds programmatic focus with `tabIndex=-1`, never a tab stop; scroll, highlighting, route and request behavior stay host-owned. |
|`CollectionCard` |`avatar/identity/title/metadata/actions`; optional selection |Transparent,r24,p20;minimum260px desktop/240px mobile;identity wraps without losing the full value;content and controls caller-owned |
|`ActivityPanel` |`title/icon/children`;optional description;purpose=default/history |Transparent,r20,p16;minimum260px desktop,content-driven growth;mobile fits content;does not clip children or override nested ScrollableList containment;default header divider;history has no header divider;description keeps dotted HelpLabel in both;no ordering/request behavior |

Primary navigation reuses `NavItem` inside `SidebarSection purpose="primary"`:4px group gap,9px icon/text gap,11px horizontal padding and14px/21px text. Selected appearance persists on hover;150ms neutral transition,none with reduced motion. Collapsed controls fit the available sidebar width and preserve accessible names. Rail width and mobile breakpoint belong to the AppShell recipe, not Sidebar.

`Dock` / `DockItem` / `DockSeparator` are migrated to Tailwind + `motion/react` (beUI `dock`, 2026-09-18): 44px fixed item size, active pill glides via `layoutId` (`SPRING_LAYOUT`), glass `bg-card/80` + `backdrop-blur-xl`. No public sizing or styling escape hatches.

## Controls — 13

| Component | API | States / constraints |
|---|---|---|
|`Button` |`label`; optional onClick/type/variant/compact/icon/iconPosition/disabled/busy/state/loadingLabel/successLabel/errorLabel/accessibleLabel/aria-describedby/aria-expanded/aria-controls; `purpose` accepted but deprecated |beUI StatefulButton as the reference app ships it: pill md 40px (44px coarse), `compact` sm 32px (hit area padded vertically on touch), 14/12px medium. Variants: `secondary` (default, bordered surface), `primary` (neutral fill), `outline` (transparent + hairline; the focal CTA with `icon="ArrowRight" iconPosition="end"`), `ghost` (quiet), `destructive` (error outline, never a red fill). Pointer-only .97 press with a 160ms spring release; no hover lift. `state` loading/success/error (or `busy`) puts a spinner/check/cross in a fixed 24px slot, makes the button inert while loading (`aria-disabled` + `aria-busy`, clicks and form submission ignored, focus stays on it) and rolls a status label letter by letter (60ms total); a new caller `label` (copy, locale) swaps in place; keyboard activation and reduced motion change instantly. Long labels wrap inside the pill instead of clipping |
|`IconButton` |`label/icon/onClick`; optional disabled/ref/onKeyDown/aria-describedby/aria-haspopup/aria-expanded/aria-controls |Accessible name; shared 32px minimum target, 44px with coarse pointer; quiet hover tint (`--es-hover-soft`) and heading glyph. Semantic popup attributes support reusable triggers without duplicating their presentation. DropdownMenu uses this control. |
|`IconToggleButton` |`label/icon/pressed/onPressedChange`; optional disabled/aria-describedby |Controlled native `aria-pressed`; persistent accessible name; selected icon fills currentColor; no domain policy |
|`TextField` |`label/value/onChange`; optional description/warning/error/placeholder/disabled/readOnly/name/autoComplete/inputMode/spellCheck/focusOnError/reserveErrorLine/maxLength/enterKeyHint/type (text/email/url/tel/password/search)/action `{label,onClick,busy?}`; purpose field/settings/connection |`field` (default since 0.3) = beUI `input` anatomy the reference app ships for product forms: 14/20px medium label inset 4px, 6px gap, 44px pill, 14px inline padding, 16px text, 12/16px notes inset 4px. `settings` = dense 36px rows with 13/16px labels (admin and settings pages); `connection` keeps its measured 40px box. Every purpose: soft structural border by default, focus = heading-tinted border plus a 2px soft ring (no hard outline; transparent outline paints Highlight in forced colors), error = error border plus ring, a one-shot 6px/450ms shake and a message that settles in from a 4px blur. Placeholder `--es-placeholder` (opaque; 5.49:1 light, 5.8:1 dark on `--es-field`); a read-only value uses the editable value colour. `reserveErrorLine` keeps the error slot occupied so appearing errors never shift layout. `warning` (0.3.0-rc.2, the reference app's Field) is a gentle note under the field led by an amber glyph, `role="status"`, described by the input, entering and leaving like the error; it never blocks anything. `action` (0.3.0-rc.2) puts one sm secondary pill inside the field at its trailing edge (coupon "Aplicar"): the pill border then lives on a wrapper so typed text never runs under the button, the soft ring follows the input's own focus, the error paints the wrapper, and a disabled field disables the action; wrap the field in a form whose submit runs the same action so Enter applies it |
|`DateField` |`label/value/onChange`; optional description/error/disabled/readOnly/name/autoComplete/focusOnError/reserveErrorLine/min/max/required/purpose (field/settings) |Controlled native `type="date"` field. `value`, `min` and `max` are ISO calendar-date strings (`YYYY-MM-DD`); empty `value` is valid. Browser localization, date parsing, validation copy, timezone conversion, availability and business policy remain caller-owned. Geometry, focus and error recovery match `TextField` (field purpose by default); no custom calendar or wheel picker. [Contract](DATE-FIELD.md) |
|`TextAreaField` |Field contract except `type`/`enterKeyHint`/`action`; purpose field/settings; forwarded ref |Multiline role: `field` (default) grows with what is written from a 96px floor up to 280px, then scrolls inside, and, when it grows while the caret is on its last line, brings its foot (lowest rendered note, else the field) in view; other edits keep native caret scrolling; a sticky bar below needs `scroll-padding-block-end` on the scroller (`field-sizing: content`, no resize grip; browsers without it keep the vertical resize handle), 20px radius, 16px text; `settings` dense 8px radius, 100px minimum, vertical resize; same soft border/focus/error/warning as `TextField`; honors `reserveErrorLine` |
|`SearchField` |`label/value/onChange`; optional placeholder/disabled/name/autoComplete/inputMode/spellCheck/maxLength/purpose (field/settings); forwarded ref |Native search input with a visually hidden label; filtering external. `field` (default) = the product search pill (44px, leading 16px glyph, 16px text); `settings` = the dense 32px toolbar search. Soft border and 2px soft focus ring on the whole pill |
|`RangeSlider` |`label`; optional value/defaultValue/onValueChange/min/max/step/disabled/description/formatValue/name/id/showTicks |Native single-value range; controlled value remains authoritative, uncontrolled state is local; label and formatted value stay visible; an off-grid `max` resolves to the last legal grid value in React, text, ARIA, callback and native input; keyboard/form/RTL semantics remain native; 40px desktop/44px coarse target, 2px focus perimeter and forced-colors fallback; ticks are decorative and capped at50 intervals. No quantity, price, promotion, checkout or persistence policy. [RangeSlider](RANGE-SLIDER.md) |
|`Checkbox` |`label/checked/onChange`; optional description/disabled |Native checked semantics; visible source checkbox U, local visual A |
|`Switch` |Same toggle contract |Measured32×18.4px track/16px thumb; functional blue selected; native switch semantics;visible label names input,description associated separately without repetition |
|`SegmentedControl` |`label/value/options/onChange`; options id/label/disabled?; variant pill/joined (both render the pill) |Native exclusive radios on the shared tab pill (beUI Tabs `pill`, the reference app `SlidingChoices`): 40px track on the surface (4px inset, 4px gap), 32px options at 14/20px medium (44px coarse), a primary pill gliding on a no-overshoot spring (245/36/1.2) and the selected label drawn as an on-primary copy clipped to the pill every frame. Pointer/Space use native activation; Left/Right (joined also Up/Down/Home/End) move focus while skipping disabled options; keyboard selection/reveal is instant and direction-aware in RTL; checked state and indicator stay caller-controlled under lag/rejection; reduced motion jumps; the 2px focus ring is painted inside each option; width follows the options, then a contained scroll lane; forced colors outline the pill and paint the label `Highlight` |
|`Tabs` |`label/value/items/onChange`; items id/label/disabled?/content; variant activity/connection/settings |Named tablist/panels on the same tab pill as `SegmentedControl` (one tab pill, proportional to the 40px button). `activity` (default) = pill above a 16px-gap panel; `settings` = pill with a 24px panel gap (the former 48px boxed tab + underline is retired); `connection` = framed 16px-radius card with equal-width tabs and a 16/32/32px panel. Overflow scrolls inside the track with fades and 36px pointer-only chevron edge controls over the track ends (0.3.0-rc.2, the reference app's tab pill; Tab goes from the tablist to its panel); roving focus; arrows/Home/End skip disabled and mirror in RTL; controlled value; pointer glide animates while keyboard and reduced motion settle instantly; disabled tabs keep native semantics at reduced opacity. [Settings](SETTINGS.md) |
|`RadioGroup` |`label/value/options/onChange`; optional description/error/disabled/name/purpose |Default16px indicator/8px rhythm unchanged;accepted pointer selection uses an instance-scoped dot layout spring and `.92` press (pointer-state spring; option labels never join the tab order);native keyboard navigation is instant. `purpose="question"` keeps numbered52px minimum rows with immediate number→check and no transform/layout motion. Native fieldset/radios;label remains visible standalone;QuestionCard hides repeated legend only. Caller owns selection/validation |
|`FileUploadField` |`label/files/onFilesChange/dropLabel/browseLabel/removeLabel`; optional description/error/status/accept/multiple/disabled/purpose/documentLabel/dragLabel |Controlled callback-only picker/drop/list/removal;document purpose adds illustrated entry;cancel preserves selection,removal restores focus. No serialization,upload,validation or persistence. [Document upload](DOCUMENT-UPLOAD.md) |

Button `purpose` (`default/welcome/connection`) is accepted for compatibility only: since 0.3 every button shares the pill geometry above. Per-component CSS that resized buttons inside cards, pricing, decisions and drawers was removed so one geometry renders everywhere.

Button, IconButton, IconToggleButton, TextField, DateField, TextAreaField, SearchField, Checkbox, Switch, SegmentedControl and all Tabs variants use Tailwind utilities + `motion/react` (F1/F2, beUI-sourced, 2026-09-19; geometry realigned to the reference app in 0.3: pills, soft fields, one tab pill), legacy `.es-*` class hooks dropped for element/role/`data-purpose` selectors, interaction motion in the [motion contract](STATES.md). `DateField` reuses the already-adopted beUI `input` anatomy with the platform `type="date"`; the separately discovered beUI `wheel-picker` is not a date-form replacement. Checkbox/Switch keep a full-area invisible native input (`inset-0`, `opacity-0`) so the real element owns the >=44px coarse hit-target. SegmentedControl keeps native radio participation, transfers focus to the accepted keyboard destination, and derives checked/indicator state only from the controlled value; keyboard navigation/reveal is instant, pointer selection uses an instance-scoped layout indicator and beUI press scale, and the focus perimeter remains inside the lane in light/dark/forced-colors. Tabs keep their variant-specific geometry and controlled native semantics; pointer/edge reveal can use the beUI layout spring and panel fade, while Arrow/Home/End/Enter/Space and reduced motion use zero-duration indicator/panel transforms. Settings keeps its measured scroll lane, RTL keyboard behavior, forced-colors indicator and 2px underline; all layout indicators are reduced-motion guarded.

## Overlays — 11

| Component | API | Constraints |
|---|---|---|
|`Select` |`label/value/options/onChange`;optional disabled/icon/hideLabel;variant input (default since 0.3)/field/compact/filter/context |Form variants show `label` above the trigger like `TextField` (14/20 inset 4px for `input`, 13/16 for `field`); `hideLabel` keeps it accessible-only for filter bars or rows that already show a label. `input` = the 44px full-width pill that sits flush with `TextField`; `field` = 36px row beside settings-density fields; `compact` = 32px toolbar pill (sm button height); `filter` = 40px bordered toolbar pill; form variants share the field focus (heading-tinted border + 2px soft ring, also while open). Option id/label/description?/icon?/disabled?;selected check and active option separated;260px popup |
|`FilterSelect` |`label/value/options/onChange`;optional disabled/icon |Transparent toolbar pill (the `filter` variant): calendar default, up/down chevrons, 40px, hairline border, 14px text; controlled options, not a date-range engine |
|`HelpLabel` |`label/description`;optional icon |Dotted explanation affordance;hover/focus/touch;noninteractive tooltip,Escape/outside dismissal;internal placement |
|`DropdownMenu` |`label/open/onOpenChange/items/onSelect`; optional icon |Items id/label/icon?/disabled?/destructive?;160px period-style popup; keyboard and disabled handling |
|`Tooltip` |`label`, one compatible library control child |Associates aria-describedby while open; keyboard/pointer/touch; fixed bottom-default placement with 8px anchor gap and internal viewport clamp; animated surfaces reserve a width-scaled overshoot margin while the public viewport guarantee stays >=8px; no arbitrary wrapper CSS; A adaptation of beUI `tooltip` |
|`Dialog` |`open/onOpenChange/title`; optional children/description/actions/artwork; variant standard/welcome; `motionPreset:elastic\|quiet`; `stickyActions` (only the body scrolls; actions stay below it, top border, safe-area bottom; at 480px of height or less (inclusive) the whole surface scrolls); `artworkSize:default\|compact` (welcome stage 200/128px) |Native modal; labelled content; focus recovery; standard geometry derived from command surface A; welcome geometry M; artwork only in welcome region; `elastic` (default since 0.3.0-rc.2, the reference app's modal motion) uses one internal surface spring, independent fade and short ease-out exit; `quiet` keeps the 0.2 fade. Opening focus lands on the native shell (a programmatic target, no ring around the surface since 0.3.0-rc.2); every control inside keeps its own focus ring |
|`SandboxedHtmlPreview` |`title/html` |Read-only server HTML in native `iframe srcDoc`; empty `sandbox`, `no-referrer`, fixed responsive frame. Use inside BEDS Dialog/Drawer; host owns content trust, request/error/retry and all following actions. [Contract](SANDBOXED-HTML-PREVIEW.md) |
|`CommandPalette` |`open/onOpenChange/label/query/onQueryChange/items/onSelect`; optional emptyLabel |672px search/list surface; native modal; fuzzy cursor/active-descendant choice; ArrowUp/Down cycle enabled options only; Home/End preserve the platform-native field behavior; reduced-motion-safe active-row motion; no network search or public upstream escape APIs |
|`SearchDialog` |Controlled open/query/items/onSelect; optional categories, resultsLabel, state, filterMode and copy labels; `SearchResult` adds categoryId/keywords/identity |Rich discovery overlay with category buttons, identity/result/description rows, keyboard hints and recovery. Shared native modal mechanics; CommandPalette keeps the controlled API while Home/End preserve the platform-native field behavior. [Search contract](SEARCH-DIALOG.md) |
|`Drawer` |`open/onOpenChange/title/children`;optional description,headerActions,actions,closeLabel,contentLabel; `motionPreset:elastic\|quiet` |Modal inline-end panel;full-height,independent body scroll,stable chrome,focus recovery;`elastic` (default since 0.3.0-rc.2) retains inline-end travel with independent fade and short ease-out exit;`quiet` keeps the beUI `drawer` slide. Children keep their own geometry (the former rule that forced every descendant button to 40/44px is gone; only the close control keeps 40/44px); text entry inside drawers and dialogs is outlined without a fill; footer actions stack full width, primary first, at 480px and below;no arbitrary motion/CSS escapes;caller owns data/dismissal policy. [Drawer contract](DRAWER.md) |
|`DrawerSection` |`title/children` |Named H3 content group inside Drawer;fixed spacing,no nested card or visual props |

Overlay placement is internally anchored/clamped/flipped, never consumer coordinates. Tooltip uses the beUI fixed portal/motion model but mounts inside the owning `.es-root` so fixed theme tokens resolve in both themes; its public BEDS API remains only `label` plus one compatible child. Source account466px height is fixture-specific. A welcome dialog is480px wide,24px radius with200px artwork region and24px content padding (M); private source artwork is not reused. Standard dialog672px/14px is A, derived from a measured command surface rather than a measured general-dialog claim. Native Popover/Dialog platform support and actual browser QA remain explicit.

## Settings and account — 8

Additional account footer:`AccountCredits` takes plan/label/balance/invalidValueLabel;
optional action/note. Ready/zero/loading/unavailable/error;meter only with valid
explicit bounds. [Account credits contract](ACCOUNT-CREDITS.md).

| Component | API | Constraints |
|---|---|---|
|`SettingsForm` |`label/children/onSubmit` |Named native form;Enter submits;prevents navigation;manual caller validation via field errors/first-invalid focus;caller owns pending state/persistence;fixed Stack/default rhythm,no styling escape. Never nest forms. |
|`SettingsRow` |`title/children`; optional description |Copy/control grouping; child control still needs accessible name |
|`SettingsGroup` |`children`; optional title/description;variant panel/section |Default transparent panel,r20,p16;section opt-in:unboxed,p0,16/24 heading,24px rhythm;named section. [Settings](SETTINGS.md) |
|`IntegrationRow` |`name/mark/action`; optional description/status |Transparent14px shell;measured64px row anatomy;action label/onClick/disabled?/busy?;no request |
|`RecentItem` |`title`; href or onClick; optional description/icon/meta |Quiet linked/action row; populated anatomy A where source only empty state observed; pressed state uses `--es-text` over `--es-pressed` rather than secondary text |
|`PlanCard` |`title/action`; optional usage/note |Transparent panel,r20,p16;usage label/value/max;fixed segmented meter;no billing policy;not the approved compact Home sidebar footer |
|`AccountMenu` |Controlled open/onOpenChange; trigger/identity/actions/onAction/workspaces/activeWorkspace/onWorkspaceChange/theme/onThemeChange; optional allWorkspaces/footer/labels incl. `lightLabel/darkLabel` |Identity name/description?/avatar?; action id/label/icon/disabled?; workspace id/label/mark?;280px source menu; theme option labels default Light/Dark and accept translated copy. Entrance and exit use the beUI Popover Morph corner clip (320ms) with panel spring; reduced motion uses a 120ms fade. The menu remains mounted through exit, and focus returns to the trigger on dismissal. |

Unlike the old prototype, portable AccountMenu exposes workspace and theme callbacks. Workspace/action selection closes and invokes the supplied callback. Caller feeds selected theme back into the provider; account UI and application theme must share state. Footer accepts a library composition such as PlanCard; no account-specific source content embedded.

## Feedback and data — 16

| Component | API | Evidence / constraint |
|---|---|---|
|`Badge` |`label`; tone neutral/success/warning/error/info; purpose tag(default)/status |Tag retains compact filled12/16px treatment and semantic inset. Status uses transparent12/18px regular secondary text,6px leading dot/gap; no border/shadow; complete labels wrap. Visible label carries meaning; no live-region or button semantics. Status is an A adaptation; beUI `animated-badge` roll/layout motion is adopted with the BEDS API and reduced-motion fallback, preview in ApplicationCard catalog |
|`StatusDot` |`label/status` |Named status shape; no color-only meaning |
|`Chip` |`label`; optional onRemove/removeLabel/disabled |A value the person added (skills, filters, recipients), as the reference app's profile editor draws it: 28px pill, 13/20px heading text on the subtle surface with a hairline inset (10px inline padding read-only; 12/4px with the ×). Reading shows plain chips; pass `onRemove` only in edit mode; `onRemove` adds a quiet round 24px × (secondary glyph, 8% heading tint on hover, inset focus ring) whose hit area grows to 36px without changing the chip height. Remove name defaults to `Remover {label}`; pass a localized one. Caller owns list semantics, removal and focus destination |
|`Notice` |`title`; optional description/tone/onDismiss/dismissLabel |Status/alert semantics; BEDS falls back to PT-BR `Dispensar notificação` only when the host supplies a dismiss callback without its own label; source complete notice matrix U; local A |
|`EmptyState` |`title`; optional description/icon/artwork/action/headingLevel |The reference app's empty-state anatomy: 40px round icon tile, or `artwork` (0.3.0-rc.2: the product's own mascot or illustration, caller-sized, 64–96px reads best, caller-owned semantics) in its place, 18px/1.4 balanced title, 14px/1.6 secondary reason (52ch), 20px rhythm, 40/24px padding (32/16 narrow); the one action is the outline pill with a trailing arrow. Action supplied, not inferred upsell |
|`EmptyStateCard` |`title/description`;exactly one of `image:{src,alt,fallbackLabel?}` or `illustration:'empty-folder'`;optional `icon`, `headingLevel:2\|3`, `action:{label,onClick,disabled?,busy?}` |Message-first card;480px maximum,r24,p8;image15:7/r16 or built-in folder/flies with visible pause and static reduced motion;transparent;optional next-step action, the outline pill with a trailing arrow (0.3.0-rc.2; was the neutral fill);compact EmptyState unchanged. [Contract](EMPTY-STATE.md) |
|`Skeleton` |Purpose line/avatar/card |Fixed A placeholder; decorative; not proof source loading state audited |
|`LoadingIndicator` |`label` |Named status adapted from beUI `loader`; no hidden async request or fabricated progress; reduced-motion fallback |
|`Toaster` + `toast` |Mount one `Toaster`; `toast(message|{id,message,tone,action,lifetime})`; `dismissToast(id)` |Fixed top-center notification stack adapted from beUI `animated-toast-stack`; upsert by id; neutral/pending/success/warning/error/info; pending/error/warning/action notices persist; action = the sm outline pill (32px, 44px on phones), dismiss = the quiet round × shared with chips; explicit close with translated dismissLabel and focus recovery; informational minimum5000ms,0 persists; hover/focus/hidden document pauses; scrollable queue retains every recovery; no position, motion or styling escape |
|`ProgressBar` |`label/value`; max100 default; tone neutral/brand |Native progress for available values; unavailable status; guarded finite bounds; A generic data primitive |
|`SegmentedMeter` |`label/value`; max100 default; tone neutral/brand/success; optional `valueText` |28 vertical segments,16px high,2px gap/radius;shared internal anatomy with ApplicationCard;label/ARIA value authoritative;generic quantization nearest,score quantization floor; `valueText` is forwarded as `aria-valuetext` only while the finite ratio is available and is omitted when unavailable |
|`Metric` |`label/value`; optional `numericValue/formatValue` and description |Fixed contextual display; typed numeric animation only when the caller supplies both live value and formatter; never parses the display string |
|`DataList` |`label/children` |Named grouping of library rows; not a source data-table implementation |
|`DataTable` |`label/unavailableLabel/columns/rows/state` |Native table semantics; fixed 640px narrow scroll lane; its region joins Tab order only with horizontal overflow; caller controls data and recovery; no selection/sorting; beUI `table` is explicit F3 NO_FIT because virtualization,selection,resize/reorder,editing and menus would change this contract |
|`HorizontalRail` |`label/children` |Fixed manual 272–320px card lane; touch, trackpad and native focused horizontal-key scroll only; no autoplay, pagination, card state or style escape |
|`Carousel` |`label/children`;optional localized `interactionHint` |Continuous forward34px/s circular rail;no visible playback/arrows;native scroll;hover/focus pauses,touch/wheel resumes after1200ms idle;Space on focused region toggles persistent pause;offscreen/hidden/reduced-motion stops;no motion tuning |
|`PagedCarousel` |`label/previousLabel/nextLabel/slideLabel({index,count})/children` |Finite manual gallery;0/1 slide stays static without Tab stop, controls or live position;2+ slides use one full-width slide per snap, drag/touch and adjacent buttons;RTL preserves visual Previous/Next order and Arrow keys follow visual direction;Left/Right on the focused region jump without animation;reduced motion makes button navigation instant;no autoplay,loop,plugins or visual escape hatch |
|`ScrollableList` |`label/children` |Fixed 192px vertical list region; all children remain rendered; joins Tab order only when it overflows; no virtualization, ordering or data state |
|`Pagination` |`label/page/pageCount/summary({page,pageCount})/previousLabel/nextLabel/onPageChange` |Controlled one-based adjacent navigation; bounds normalize non-finite/fractional values; summary receives the same normalized values; responsive stack; no request or route behavior; beUI `adaptive-stepper` is explicit F3 NO_FIT because quantity-stepper semantics and rolling numeric UI do not preserve page navigation |

`value=0` is valid. Null/non-finite value or invalid max yields unavailable; finite out-of-range values clamp defensively. No arbitrary segment count, dimensions or score thresholds exposed. Before/after meaning and source data accuracy remain caller responsibilities.

`NumberTicker` (beUI `number-ticker`, 2026-09-18) renders slot-machine rolling digits with staggered entrance; inherits font metrics; reduced-motion guards. Non-finite input stops before rounding, formatting, padding, glyph derivation or timers and renders one static `—` without prefix/suffix. Use for live metrics/counts only — never for the fabricated ATS score, which stays static by invariant. Public `className`/`digitClassName` props were removed per the BEDS contract.

Carousel RC11 replaces the RC9 edge-reversal/toolbar contract. Overflow uses three rendered copies of caller-controlled cards;one group is exposed to assistive navigation/Tab at a time. Pointer selection promotes its copy before focus;matching controlled values update every copy. Supply stable keyed,presentational cards;keep dialogs,requests and side effects outside repeated children. No per-copy data fetching,uncontrolled selection,caller hardcoded DOM IDs or analytics mount events. Underfilled rails stay single/static. Locale hint describes native scroll and Space pause;former pause/resume/previous/next label props removed.

## Forum topics — 2

| Component | API | Constraint |
|---|---|---|
|`ForumTopicCard` |`title/author`;exactly one `href/onOpen`;optional `excerpt/activity/repliesLabel/status/unreadLabel/selected` |Avatar-led native destination;transparent rest,neutral current;full subject wrap,excerpt recovered at destination;no data effects. [Contract](FORUM-TOPICS.md) |
|`ForumTopicList` |`label/children` |Named ul with one li per direct keyed card;fixed4px rhythm;not a listbox;no fragments wrapping multiple cards |

## Chat — 9

| Component | API | Evidence / constraint |
|---|---|---|
|`Conversation` |`label/children` |Named semantic message stack;fixed8px chronology gap;no arbitrary layout props |
|`ConversationBubble` |`role:user|assistant/children`;optional `sentAt/reactions` |User/assistant alignment and fixed surface anatomy;time remains visibly available instead of hidden behind an undiscoverable click;reactions are named metadata;no caller variant/color/radius escape |
|`ChatLayout` |`title/children`; optional mark/suggestions/recent |Measured header/composer/suggestion/recent grouping |
|`ChatComposer` |`label/value/onChange/onSubmit`; optional placeholder/context/tools/busy/disabled/onAttach/onCancel/error/purpose/sendLabel/attachLabel/cancelLabel;attachments/attachmentsLabel/onRemoveAttachment/attachmentPicker |Default geometry retained;guided adds visible label,error focus,mobile16px input. BEDS falls back to PT-BR `Enviar mensagem` and `Adicionar anexo ou contexto`; optional labels remain host-owned overrides, not forced product translation. Controlled attachment chips precede editor;full names,kind icons,individual removal and focus recovery. Optional local picker;no upload/read. Enter submits,Shift+Enter newline,IME guarded. [AI chat composition](AI-CHAT-COMPOSITION.md) |
|`SuggestionRow` |`icon/title/onClick`; optional description |Measured40px row/24px tile; content external |
|`ChatMessage` |`role:user|assistant`,children;status sending/sent/error;optional onRetry/purpose/author/mark |Default bubble retained;thread opens assistant prose across the lane and preserves newlines;optional author/DS mark;user bubble remains trailing. PT-BR sending/error recovery;no provider or streaming behavior |
|`ChatThread` (app recipe, not a package export) |`title/children/interaction/stepKey`;optional notice/announcement |App-owned transcript, H1, next-step placement and focus policy. Native selectors, no private component access. [AI chat example](AI-CHAT-COMPOSITION.md) |
|`ChatOptions` |`title/options/onChoose`;optional disabled |Native action rows from `ChatOption:{id,label,description?,icon,disabled?}`;no radio selection or automatic confirmation;no policy/provider calls. [AI chat composition](AI-CHAT-COMPOSITION.md) |
|`ChatWorkspace` |`label/title/messages/draft/onDraftChange/onSubmit`; optional `state/disabled/error/onCancel/onRetry/emptyState` and localized labels |Controlled beUI-chat-app presentation subset: ordered incremental transcript, native composer, stream/cancel/error/retry states; no session/SSE/identity/credit/network logic. [Contract](CHAT-WORKSPACE.md) |

APIs specify controlled local behavior, not provider integrations. A rendered reply fixture is not an AI response. Consumers coordinate context/tools availability with composer busy state; primitives do not silently mutate sibling slot controls. `ChatWorkspace` adds `ChatWorkspaceProps`, `ChatWorkspaceMessage` and `ChatWorkspaceError`; it preserves every prior chat export unchanged.

## Questions and approvals — 4

| Component | API | Constraint |
|---|---|---|
|`DecisionStatus` |`state/label` |Passive operational badge;approval/confirmation/processing/success/skipped/denied/error;fixed decorative icon,neutral surface;no focus stop,animation or live region |
|`DecisionActions` |`primary:{label,onClick,disabled?}`;optional secondary/alternative/disabled |Shared40px desktop/44px narrow pill buttons;primary then optional alternative then secondary;trailing secondary when all three exist;callbacks only,no persistence |
|`ApprovalCard` |`title/status/primaryAction/secondaryAction`;optional description/feedback/alternativeAction/details/context |Named transparent640px maximum,r24,p16;optional literal label/value summary and context;processing/resolved states lock actions;stable feedback status;caller owns approval policy |
|`QuestionCard` |`title/status/options/value/onChange/onConfirm/confirmLabel`;optional description/feedback/error/skipAction |Controlled numbered native radios;selection never submits;explicit submit passes enabled selected ID or null;validation focus and answer retention;processing/resolved locks;no nested forms |

Exact type exports and consumer examples: [Decision contract](DECISIONS.md).

## Pricing — 2

| Component | API | Evidence / constraint |
|---|---|---|
|`PricingCard` |`title/description/image/price/featuresLabel/features/action`;optional featured/actionNote/feedback/headingLevel |Transparent360px maximum,r24,p20;4:1 art;literal price and billing description;optional typed `price.amount` animates only a controlled real change;semantic benefit list;one full-width40/44px pill action;caller owns requests and outcomes |
|`PricingSection` (app recipe, not a package export) |`title/plans`;optional description/mark/headingLevel |Example comparison layout and first-featured policy are app-owned, not DS constraints;`PricingCard` remains the reusable public component |

Full API,source adaptation and validation: [Pricing contract](PRICING.md).

## Record presentation — 2

| Export | Public contract | Behavior |
|---|---|---|
|`DefinitionTable` |title,rows,unavailableLabel,emptyMessage;optional headingLevel |Native dl/dt/dd;transparent r20 key/value frame;icons,nullable values and actual links;zero preserved |
|`OptionList` |title,items,emptyMessage;optional headingLevel |Native list;identity/link/meta;independent controlled disclosure;inset fieldset of existing Switch controls;no persistence or permission grant inferred |

Types:DefinitionRow,DefinitionTableProps,RecordOption,OptionListItem,OptionListProps.
[Records contract](RECORDS.md) owns boundaries,reference adaptation and evidence.
Existing PlanCard remains the compact account/usage summary,not a plan comparison.
Neither a badge nor a button grants permission. Hosts must authorize, validate,
persist, deduplicate and report actual outcomes independently of presentation.
Existing Badge tag/status and compact RadioGroup styles remain unchanged.

## Technical content — 1

| Component | API | Evidence / constraint |
|---|---|---|
|`CodeSnippet` |`label/value`; optional async `onCopy(value)` and complete `messages: CodeSnippetMessages` |Measured MCP code/copy context;Geist Mono40012/20px;42px region,r12;caller owns localization including accessible label,pending,success,error recovery. The complete BEDS fallback is PT-BR; pass `messages` for the host locale rather than relying on locale detection. Stable live region and inset focus ring |

Copy begins only on a user click. Caller may inject an asynchronous copy callback; otherwise the component calls the browser clipboard API. Copying disables repeat activation; copied state announces success; failure offers retry or manual selection. Horizontally scrollable code remains selectable/focusable. These local recovery states are A, not evidence that source clipboard failures were observed. No pasted value is submitted to a network service.

## Onboarding — 1

Optional app recipe, not exported from `beds`.

Standalone form composition:`Onboarding` takes title/children/submitLabel/onSubmit;
optional description,brandMark,preview,secondaryAction,busy,disabled,feedback,footer.
Native main/form;not a nested dialog or a step engine. [Onboarding contract](ONBOARDING.md).

## Feature presentation — 1

| Component | API | Constraints |
|---|---|---|
|`FeatureCard` |`image:{src,alt,fallbackLabel?}`,`title`,`description`,`primaryAction:{label,onClick,disabled?,busy?}`;optional `secondaryAction` with same action contract |Image-led introduction;360px maximum,r24,p8;3:2 image,r16;transparent body;one primary and optional ghost secondary;fixed H2 and body type |

Use for onboarding entry,feature discovery or a contextual next step. Not a carousel,modal,tour or onboarding state machine. Native named article;H2 title and associated description;native buttons remain `type="button"`. Caller owns navigation,dismissal,progress,requests and error recovery. No custom visual props,arbitrary children or automatic action.

Provide an owned/licensed image,prefer3:2 crop with no essential embedded instructions;`object-fit:cover` is fixed. `alt` is required;empty only for decorative imagery. Loading preserves space without blocking actions. Failed/empty source keeps the media frame and accessible fallback;new `src` resets loading,including cached images. `busy` disables only the corresponding action;caller supplies its current label. Long copy grows naturally;actions wrap,40px minimum desktop/44px mobile. Complete geometry: [Foundations](FOUNDATIONS.md).

## Measured disclosure — 3

| Component | API | Constraints |
|---|---|---|
|`DisclosureText` |`children:string`; optional `lines=3` (`2/3/6`); required `moreLabel/lessLabel` |Measured line clamp with a ghost compact toggle that exists only when the clamped layout really overflows, re-measured after fonts settle and on resize; full text stays in the DOM; collapse keeps the toggle available |
|`LabelField` |`labels:readonly string[]`; optional `initialRows=3`; required `moreLabel(hidden)/lessLabel` |Passive wrap of inert labels disclosed by measured wrap rows; labels beyond the row budget collapse behind a real-count toggle; labels are never buttons; re-measured after fonts/resize/list change |
|`DisclosedRecords` |`records`, `visibleCount`, `moreLabel(hidden)/lessLabel`, `render(visible)` |Count-based record disclosure: older records leave the document while collapsed (no hidden tab stops), real remaining count in the toggle; caller renders each slice |

These primitives own measurement and disclosure semantics only; they never fetch or style consumer content. The beUI `bouncy-accordion` height/opacity/layout intent is adapted with reduced-motion fallback. `DisclosureText` keeps the full string mounted; `LabelField` keeps its hidden remainder mounted inert/aria-hidden; `DisclosedRecords` removes collapsed records from the document by design. Both toggles expose `aria-expanded`/`aria-controls` through the shared `Button`.

Catalog:Library → **Card de apresentação** (`?view=feature-card`). [Controlled example](../../../apps/web/labs/espaco-library/FeatureCardExamples.tsx);local synthetic content,no real onboarding request.
## Application tracking — optional app recipe

`ApplicationCard`: [Application card recipe](APPLICATION-CARD.md), outside the
package. Personal document folio, annotation, controlled status and FIT/ATS
distinction remain app-specific. Catalog `?view=application-card`.

Public generic controls remain in `collection-controls.tsx`: `ResultsStatus`
accepts caller-owned text in a stable polite status region; `CollectionToolbar`
accepts `search` and `filters` slots with wrapping containment. Neither carries
vacancy, resume, score or transition policy.

## InputOTP contract

User-supplied OTP adaptation; `input-otp` native-input foundation. Exports `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`. Required label/value/onChange; maxLength 4/6/8 (default6). Optional status idle/processing/error/success, message, disabled, required, id/name, onComplete. No caller styling props. Caller owns verification; completion never implies processing or success. Processing/success read-only, error editable; message provides non-color status and recovery. Native one-time-code autocomplete; numeric keyboard; paste spaces/hyphens normalized. Optional children compose groups/slots/separator; indices must cover maxLength exactly. Digit/caret/error motion uses `motion/react` and `useReducedMotion`; success uses the BEDS `Check` icon inline in the existing message with spring scale/opacity, preserving slot geometry and omitting upstream path drawing/delay. Catalog `?view=otp`; implementation/evidence matrix is [InputOTP](INPUT-OTP.md).
