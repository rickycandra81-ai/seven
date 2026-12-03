// Module ID: 195
// Function ID: 2845
// Name: polyfillObjectProperty
// Dependencies: [60]
// Exports: polyfillGlobal

// Module 195 (polyfillObjectProperty)
import _mod60 from "module_60" /* 60 */;

function polyfillObjectProperty(global, clearImmediate, get) {
  let enumerable;
  let writable;
  const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(global, clearImmediate);
  const tmp2 = ownPropertyDescriptor || {};
  const configurable = tmp2.configurable;
  let flag = false;
  ({ enumerable, writable } = tmp2);
  if (configurable !== undefined) {
    flag = configurable;
  }
  if (ownPropertyDescriptor) {
    if (!flag) {
      const _console = console;
      console.error(`Failed to set polyfill. ${clearImmediate} is not configurable.`);
    }
  }
  const obj = { get, enumerable: enumerable !== false, writable: writable !== false };
  closure_1(global, clearImmediate, obj);
}
let closure_1 = _mod60.default;

export { polyfillObjectProperty };
export function polyfillGlobal(clearImmediate, get) {
  polyfillObjectProperty(global, clearImmediate, get);
}
