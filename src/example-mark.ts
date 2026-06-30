/**
 * <example-mark> — a minimal INLINE element with a pop-over. Replace it with your own.
 *
 * It demonstrates the public `window.Delta.popover` controller (the same anchored
 * bubble delta's own <hint> / <ref> previews use): an offline-safe, correctly
 * positioned hovercard for free.
 *
 *   ... an <example-mark note="Shown on click.">inline marker</example-mark> ...
 *
 * The inner text is the trigger; `note` is shown on click / Enter.
 */

class DeltaExampleMark extends HTMLElement {
  private controller?: DeltaPopoverController;

  connectedCallback() {
    if (this.dataset.deltaReady) return;
    this.dataset.deltaReady = "true";

    this.classList.add("example-mark");
    this.setAttribute("role", "button");
    this.tabIndex = 0;

    const panel = document.createElement("div");
    panel.className = "example-mark-pop";
    panel.textContent = this.getAttribute("note") ?? "";

    // The controller adds `.delta-pop`, moves the panel to <body>, positions it,
    // and wires the trigger's click. We keep the handle to also open on keyboard
    // and to clean up if the element leaves the DOM.
    this.controller = window.Delta.popover(this, panel, { gap: 8 });

    this.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.controller?.toggle();
      }
    });
  }

  disconnectedCallback() {
    this.controller?.destroy();
  }
}

/** Register `<delta-example-mark>`. Guarded so double-inlining is safe. */
export function defineExampleMark(): void {
  if (!customElements.get("delta-example-mark")) {
    customElements.define("delta-example-mark", DeltaExampleMark);
  }
}
