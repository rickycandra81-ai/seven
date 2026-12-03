// Module ID: 345
// Function ID: 5018
// Dependencies: [38, 8, 9, 14, 104, 19, 108, 109, 334, 83, 89, 339, 344, 346, 338]

// Module 345
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod83 from "module_83" /* 83 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import _mod338 from "module_338" /* 338 */;
import _mod339 from "module_339" /* 339 */;
import _mod344 from "module_344" /* 344 */;
import _mod346 from "module_346" /* 346 */;
import validateInterpolation from "validateInterpolation" /* 334 */;
import get_Version from "get Version" /* 89 */;

function createAnimatedStyle(arg0, nullthrows, arg2) {
  let tmp;
  const items = [];
  const items1 = [];
  const obj = {};
  const keys = Object.keys(arg0);
  let num = 0;
  if (0 < keys.length) {
    while (true) {
      let fromResult1;
      let tmp2 = keys[num];
      let tmp3 = arg0[tmp2];
      let tmp5 = tmp;
      if (nullthrows != null) {
        if (!fn(nullthrows, tmp2)) {
          obj[tmp2] = tmp3;
        }
        num = num + 1;
        tmp = tmp5;
        if (num >= length) {
          break;
        }
      }
      if (tmp3 != null) {
        if (tmp2 === "transform") {
          let fromResult;
          if (module_83.shouldUseAnimatedObjectForTransform()) {
            let _default3 = module_344.default;
            fromResult = _default3.from(tmp3);
          } else {
            let _default2 = module_346.default;
            fromResult = _default2.from(tmp3);
          }
          fromResult1 = fromResult;
          if (fromResult1 == null) {
            obj[tmp2] = tmp3;
            tmp5 = fromResult1;
          } else {
            let arr = items.push(tmp2);
            let arr2 = items1.push(fromResult1);
            obj[tmp2] = fromResult1;
            tmp5 = fromResult1;
          }
        }
      }
      fromResult1 = tmp3;
      if (!(tmp3 instanceof module_339.default)) {
        let _default = module_344.default;
        fromResult1 = _default.from(tmp3);
      }
    }
  }
  const items2 = [items, items1, obj];
  return items2;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const module_83 = _interopNamespace(_mod83);
const module_339 = _interopDefault(_mod339);
const module_344 = _interopDefault(_mod344);
const module_346 = _interopDefault(_mod346);
const module_338 = _interopDefault(_mod338);
const field = _classPrivateFieldKey.default("originalStyleForWeb");
const field2 = _classPrivateFieldKey.default("nodeKeys");
const field3 = _classPrivateFieldKey.default("nodes");
const field4 = _classPrivateFieldKey.default("style");
let closure_15 = ((module_338) => {
  class AnimatedStyle {
    constructor(arg0, arr, arg2, arg3, arg4) {
      _classCallCheck.default(this, AnimatedStyle);
      const items = [arg4];
      const defaultResult1 = _callSuper.default(this, AnimatedStyle, items);
      Object.defineProperty(defaultResult1, closure_1_11, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_12, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_13, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_14, { writable: true, value: undefined });
      _classPrivateFieldBase.default(defaultResult1, closure_1_12)[closure_1_12] = arg0;
      _classPrivateFieldBase.default(defaultResult1, closure_1_13)[closure_1_13] = arr;
      _classPrivateFieldBase.default(defaultResult1, closure_1_14)[closure_1_14] = arg2;
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(AnimatedStyle, module_338);
  const entry = {
    key: "__getValue",
    value: function __getValue() {
      let num;
      const self = this;
      const obj = {};
      const keys = Object.keys(_classPrivateFieldBase.default(this, closure_1_14)[closure_1_14]);
      const length = keys.length;
      for (let num = 0; num < length; num = num + 1) {
        let tmp = keys[num];
        let obj2 = _classPrivateFieldBase.default(self, closure_1_14)[closure_1_14][tmp];
        if (obj2 instanceof module_339.default) {
          obj[tmp] = obj2.__getValue();
        } else {
          obj[tmp] = obj2;
        }
      }
      return self.__getValueForStyle(obj);
    }
  };
  let items = [entry, , , , , , , ];
  const entry1 = {
    key: "__getValueForStyle",
    value: function __getValueForStyle(arg0) {
      return arg0;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__replaceAnimatedNodeWithValues",
    value: function __replaceAnimatedNodeWithValues(arg0) {
      const keys = Object.keys(arg0);
      let num = 0;
      if (0 < keys.length) {
        while (true) {
          let tmp = keys[num];
          let obj = _classPrivateFieldBase.default(this, closure_1_14)[closure_1_14][tmp];
          if (tmp === "transform") {
            if (obj instanceof module_346.default) {
              let _Array = Array;
              arg0[tmp] = obj.__getValueWithStaticTransforms(Array.isArray(arg0[tmp]) ? arg0[tmp] : []);
              num = num + 1;
              if (num >= length) {
                break;
              }
            }
          }
          if (obj instanceof module_344.default) {
            arg0[tmp] = obj.__getValueWithStaticObject(arg0[tmp]);
          } else if (obj instanceof module_339.default) {
            arg0[tmp] = obj.__getValue();
          }
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__getAnimatedValue",
    value: function __getAnimatedValue() {
      let num;
      const obj = {};
      const tmp = _classPrivateFieldBase.default(this, closure_1_12)[closure_1_12];
      const arr = _classPrivateFieldBase.default(this, closure_1_13)[closure_1_13];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj2 = arr[num];
        obj[tmp[num]] = obj2.__getAnimatedValue();
      }
      return obj;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__attach",
    value: function __attach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_13)[closure_1_13];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __addChildResult = obj.__addChild(self);
      }
      _superPropGet.default(AnimatedStyle, "__attach", self, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__detach",
    value: function __detach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_13)[closure_1_13];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __removeChildResult = obj.__removeChild(self);
      }
      _superPropGet.default(AnimatedStyle, "__detach", self, 3)([]);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_13)[closure_1_13];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __makeNativeResult = obj.__makeNative(arg0);
      }
      const items = [arg0];
      _superPropGet.default(AnimatedStyle, "__makeNative", self, 3)(items);
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let num;
      const self = this;
      const obj = {};
      const __getPlatformConfigResult = this.__getPlatformConfig();
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_12)[closure_1_12];
      const arr = _classPrivateFieldBase.default(this, closure_1_13)[closure_1_13];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj2 = arr[num];
        let tmp3 = tmp2[num];
        let __makeNativeResult = obj2.__makeNative(__getPlatformConfigResult);
        obj[tmp3] = obj2.__getNativeTag();
      }
      const obj3 = { type: "style", style: obj, debugID: self.__getDebugID() };
      return obj3;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "from",
    value: function from(arg0, arg1, arg2) {
      if (arg0 == null) {
        return null;
      } else {
        const defaultResult = AnimatedStyle.default(createAnimatedStyle(arg0, arg1, true), 3);
        const first = defaultResult[0];
        if (defaultResult[1].length === 0) {
          return null;
        } else {
          const prototype = AnimatedStyle.prototype;
          const self = this;
          const self2 = this;
          const tmp12 = new AnimatedStyle(first, defaultResult[1], defaultResult[2], arg2);
          return tmp12;
        }
      }
    }
  };
  const items1 = [entry8];
  return _createClass.default(AnimatedStyle, items, items1);
})(module_338.default);
let fn = Object.hasOwn;
if (fn == null) {
  fn = (arr, baseState) => hasOwnProperty.call(arr, baseState);
}

export default closure_15;
