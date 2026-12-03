// Module ID: 656
// Function ID: 7922
// Dependencies: [261]

// Module 656
import _mod261 from "module_261" /* 261 */;

let _window2;
const module_261 = _interopNamespace(_mod261);
if (typeof self !== "undefined") {
  _window2 = self;
} else {
  const _window = window;
  if (typeof window !== "undefined") {
    _window2 = window;
  } else if (typeof global !== "undefined") {
    _window2 = global;
  }
}
if (_window2) {
  if (typeof _window2.AbortController === "undefined") {
    _window2.AbortController = module_261.AbortController;
  }
  if (typeof _window2.AbortSignal === "undefined") {
    _window2.AbortSignal = module_261.AbortSignal;
  }
}
