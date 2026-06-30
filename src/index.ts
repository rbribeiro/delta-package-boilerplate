/**
 * Package entry point.
 *
 * esbuild bundles this (and everything it imports) into ONE classic IIFE script
 * at `dist/pack.js`. delta-lang inlines that script into the compiled HTML
 * *after* its own runtime, so `window.Delta` is guaranteed to exist by the time
 * the code below runs. The package is runtime-only: it never executes in the
 * compiler — it only registers custom elements that render in the reader's
 * browser.
 *
 * Add an element by writing `src/<name>.ts` with a `define<Name>()`, calling it
 * here, and listing its tag in package.json `delta.tags`.
 */
import { defineExampleBox } from "./example-box";
import { defineExampleMark } from "./example-mark";

defineExampleBox();
defineExampleMark();
