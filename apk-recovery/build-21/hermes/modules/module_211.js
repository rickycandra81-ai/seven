// Module ID: 211
// Function ID: 2982
// Dependencies: [195, 212]

// Module 211
import polyfillObjectProperty from "polyfillObjectProperty" /* 195 */;

const require = globalThis.__r;

let hasPromiseResult;
const polyfillGlobal = polyfillObjectProperty.polyfillGlobal;
if (global != null) {
  const _HermesInternal = global.HermesInternal;
  if (_HermesInternal != null) {
    if (_HermesInternal.hasPromise != null) {
      hasPromiseResult = hasPromise();
    }
  }
}
if (!hasPromiseResult) {
  polyfillGlobal("Promise", () => require("module_212").default);
}
