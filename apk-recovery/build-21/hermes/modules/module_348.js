// Module ID: 348
// Function ID: 5072
// Dependencies: [8, 9, 14, 104, 19, 323, 92, 94, 329, 338]

// Module 348
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod92 from "module_92" /* 92 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod338 from "module_338" /* 338 */;
import module_94 from "module_94" /* 94 */;
import flushValue from "flushValue" /* 329 */;

function processColor(arg0) {
  if (arg0 !== undefined) {
    if (arg0 !== null) {
      if (isRgbaValue(arg0)) {
        return arg0;
      } else {
        const defaultResult = module_92.default(arg0);
        if (defaultResult !== undefined) {
          if (defaultResult !== null) {
            if (typeof defaultResult === "object") {
              const processColorObjectResult = module_94.processColorObject(defaultResult);
              if (processColorObjectResult != null) {
                return processColorObjectResult;
              }
            } else if (typeof defaultResult === "number") {
              return { r: (defaultResult & 4278190080) >>> 24, g: (defaultResult & 16711680) >>> 16, b: (defaultResult & 65280) >>> 8, a: (defaultResult & 255) / 255 };
            }
            return null;
          }
        }
        return null;
      }
    }
  }
  return null;
}
function isRgbaValue(arg0) {
  return arg0 && typeof arg0.r === "number" && typeof arg0.g === "number" && typeof arg0.b === "number" && typeof arg0.a === "number";
}
function isRgbaAnimatedValue(arg0) {
  return arg0 && arg0.r instanceof closure_8.default && arg0.g instanceof closure_8.default && arg0.b instanceof closure_8.default && arg0.a instanceof closure_8.default;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_92 = _interopDefault(_mod92);
let closure_8 = _interopDefault(flushValue);
const API = get_nativeEventEmitter2.default.API;
let closure_10 = { r: 0, g: 0, b: 0, a: 1 };
let closure_11 = ((arg0) => {
  class AnimatedColor {
    constructor(arg0, useNativeDriver) {
      let tmp = arg0;
      AnimatedColor.default(this, AnimatedColor);
      const items = [useNativeDriver];
      const defaultResult1 = _callSuper.default(this, AnimatedColor, items);
      defaultResult1._suspendCallbacks = 0;
      if (arg0 == null) {
        tmp = closure_1_10;
      }
      if (isRgbaAnimatedValue(tmp)) {
        ({ r: obj.r, g: obj.g, b: obj.b, a: obj.a } = tmp);
      } else {
        let tmp4 = processColor(tmp);
        if (tmp4 == null) {
          tmp4 = closure_1_10;
        }
        let tmp8 = tmp4;
        const tmp5 = closure_1_10;
        if (!isRgbaValue(tmp4)) {
          defaultResult1.nativeColor = tmp4;
          tmp8 = tmp5;
        }
        const prototype = _default.prototype;
        const self = this;
        const self2 = this;
        defaultResult1.r = new closure_1_8.default(tmp8.r);
        const prototype2 = _default2.prototype;
        const self3 = this;
        const self4 = this;
        const _default1 = new closure_1_8.default(tmp8.r);
        defaultResult1.g = new closure_1_8.default(tmp8.g);
        const prototype3 = _default3.prototype;
        const self5 = this;
        const self6 = this;
        const _default21 = new closure_1_8.default(tmp8.g);
        defaultResult1.b = new closure_1_8.default(tmp8.b);
        const prototype4 = _default4.prototype;
        const self7 = this;
        const self8 = this;
        const _default31 = new closure_1_8.default(tmp8.b);
        defaultResult1.a = new closure_1_8.default(tmp8.a);
        const _default41 = new closure_1_8.default(tmp8.a);
      }
      useNativeDriver = undefined;
      if (useNativeDriver != null) {
        useNativeDriver = useNativeDriver.useNativeDriver;
      }
      if (useNativeDriver) {
        defaultResult1.__makeNative();
      }
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedColor, arg0);
  const entry = {
    key: "setValue",
    value: function setValue(arg0) {
      const self = this;
      let c1 = false;
      if (this.__isNative) {
        const str = self.__getNativeTag();
        const result = API.setWaitingForIdentifier(str.toString());
      }
      let tmp3 = processColor(arg0);
      if (tmp3 == null) {
        tmp3 = closure_1_10;
      }
      const nativeColor = tmp3;
      const result1 = self._withSuspendedCallbacks(() => {
        if (isRgbaValue(nativeColor)) {
          const r = tmp2.r;
          r.setValue(nativeColor.r);
          const g = tmp2.g;
          g.setValue(nativeColor.g);
          const b = tmp2.b;
          b.setValue(nativeColor.b);
          const a = tmp2.a;
          a.setValue(nativeColor.a);
          if (self.nativeColor != null) {
            self.nativeColor = null;
            c1 = true;
          }
        } else if (self.nativeColor !== nativeColor) {
          self.nativeColor = nativeColor;
          c1 = true;
        }
      });
      if (self.__isNative) {
        const str2 = self.__getNativeTag();
        const tmp7 = c1;
        if (tmp7) {
          const result2 = API.updateAnimatedNodeConfig(str2, self.__getNativeConfig());
        }
        const result3 = API.unsetWaitingForIdentifier(str2.toString());
      } else {
        flushValue.flushValue(self);
      }
      self.__callListeners(self.__getValue());
    }
  };
  let items = [entry, , , , , , , , , , , , ];
  const entry1 = {
    key: "setOffset",
    value: function setOffset(arg0) {
      const r = this.r;
      r.setOffset(arg0.r);
      const g = this.g;
      g.setOffset(arg0.g);
      const b = this.b;
      b.setOffset(arg0.b);
      const a = this.a;
      a.setOffset(arg0.a);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "flattenOffset",
    value: function flattenOffset() {
      const r = this.r;
      r.flattenOffset();
      const g = this.g;
      g.flattenOffset();
      const b = this.b;
      b.flattenOffset();
      const a = this.a;
      a.flattenOffset();
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "extractOffset",
    value: function extractOffset() {
      const r = this.r;
      r.extractOffset();
      const g = this.g;
      g.extractOffset();
      const b = this.b;
      b.extractOffset();
      const a = this.a;
      a.extractOffset();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "stopAnimation",
    value: function stopAnimation(fn) {
      const self = this;
      const r = this.r;
      r.stopAnimation();
      const g = this.g;
      g.stopAnimation();
      const b = this.b;
      b.stopAnimation();
      const a = this.a;
      a.stopAnimation();
      if (fn) {
        fn(self.__getValue());
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "resetAnimation",
    value: function resetAnimation(fn) {
      const self = this;
      const r = this.r;
      r.resetAnimation();
      const g = this.g;
      g.resetAnimation();
      const b = this.b;
      b.resetAnimation();
      const a = this.a;
      a.resetAnimation();
      if (fn) {
        fn(self.__getValue());
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getValue",
    value: function __getValue() {
      let g;
      let r;
      const self = this;
      if (this.nativeColor != null) {
        return self.nativeColor;
      } else {
        ({ r, g } = self);
        const b = self.b;
        const a = self.a;
        const __getValueResult = r.__getValue();
        const _HermesInternal = HermesInternal;
        const __getValueResult1 = g.__getValue();
        const __getValueResult2 = b.__getValue();
        return "rgba(" + __getValueResult + ", " + __getValueResult1 + ", " + __getValueResult2 + ", " + a.__getValue() + ")";
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "__attach",
    value: function __attach() {
      const r = this.r;
      r.__addChild(this);
      const g = this.g;
      g.__addChild(this);
      const b = this.b;
      b.__addChild(this);
      const a = this.a;
      a.__addChild(this);
      _superPropGet.default(AnimatedColor, "__attach", this, 3)([]);
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "__detach",
    value: function __detach() {
      const r = this.r;
      r.__removeChild(this);
      const g = this.g;
      g.__removeChild(this);
      const b = this.b;
      b.__removeChild(this);
      const a = this.a;
      a.__removeChild(this);
      _superPropGet.default(AnimatedColor, "__detach", this, 3)([]);
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "_withSuspendedCallbacks",
    value: function _withSuspendedCallbacks(fn) {
      this._suspendCallbacks = this._suspendCallbacks + 1;
      fn();
      this._suspendCallbacks = this._suspendCallbacks - 1;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "__callListeners",
    value: function __callListeners(arg0) {
      const self = this;
      if (this._suspendCallbacks === 0) {
        const items = [arg0];
        _superPropGet.default(AnimatedColor, "__callListeners", self, 3)(items);
      }
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const r = this.r;
      r.__makeNative(arg0);
      const g = this.g;
      g.__makeNative(arg0);
      const b = this.b;
      b.__makeNative(arg0);
      const a = this.a;
      a.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedColor, "__makeNative", this, 3)(items);
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let a;
      let b;
      let g;
      let r;
      const obj = { type: "color", r: r.__getNativeTag(), g: g.__getNativeTag(), b: b.__getNativeTag(), a: a.__getNativeTag(), nativeColor: this.nativeColor, debugID: this.__getDebugID() };
      ({ r, g, b, a } = this);
      return obj;
    }
  };
  items[12] = entry12;
  return _createClass.default(AnimatedColor, items);
})(_mod338);

export default closure_11;
