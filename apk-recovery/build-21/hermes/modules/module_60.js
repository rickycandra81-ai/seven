// Module ID: 60
// Function ID: 1184
// Dependencies: []

// Module 60
function defineLazyObjectProperty(exports, __esModule, get) {
  let closure_0 = exports;
  let closure_1 = __esModule;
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

export default defineLazyObjectProperty;
