/**
 * <example-box> — a minimal BLOCK element. Replace it with your own.
 *
 * It demonstrates the "chrome from children" pattern (the same one delta's own
 * DeltaSection / DeltaEnvironment use): the compiler ships your tag + attributes
 * unchanged, and this element builds the visible header in the reader's browser.
 *
 *   <example-box>
 *     <title>Optional heading</title>
 *     Body content.
 *   </example-box>
 */

class DeltaExampleBox extends HTMLElement {
  connectedCallback() {
    // The runtime sits at the end of <body>, so children are already parsed.
    // The guard just makes a second upgrade a no-op.
    if (this.dataset.deltaReady) return;
    this.dataset.deltaReady = "true";

    // Every authored tag is renamed `delta-*` in the output, so the <title>
    // child is <delta-title> here (not <title>).
    const titleEl = this.querySelector(":scope > delta-title");

    // A package cannot add entries to the compiler's i18n table, so pass your
    // OWN default as the fallback to t(). It localizes only if a host document
    // happens to define the key; otherwise your default shows.
    const label = titleEl?.textContent?.trim() || window.Delta.t("example.box", "Example");

    const header = document.createElement("header");
    header.className = "example-box-header";
    header.textContent = label;

    titleEl?.remove();
    this.prepend(header);
  }
}

/** Register `<delta-example-box>`. Guarded so double-inlining is safe. */
export function defineExampleBox(): void {
  if (!customElements.get("delta-example-box")) {
    customElements.define("delta-example-box", DeltaExampleBox);
  }
}
