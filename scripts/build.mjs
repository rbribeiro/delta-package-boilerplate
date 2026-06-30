/**
 * Build the package: TypeScript -> one classic IIFE script + one CSS file.
 *
 *   src/index.ts   ->  dist/pack.js   (bundled, IIFE, minified)
 *   src/styles.css ->  dist/pack.css  (bundled, minified)
 *
 * The `js` MUST be a classic browser script (format: "iife"), because delta-lang
 * inlines it as a plain <script> after its runtime — it is never imported as a
 * module. These two output paths are what package.json's `delta` manifest points
 * at (`delta.js` / `delta.css`).
 */
import { build } from "esbuild";

const shared = {
  bundle: true,
  minify: true,
  sourcemap: false,
};

await build({
  ...shared,
  entryPoints: ["src/index.ts"],
  format: "iife",
  target: ["es2020"],
  outfile: "dist/pack.js",
});

await build({
  ...shared,
  entryPoints: ["src/styles.css"],
  outfile: "dist/pack.css",
});

console.log("built dist/pack.js and dist/pack.css");
