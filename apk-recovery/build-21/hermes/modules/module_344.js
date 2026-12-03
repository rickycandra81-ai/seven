// Module ID: 344
// Function ID: 4997
// Dependencies: [8, 9, 14, 104, 19, 108, 109, 339, 338, 114]

// Module 344
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import _mod338 from "module_338" /* 338 */;
import _mod339 from "module_339" /* 339 */;
import react from "react" /* 114 */;

function isPlainObject(arr) {
  let isPrototypeOfResult = arr !== null && typeof arr === "object";
  if (isPrototypeOfResult) {
    const _Object = Object;
    const prototypeOf = Object.getPrototypeOf(arr);
    const _Object2 = Object;
    isPrototypeOfResult = prototypeOf.isPrototypeOf(Object);
  }
  if (isPrototypeOfResult) {
    isPrototypeOfResult = !react.isValidElement(arr);
  }
  return isPrototypeOfResult;
}
function flatAnimatedNodes(arr) {
  if (arguments.length > 1) {
    let items;
    if (arguments[1] !== undefined) {
      items = arguments[1];
    }
    let num3 = 0;
    if (arguments.length > 2) {
      num3 = 0;
      if (arguments[2] !== undefined) {
        num3 = arguments[2];
      }
    }
    if (num3 >= c8) {
      return items;
    } else {
      if (arr instanceof module_339.default) {
        items.push(arr);
      } else {
        const _Array = Array;
        if (Array.isArray(arr)) {
          let num5;
          const length2 = arr.length;
          for (let num5 = 0; num5 < length2; num5 = num5 + 1) {
            let tmp7 = flatAnimatedNodes(arr[num5], items, num3 + 1);
          }
        } else if (isPlainObject(arr)) {
          let num4;
          const _Object = Object;
          const keys = Object.keys(arr);
          const length = keys.length;
          for (let num4 = 0; num4 < length; num4 = num4 + 1) {
            let tmp5 = flatAnimatedNodes(arr[keys[num4]], items, num3 + 1);
          }
        }
      }
      return items;
    }
  }
  items = [];
}
function mapAnimatedNodes(arr, fn) {
  let closure_0 = fn;
  let num = 0;
  if (arguments.length > 2) {
    num = 0;
    if (arguments[2] !== undefined) {
      num = arguments[2];
    }
  }
  if (num >= c8) {
    return arr;
  } else if (arr instanceof module_339.default) {
    return fn(arr);
  } else {
    const _Array = Array;
    if (Array.isArray(arr)) {
      return arr.map((item) => mapAnimatedNodes(item, closure_0, num + 1));
    } else if (isPlainObject(arr)) {
      let num3;
      const obj = {};
      const _Object = Object;
      const keys = Object.keys(arr);
      const length = keys.length;
      for (let num3 = 0; num3 < length; num3 = num3 + 1) {
        let tmp3 = keys[num3];
        obj[tmp3] = mapAnimatedNodes(arr[tmp3], fn, num + 1);
      }
      return obj;
    } else {
      return arr;
    }
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const module_339 = _interopDefault(_mod339);
const module_338 = _interopDefault(_mod338);
let c8 = 5;
const field = _classPrivateFieldKey.default("nodes");
let closure_10 = ((module_338) => {
  class AnimatedObject {
    constructor(arr, _value, arg2) {
      AnimatedObject.default(this, AnimatedObject);
      const items = [arg2];
      const defaultResult1 = _callSuper.default(this, AnimatedObject, items);
      Object.defineProperty(defaultResult1, closure_1_9, { writable: true, value: undefined });
      _classPrivateFieldBase.default(defaultResult1, closure_1_9)[closure_1_9] = arr;
      defaultResult1._value = _value;
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedObject, module_338);
  const entry = {
    key: "__getValue",
    value: function __getValue() {
      return mapAnimatedNodes(this._value, (__getValue) => __getValue.__getValue());
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "__getValueWithStaticObject",
    value: function __getValueWithStaticObject(arg0) {
      let closure_0 = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      let c1 = 0;
      return mapAnimatedNodes(arg0, () => {
        let closure_1 = tmp + 1;
        const obj = closure_0[+closure_1];
        return obj.__getValue();
      });
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getAnimatedValue",
    value: function __getAnimatedValue() {
      return mapAnimatedNodes(this._value, (__getAnimatedValue) => __getAnimatedValue.__getAnimatedValue());
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__attach",
    value: function __attach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __addChildResult = obj.__addChild(self);
      }
      _superPropGet.default(AnimatedObject, "__attach", self, 3)([]);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__detach",
    value: function __detach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __removeChildResult = obj.__removeChild(self);
      }
      _superPropGet.default(AnimatedObject, "__detach", self, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __makeNativeResult = obj.__makeNative(arg0);
      }
      const items = [arg0];
      _superPropGet.default(AnimatedObject, "__makeNative", self, 3)(items);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let obj = {
        type: "object",
        value: mapAnimatedNodes(this._value, (__getNativeTag) => {
          const obj = { nodeTag: __getNativeTag.__getNativeTag() };
          return obj;
        }),
        debugID: this.__getDebugID()
      };
      return obj;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "from",
    value: function from(_value) {
      const arr = flatAnimatedNodes(_value);
      if (arr.length === 0) {
        return null;
      } else {
        const prototype = AnimatedObject.prototype;
        const self = this;
        const self2 = this;
        const tmp4 = new AnimatedObject(arr, _value);
        return tmp4;
      }
    }
  };
  const items1 = [entry7];
  return _createClass.default(AnimatedObject, items, items1);
})(module_338.default);

export { isPlainObject };
export default closure_10;
