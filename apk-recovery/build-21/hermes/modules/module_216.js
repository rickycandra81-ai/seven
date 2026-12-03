// Module ID: 216
// Function ID: 3038
// Dependencies: [195, 217, 218, 219, 220, 223]

// Module 216
import polyfillObjectProperty from "polyfillObjectProperty" /* 195 */;
import NativeMicrotasksCxx from "NativeMicrotasksCxx" /* 217 */;
import _mod218 from "module_218" /* 218 */;
import NativeIdleCallbacksCxx from "NativeIdleCallbacksCxx" /* 219 */;
import _mod220 from "module_220" /* 220 */;

const require = globalThis.__r;

const polyfillGlobal = polyfillObjectProperty.polyfillGlobal;
if (global.RN$Bridgeless === true) {
  global.RN$enableMicrotasksInReact = true;
  polyfillGlobal("queueMicrotask", () => NativeMicrotasksCxx.default.queueMicrotask);
  polyfillGlobal("setImmediate", () => _mod218.setImmediate);
  polyfillGlobal("clearImmediate", () => _mod218.clearImmediate);
  polyfillGlobal("requestIdleCallback", () => NativeIdleCallbacksCxx.default.requestIdleCallback);
  polyfillGlobal("cancelIdleCallback", () => NativeIdleCallbacksCxx.default.cancelIdleCallback);
} else {
  function defineLazyTimer(cancelAnimationFrame) {
    const _cancelAnimationFrame = cancelAnimationFrame;
    polyfillGlobal(cancelAnimationFrame, () => _cancelAnimationFrame(dependencyMap[4]).default[_cancelAnimationFrame]);
  }
  defineLazyTimer("setTimeout");
  defineLazyTimer("clearTimeout");
  defineLazyTimer("setInterval");
  defineLazyTimer("clearInterval");
  defineLazyTimer("requestAnimationFrame");
  defineLazyTimer("cancelAnimationFrame");
  defineLazyTimer("requestIdleCallback");
  defineLazyTimer("cancelIdleCallback");
  polyfillGlobal("queueMicrotask", () => require("module_223").default);
  polyfillGlobal("setImmediate", () => _mod220.default.queueReactNativeMicrotask);
  polyfillGlobal("clearImmediate", () => _mod220.default.clearReactNativeMicrotask);
}
