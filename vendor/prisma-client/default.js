// Dopame OS port: the generated client's `default.js` is the package entry
// (`"main": "default.js"`, and `"."` in `exports`). Upstream's copy re-exported
// `require('.')`, which resolves back to this file, so the module exported an
// empty object and every named import (`PrismaClient`, the enums, ...) came out
// `undefined`. Re-exporting the generated `index.js` by its path fixes both
// CommonJS `require` and ESM named imports (bundlers and Node's
// cjs-module-lexer understand this re-export form).
module.exports = {
  ...require('./index.js'),
}
