// Module ID: 343
// Function ID: 4977
// Dependencies: [38, 8, 9, 14, 104, 19, 108, 109, 323, 144, 81, 322, 339, 344, 345, 51]

// Module 343
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import invariant2 from "invariant" /* 51 */;
import _mod81 from "module_81" /* 81 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod339 from "module_339" /* 339 */;
import _mod344 from "module_344" /* 344 */;
import _mod345 from "module_345" /* 345 */;
import renderElement from "module_144" /* 144 */;
import attachNativeEventImpl from "attachNativeEventImpl" /* 322 */;

function createAnimatedProps(arg0, style) {
  let tmp;
  let tmp2;
  const items = [];
  const items1 = [];
  const obj = {};
  const keys = Object.keys(arg0);
  let num = 0;
  if (0 < keys.length) {
    while (true) {
      let tmp11;
      let tmp13;
      let fromResult;
      let tmp9;
      let tmp3 = keys[num];
      let tmp4 = arg0[tmp3];
      let tmp6 = tmp;
      if (style != null) {
        if (!fn(style, tmp3)) {
          obj[tmp3] = tmp4;
          tmp9 = tmp2;
        }
        num = num + 1;
        tmp = tmp6;
        tmp2 = tmp9;
        if (num >= length) {
          break;
        }
      }
      if (tmp3 === "style") {
        tmp11 = tmp4;
        tmp13 = tmp2;
        if (typeof tmp4 === "object") {
          tmp11 = tmp4;
          tmp13 = tmp2;
          if (tmp4 != null) {
            let defaultResult = module_81.default(tmp4);
            let _default2 = module_345.default;
            style = undefined;
            let from = _default2.from;
            if (style != null) {
              style = style.style;
            }
            fromResult = from(defaultResult, style, tmp4);
            tmp11 = defaultResult;
            tmp13 = defaultResult;
          }
        }
      } else {
        tmp11 = tmp4;
        fromResult = tmp4;
        tmp13 = tmp2;
        if (!(tmp4 instanceof module_339.default)) {
          let _default = module_344.default;
          fromResult = _default.from(tmp4);
          tmp11 = tmp4;
          tmp13 = tmp2;
        }
      }
      if (fromResult == null) {
        obj[tmp3] = tmp11;
        tmp6 = fromResult;
        tmp9 = tmp13;
      } else {
        let arr = items.push(tmp3);
        let arr2 = items1.push(fromResult);
        obj[tmp3] = fromResult;
        tmp6 = fromResult;
        tmp9 = tmp13;
      }
    }
  }
  const items2 = [items, items1, obj];
  return items2;
}
function _connectAnimatedView2(instance) {
  const self = this;
  invariant.default(this.__isNative, "Expected node to be marked as \"native\"");
  const findNodeHandleResult = renderElement.findNodeHandle(instance.instance);
  if (findNodeHandleResult == null) {
    const _Error = Error;
    const self2 = this;
    const self3 = this;
    const error = new Error("Unable to locate attached view in the native tree");
    throw error;
  } else {
    const API = get_nativeEventEmitter.default.API;
    const result = API.connectAnimatedNodeToView(self.__getNativeTag(), findNodeHandleResult);
    instance.connectedViewTag = findNodeHandleResult;
  }
}
function _disconnectAnimatedView2(connectedViewTag) {
  const self = this;
  invariant.default(this.__isNative, "Expected node to be marked as \"native\"");
  connectedViewTag = connectedViewTag.connectedViewTag;
  if (connectedViewTag != null) {
    const API = get_nativeEventEmitter.default.API;
    const result = API.disconnectAnimatedNodeFromView(self.__getNativeTag(), connectedViewTag);
    connectedViewTag.connectedViewTag = null;
  }
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_81 = _interopDefault(_mod81);
const module_339 = _interopDefault(_mod339);
const module_344 = _interopDefault(_mod344);
const module_345 = _interopDefault(_mod345);
const invariant = _interopDefault(invariant2);
const field = _classPrivateFieldKey.default("callback");
const field2 = _classPrivateFieldKey.default("nodeKeys");
const field3 = _classPrivateFieldKey.default("nodes");
const field4 = _classPrivateFieldKey.default("props");
const field5 = _classPrivateFieldKey.default("target");
const field6 = _classPrivateFieldKey.default("connectAnimatedView");
const field7 = _classPrivateFieldKey.default("disconnectAnimatedView");
let closure_22 = ((module_339) => {
  class AnimatedProps {
    constructor(arg0, arg1, arg2, arg3) {
      let tmp11;
      let tmp12;
      let tmp13;
      _classCallCheck.default(this, AnimatedProps);
      const items = [arg3];
      const defaultResult1 = _callSuper.default(this, AnimatedProps, items);
      const obj = { value: value2 };
      Object.defineProperty(defaultResult1, closure_1_21, obj);
      const obj2 = { value };
      Object.defineProperty(defaultResult1, closure_1_20, obj2);
      Object.defineProperty(defaultResult1, closure_1_15, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_16, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_17, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_18, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_19, { writable: true, value: null });
      [tmp11, tmp12, tmp13] = AnimatedProps.default(createAnimatedProps(arg0, arg2), 3);
      _classPrivateFieldBase.default(defaultResult1, closure_1_16)[closure_1_16] = tmp11;
      _classPrivateFieldBase.default(defaultResult1, closure_1_17)[closure_1_17] = tmp12;
      _classPrivateFieldBase.default(defaultResult1, closure_1_18)[closure_1_18] = tmp13;
      _classPrivateFieldBase.default(defaultResult1, closure_1_15)[closure_1_15] = arg1;
      AnimatedProps.default(createAnimatedProps(arg0, arg2), 3);
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(AnimatedProps, module_339);
  const entry = {
    key: "__getValue",
    value: function __getValue() {
      let num;
      const obj = {};
      const keys = Object.keys(_classPrivateFieldBase.default(this, closure_1_18)[closure_1_18]);
      const length = keys.length;
      for (let num = 0; num < length; num = num + 1) {
        let tmp = keys[num];
        let obj2 = _classPrivateFieldBase.default(this, closure_1_18)[closure_1_18][tmp];
        if (obj2 instanceof module_339.default) {
          obj[tmp] = obj2.__getValue();
        } else if (obj2 instanceof attachNativeEventImpl.AnimatedEvent) {
          obj[tmp] = obj2.__getHandler();
        } else {
          obj[tmp] = obj2;
        }
      }
      return obj;
    }
  };
  let items = [entry, , , , , , , , , , ];
  const entry1 = {
    key: "__getValueWithStaticProps",
    value: function __getValueWithStaticProps(style) {
      let tmp2;
      let tmp3;
      const obj = {};
      const merged = Object.assign(style);
      const keys = Object.keys(style);
      let num = 0;
      if (0 < keys.length) {
        do {
          let tmp12;
          let tmp13;
          let tmp4 = keys[num];
          let obj2 = _classPrivateFieldBase.default(this, closure_1_18)[closure_1_18][tmp4];
          if (tmp4 === "style") {
            style = style.style;
            let defaultResult = module_81.default(style);
            if (obj2 instanceof module_345.default) {
              let obj3;
              if (defaultResult == null) {
                obj3 = {};
              } else {
                obj3 = defaultResult;
                if (defaultResult === style) {
                  let obj4 = {};
                  let merged1 = Object.assign(defaultResult);
                  obj3 = obj4;
                }
              }
              let result = obj2.__replaceAnimatedNodeWithValues(obj3);
              obj[tmp4] = obj2.__getValueForStyle(obj3);
              tmp12 = style;
              tmp13 = defaultResult;
            } else {
              obj[tmp4] = defaultResult;
              tmp12 = style;
              tmp13 = defaultResult;
            }
          } else if (obj2 instanceof module_339.default) {
            obj[tmp4] = obj2.__getValue();
            tmp12 = tmp2;
            tmp13 = tmp3;
          } else {
            tmp12 = tmp2;
            tmp13 = tmp3;
            if (obj2 instanceof attachNativeEventImpl.AnimatedEvent) {
              obj[tmp4] = obj2.__getHandler();
              tmp12 = tmp2;
              tmp13 = tmp3;
            }
          }
          num = num + 1;
          tmp2 = tmp12;
          tmp3 = tmp13;
        } while (num < keys.length);
      }
      return obj;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getNativeAnimatedEventTuples",
    value: function __getNativeAnimatedEventTuples() {
      let num;
      const items = [];
      const keys = Object.keys(_classPrivateFieldBase.default(this, closure_1_18)[closure_1_18]);
      const length = keys.length;
      for (let num = 0; num < length; num = num + 1) {
        let tmp = keys[num];
        let tmp4 = _classPrivateFieldBase.default(this, closure_1_18)[closure_1_18][tmp];
        if (tmp4 instanceof attachNativeEventImpl.AnimatedEvent) {
          if (tmp4.__isNative) {
            let items1 = [tmp, tmp4];
            let arr = items.push(items1);
          }
        }
      }
      return items;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__getAnimatedValue",
    value: function __getAnimatedValue() {
      let num;
      const obj = {};
      const tmp = _classPrivateFieldBase.default(this, closure_1_16)[closure_1_16];
      const arr = _classPrivateFieldBase.default(this, closure_1_17)[closure_1_17];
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
      const arr = _classPrivateFieldBase.default(this, closure_1_17)[closure_1_17];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __addChildResult = obj.__addChild(self);
      }
      _superPropGet.default(AnimatedProps, "__attach", self, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__detach",
    value: function __detach() {
      let num;
      const self = this;
      if (this.__isNative) {
        if (_classPrivateFieldBase.default(self, closure_1_19)[closure_1_19] != null) {
          const defaultResult = _classPrivateFieldBase.default(self, closure_1_21);
          defaultResult[closure_1_21](_classPrivateFieldBase.default(self, closure_1_19)[closure_1_19]);
        }
      }
      _classPrivateFieldBase.default(self, closure_1_19)[closure_1_19] = null;
      const arr = _classPrivateFieldBase.default(self, closure_1_17)[closure_1_17];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __removeChildResult = obj.__removeChild(self);
      }
      _superPropGet.default(AnimatedProps, "__detach", self, 3)([]);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "update",
    value: function update() {
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_15);
      defaultResult[closure_1_15]();
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      let num;
      const self = this;
      const arr = _classPrivateFieldBase.default(this, closure_1_17)[closure_1_17];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj = arr[num];
        let __makeNativeResult = obj.__makeNative(arg0);
      }
      if (!self.__isNative) {
        self.__isNative = true;
        const items = [arg0];
        _superPropGet.default(AnimatedProps, "__setPlatformConfig", self, 3)(items);
        if (_classPrivateFieldBase.default(self, closure_1_19)[closure_1_19] != null) {
          const defaultResult = _classPrivateFieldBase.default(self, closure_1_20);
          defaultResult[closure_1_20](_classPrivateFieldBase.default(self, closure_1_19)[closure_1_19]);
        }
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "setNativeView",
    value: function setNativeView(instance) {
      const self = this;
      const tmp = _classPrivateFieldBase.default(this, closure_1_19)[closure_1_19];
      instance = undefined;
      if (tmp != null) {
        instance = tmp.instance;
      }
      if (instance !== instance) {
        const obj = { instance, connectedViewTag: null };
        _classPrivateFieldBase.default(self, closure_1_19)[closure_1_19] = obj;
        if (self.__isNative) {
          const defaultResult = _classPrivateFieldBase.default(self, closure_1_20);
          defaultResult[closure_1_20](_classPrivateFieldBase.default(self, closure_1_19)[closure_1_19]);
        }
      }
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "__restoreDefaultValues",
    value: function __restoreDefaultValues() {
      const self = this;
      if (this.__isNative) {
        const API = closure_1_7.default.API;
        API.restoreDefaultValues(self.__getNativeTag());
      }
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let num;
      const self = this;
      const obj = {};
      const __getPlatformConfigResult = this.__getPlatformConfig();
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_16)[closure_1_16];
      const arr = _classPrivateFieldBase.default(this, closure_1_17)[closure_1_17];
      const length = arr.length;
      for (let num = 0; num < length; num = num + 1) {
        let obj2 = arr[num];
        let tmp3 = tmp2[num];
        let __makeNativeResult = obj2.__makeNative(__getPlatformConfigResult);
        obj[tmp3] = obj2.__getNativeTag();
      }
      const element = { type: "props", props: obj, debugID: self.__getDebugID() };
      return element;
    }
  };
  items[10] = entry10;
  return _createClass.default(AnimatedProps, items);
})(module_339.default);
let fn = Object.hasOwn;
if (fn == null) {
  fn = (arr, baseState) => hasOwnProperty.call(arr, baseState);
}

export default closure_22;
