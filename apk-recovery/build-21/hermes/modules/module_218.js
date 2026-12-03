// Module ID: 218
// Function ID: 3054
// Dependencies: []
// Exports: clearImmediate, setImmediate

// Module 218
let _global;

let c1 = 1;
let set = new Set();

export function setImmediate(flushQueue) {
  let num2;
  _global = flushQueue;
  const length = arguments.length;
  const _Array = Array;
  let num = 0;
  if (length > 1) {
    num = length - 1;
  }
  let _Array1 = new _Array(num);
  for (let num2 = 1; num2 < length; num2 = num2 + 1) {
    _Array1[num2 - 1] = arguments[num2];
  }
  if (arguments.length < 1) {
    const _TypeError2 = TypeError;
    const prototype2 = TypeError.prototype;
    const self3 = this;
    const self4 = this;
    const typeError = new TypeError("setImmediate must be called with at least one argument (a function to call)");
    throw typeError;
  } else if (typeof flushQueue !== "function") {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError1 = new TypeError("The first argument to setImmediate must be a function.");
    throw typeError1;
  } else {
    _Array1 = tmp3 + 1;
    set = tmp3;
    if (set.has(+_Array1)) {
      set.delete(tmp3);
    }
    _global.queueMicrotask(() => {
      if (set.has(set)) {
        set.delete(set);
      } else {
        flushQueue.apply(undefined, _Array1);
      }
    });
    return +_Array1;
  }
}
export function clearImmediate(_updateImmediate) {
  set.add(_updateImmediate);
}
