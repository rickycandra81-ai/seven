// Module ID: 261
// Function ID: 3651
// Dependencies: [8, 9, 14, 19, 262]

// Module 261
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import get_type from "get type" /* 262 */;

function createAbortSignal() {
  const obj = Object.create(closure_5.prototype);
  const _EventTarget = get_type.EventTarget;
  _EventTarget.call(obj);
  const result = weakMap.set(obj, false);
  return obj;
}
function abortSignal(dispatchEvent) {
  if (weakMap.get(dispatchEvent) === false) {
    const result = weakMap.set(dispatchEvent, true);
    const obj = { type: "abort" };
    dispatchEvent.dispatchEvent(obj);
  }
}
function getSignal(arg0) {
  const value = weakMap1.get(arg0);
  if (value == null) {
    const _TypeError = TypeError;
    let str = "null";
    if (arg0 !== null) {
      str = typeof arg0;
    }
    const _HermesInternal = HermesInternal;
    const prototype = _TypeError.prototype;
    const self = this;
    const self2 = this;
    const _TypeError1 = new _TypeError("Expected 'this' to be an 'AbortController' object, but got " + str);
    throw _TypeError1;
  } else {
    return value;
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp5 = ((EventTarget) => {
  class AbortSignal {
    constructor() {
      AbortSignal.default(this, AbortSignal);
      _callSuper.default(this, AbortSignal);
      const typeError = new TypeError("AbortSignal cannot be constructed directly");
      throw typeError;
    }
  }
  _inherits.default(AbortSignal, EventTarget);
  const items = [];
  const obj = {
    key: "aborted",
    get() {
      const self = this;
      const value = weakMap.get(this);
      if (typeof value !== "boolean") {
        const _TypeError = TypeError;
        let str = "null";
        if (self !== null) {
          str = typeof self;
        }
        const _HermesInternal = HermesInternal;
        const prototype = _TypeError.prototype;
        const self2 = this;
        const self3 = this;
        const _TypeError1 = new _TypeError("Expected 'this' to be an 'AbortSignal' object, but got " + str);
        throw _TypeError1;
      } else {
        return value;
      }
    }
  };
  items[0] = obj;
  return _createClass.default(AbortSignal, items);
})(get_type.EventTarget);
let closure_5 = tmp5;
get_type.defineEventAttribute(tmp5.prototype, "abort");
const weakMap = new WeakMap();
Object.defineProperties(tmp5.prototype, { aborted: { enumerable: true } });
if (typeof Symbol === "function") {
  const _Symbol = Symbol;
  let str = "symbol";
  if (typeof Symbol.toStringTag === "symbol") {
    const _Object = Object;
    const _Symbol2 = Symbol;
    Object.defineProperty(tmp5.prototype, Symbol.toStringTag, { configurable: true, value: "AbortSignal" });
  }
}
const tmp10 = (() => {
  class AbortController {
    constructor() {
      AbortController.default(this, AbortController);
      const result = weakMap1.set(this, createAbortSignal());
    }
  }
  const items = [, ];
  const obj = {
    key: "signal",
    get() {
      return getSignal(this);
    }
  };
  items[0] = obj;
  const entry = {
    key: "abort",
    value: function abort() {
      abortSignal(getSignal(this));
    }
  };
  items[1] = entry;
  return _createClass.default(AbortController, items);
})();
let closure_7 = tmp10;
const weakMap1 = new WeakMap();
Object.defineProperties(tmp10.prototype, { signal: { enumerable: true }, abort: { enumerable: true } });
if (typeof Symbol === "function") {
  const _Symbol3 = Symbol;
  if (typeof Symbol.toStringTag === "symbol") {
    const _Object2 = Object;
    const _Symbol4 = Symbol;
    Object.defineProperty(tmp10.prototype, Symbol.toStringTag, { configurable: true, value: "AbortController" });
  }
}
let closure_9 = tmp10;
const AbortController_export = closure_7;
const AbortSignal_export = closure_5;

export default closure_9;
export { AbortController_export as AbortController };
export { AbortSignal_export as AbortSignal };
