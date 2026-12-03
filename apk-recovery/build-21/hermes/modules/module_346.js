// Module ID: 346
// Function ID: 5037
// Dependencies: [8, 9, 14, 104, 19, 108, 109, 323, 334, 339, 338]

// Module 346
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod338 from "module_338" /* 338 */;
import _mod339 from "module_339" /* 339 */;
import validateInterpolation from "validateInterpolation" /* 334 */;

function flatAnimatedNodes(arg0) {
  let tmp2;
  const items = [];
  let num = 0;
  if (0 < arg0.length) {
    do {
      let tmp3 = arg0[num];
      let tmp6 = tmp2;
      let tmp7 = tmp2;
      let keys = Object.keys();
      if (keys !== undefined) {
        tmp7 = tmp6;
        let tmp9 = keys[tmp];
        while (tmp9 !== undefined) {
          let tmp12 = tmp3[tmp9];
          tmp6 = tmp12;
          if (!(tmp12 instanceof module_339.default)) {
            continue;
          } else {
            let arr = items.push(tmp12);
            tmp6 = tmp12;
            continue;
          }
          continue;
        }
      }
      num = num + 1;
      tmp2 = tmp7;
    } while (num < arg0.length);
  }
  return items;
}
function mapTransforms(arr, arg1) {
  let closure_0 = arg1;
  return arr.map((item) => {
    let tmp;
    let tmp3;
    const obj = {};
    const keys = Object.keys();
    if (keys !== undefined) {
      while (keys[tmp] !== undefined) {
        let arr = item[tmp6];
        if (arr instanceof module_339.default) {
          obj[tmp6] = closure_0(arr);
          continue;
        } else {
          let _Array = Array;
          if (Array.isArray(arr)) {
            obj[tmp6] = arr.map((item) => {
              let tmp = item;
              if (item instanceof module_339.default) {
                tmp = closure_1_0(item);
              }
              return tmp;
            });
            continue;
          } else {
            if (typeof arr === "object") {
              let obj2 = {};
              let tmp8 = tmp3;
              let tmp9 = tmp3;
              let keys1 = Object.keys();
              if (keys1 !== undefined) {
                tmp9 = tmp8;
                let tmp11 = keys1[tmp2];
                while (tmp11 !== undefined) {
                  let tmp19 = arr[tmp11];
                  let tmp13 = tmp19;
                  if (tmp19 instanceof module_339.default) {
                    tmp13 = closure_0(tmp19);
                  }
                  obj2[tmp11] = tmp13;
                  tmp8 = tmp19;
                  continue;
                }
              }
              obj[tmp6] = obj2;
              tmp3 = tmp9;
              continue;
            } else {
              obj[tmp6] = arr;
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
    }
    return obj;
  });
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_339 = _interopDefault(_mod339);
const module_338 = _interopDefault(_mod338);
const field = _classPrivateFieldKey.default("nodes");
let closure_9 = ((module_338) => {
  class AnimatedTransform {
    constructor(tmpResult, _transforms, arg2) {
      AnimatedTransform.default(this, AnimatedTransform);
      const items = [arg2];
      const defaultResult1 = _callSuper.default(this, AnimatedTransform, items);
      Object.defineProperty(defaultResult1, closure_1_8, { writable: true, value: undefined });
      _classPrivateFieldBase.default(defaultResult1, closure_1_8)[closure_1_8] = tmpResult;
      defaultResult1._transforms = _transforms;
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedTransform, module_338);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __makeNativeResult = obj.__makeNative(arg0);
      }
      const items = [arg0];
      _superPropGet.default(AnimatedTransform, "__makeNative", self, 3)(items);
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "__getValue",
    value: function __getValue() {
      return mapTransforms(this._transforms, (__getValue) => __getValue.__getValue());
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getValueWithStaticTransforms",
    value: function __getValueWithStaticTransforms(arg0) {
      let closure_0 = [];
      mapTransforms(this._transforms, (__getValue) => {
        closure_0.push(__getValue.__getValue());
      });
      return mapTransforms(arg0, () => closure_0.shift());
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__getAnimatedValue",
    value: function __getAnimatedValue() {
      return mapTransforms(this._transforms, (__getAnimatedValue) => __getAnimatedValue.__getAnimatedValue());
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__attach",
    value: function __attach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __addChildResult = obj.__addChild(self);
      }
      _superPropGet.default(AnimatedTransform, "__attach", self, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__detach",
    value: function __detach() {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __removeChildResult = obj.__removeChild(self);
      }
      _superPropGet.default(AnimatedTransform, "__detach", self, 3)([]);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let tmp2;
      let tmp3;
      const self = this;
      const items = [];
      const _transforms = this._transforms;
      let num = 0;
      if (0 < _transforms.length) {
        do {
          let tmp4 = _transforms[num];
          let tmp7 = tmp2;
          let tmp8 = tmp3;
          let tmp9 = tmp2;
          let tmp10 = tmp3;
          let keys = Object.keys();
          if (keys !== undefined) {
            tmp9 = tmp7;
            tmp10 = tmp8;
            let tmp12 = keys[tmp];
            while (tmp12 !== undefined) {
              let obj2 = tmp4[tmp12];
              let push = items.push;
              let obj3 = {};
              if (obj2 instanceof module_339.default) {
                obj3.type = "animated";
                obj3.property = tmp12;
                obj3.nodeTag = obj2.__getNativeTag();
                let arr = push(obj3);
                tmp7 = tmp12;
                tmp8 = obj2;
                continue;
              } else {
                obj3.type = "static";
                obj3.property = tmp12;
                let _default = closure_1_6.default;
                obj3.value = _default.transformDataType(obj2);
                let arr2 = push(obj3);
                tmp7 = tmp12;
                tmp8 = obj2;
                continue;
              }
              continue;
            }
          }
          num = num + 1;
          tmp2 = tmp9;
          tmp3 = tmp10;
        } while (num < _transforms.length);
      }
      const obj = { type: "transform", transforms: items, debugID: self.__getDebugID() };
      return obj;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "from",
    value: function from(_transforms) {
      let items = _transforms;
      const tmp = flatAnimatedNodes;
      if (!Array.isArray(_transforms)) {
        items = [];
      }
      const tmpResult = tmp(items);
      if (tmpResult.length === 0) {
        return null;
      } else {
        const prototype = AnimatedTransform.prototype;
        const self = this;
        const self2 = this;
        const tmp5 = new AnimatedTransform(tmpResult, _transforms);
        return tmp5;
      }
    }
  };
  const items1 = [entry7];
  return _createClass.default(AnimatedTransform, items, items1);
})(module_338.default);

export default closure_9;
