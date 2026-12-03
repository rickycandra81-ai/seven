// Module ID: 6
// Function ID: 637
// Name: installGlobal
// Dependencies: []
// Exports: installGlobal

// Module 6 (installGlobal)
function defineLazyObjectProperty(exports, __esModule, get) {
  let closure_0 = exports;
  closure_1 = __esModule;
  function setValue(value) {
    let closure_5 = value;
    c6 = true;
    const obj = { value, configurable: true, enumerable, writable };
    Object.defineProperty(closure_0, closure_1, obj);
  }
  get = get.get;
  let tmp = get.enumerable !== false;
  const enumerable = tmp;
  const writable = get.writable !== false;
  let c6 = false;
  let obj = {
    get: function getValue() {
      const tmp = c6;
      if (!tmp) {
        c6 = true;
        setValue(get());
      }
      return closure_5;
    },
    set: setValue,
    configurable: true,
    enumerable: tmp
  };
  Object.defineProperty(exports, __esModule, obj);
}
let closure_1 = Symbol.for("expo.builtin");

export function installGlobal(TextDecoder, arg1) {
  let _globalThis;
  let enumerable;
  let writable;
  let closure_0 = arg1;
  if (typeof closure_0 !== "undefined") {
    _globalThis = closure_0;
  } else {
    let tmp = globalThis;
    _globalThis = globalThis;
  }
  const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(_globalThis, TextDecoder);
  const tmp3 = ownPropertyDescriptor || {};
  const configurable = tmp3.configurable;
  let flag = false;
  ({ enumerable, writable } = tmp3);
  if (configurable !== undefined) {
    flag = configurable;
  }
  if (ownPropertyDescriptor) {
    if (!flag) {
      const _console = console;
      console.error(`Failed to set polyfill. ${TextDecoder} is not configurable.`);
    }
  }
  const obj = {
    get() {
      const tmp = closure_0();
      Object.defineProperty(tmp, closure_1_1, { value: true, enumerable: false, configurable: false });
      return tmp;
    },
    enumerable: enumerable !== false,
    writable: writable !== false
  };
  defineLazyObjectProperty(_globalThis, TextDecoder, obj);
}
