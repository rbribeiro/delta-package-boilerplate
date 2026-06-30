/**
 * Ambient types for the `window.Delta` runtime contract that delta-lang exposes
 * to packages. This is the *stable, versioned* surface a package may build on —
 * do not reach into anything that isn't declared here, because runtime internals
 * can change between releases.
 *
 * Mirrors delta-lang's runtime (`runtime/utils.ts` for `popover`,
 * `runtime/i18n.ts` for `t`, `runtime/deck.ts` for `deck`). See PACKAGES.md,
 * "The window.Delta contract".
 *
 * This file has no imports/exports on purpose: that makes it an *ambient* script,
 * so `window.Delta` is typed globally across the package without importing it.
 */

interface DeltaPopoverOptions {
  /** Called after the panel opens, as `(panel, trigger)`. */
  onOpen?: (panel: HTMLElement, trigger: HTMLElement) => void;
  /** Called after the panel closes, as `(panel, trigger)`. */
  onClose?: (panel: HTMLElement, trigger: HTMLElement) => void;
  /** Gap in px between the trigger and the panel (default `10`). */
  gap?: number;
  /** Auto-wire a click on the trigger to toggle the panel (default `true`). */
  triggerClick?: boolean;
}

interface DeltaPopoverController {
  open(): void;
  close(): void;
  toggle(): void;
  /** Recompute the panel position (call after its size changes). */
  reposition(): void;
  readonly isOpen: boolean;
  /** Close, unwire the trigger, and remove the panel from the DOM. */
  destroy(): void;
}

/**
 * The shared anchored pop-over controller. It adds the `.delta-pop` class to
 * `panel`, moves it to `<body>`, positions it under (or above, if there's no
 * room) `trigger`, and — unless `options.triggerClick` is `false` — wires the
 * trigger's click to toggle it. Returns a controller you can drive yourself.
 */
type DeltaPopover = (
  trigger: HTMLElement,
  panel: HTMLElement,
  options?: DeltaPopoverOptions,
) => DeltaPopoverController;

/** The presentation deck handle (only present in `type="presentation"` docs). */
interface DeltaDeck {
  readonly index: number;
  readonly total: number;
  go(index: number): void;
  next(): void;
  prev(): void;
  goToId(id: string): void;
  /** Register a listener; it is also invoked immediately as `(index, total)`. */
  onChange(listener: (index: number, total: number) => void): void;
}

interface DeltaGlobal {
  /** Shared pop-over controller (hovercards, ref previews). */
  popover: DeltaPopover;
  /** Localized string for `key`, falling back to `fallback`, then to `key`. */
  t(key: string, fallback?: string): string;
  /** The deck handle, or `null` outside a presentation document. */
  deck: DeltaDeck | null;
}

interface Window {
  Delta: DeltaGlobal;
}
