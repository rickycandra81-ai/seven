// Module ID: 340
// Function ID: 4929
// Dependencies: [8, 9, 14, 104, 19, 329, 338, 51]

// Module 340
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import flushValue2 from "flushValue" /* 329 */;
import _mod338 from "module_338" /* 338 */;

let closure_7;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const flushValue = _interopDefault(flushValue2);
const module_338 = _interopDefault(_mod338);
const invariant = _interopDefault(invariant2);
let c7 = 1;
let closure_8 = ((module_338) => {
  class AnimatedValueXY {
    constructor(arg0, useNativeDriver) {
      let point = arg0;
      AnimatedValueXY.default(this, AnimatedValueXY);
      const items = [useNativeDriver];
      const defaultResult1 = _callSuper.default(this, AnimatedValueXY, items);
      if (!arg0) {
        point = { x: 0, y: 0 };
      }
      if (typeof point.x === "number") {
        if (typeof point.y === "number") {
          const prototype = _default2.prototype;
          const self = this;
          const self2 = this;
          defaultResult1.x = new flushValue.default(point.x);
          const prototype2 = _default3.prototype;
          const self3 = this;
          const self4 = this;
          const _default21 = new flushValue.default(point.x);
          defaultResult1.y = new flushValue.default(point.y);
          const _default31 = new flushValue.default(point.y);
        }
        defaultResult1._listeners = {};
        if (useNativeDriver) {
          if (useNativeDriver.useNativeDriver) {
            defaultResult1.__makeNative();
          }
        }
        return defaultResult1;
      }
      let tmp2 = point.x instanceof flushValue.default;
      const _default = invariant.default;
      if (tmp2) {
        tmp2 = point.y instanceof flushValue.default;
      }
      _default(tmp2, "AnimatedValueXY must be initialized with an object of numbers or AnimatedValues.");
      ({ x: obj.x, y: obj.y } = point);
    }
  }
  _inherits.default(AnimatedValueXY, module_338);
  const entry = {
    key: "setValue",
    value: function setValue(arg0) {
      const x = this.x;
      x.setValue(arg0.x);
      const y = this.y;
      y.setValue(arg0.y);
    }
  };
  let items = [entry, , , , , , , , , , , , , , ];
  const entry1 = {
    key: "setOffset",
    value: function setOffset(arg0) {
      const x = this.x;
      x.setOffset(arg0.x);
      const y = this.y;
      y.setOffset(arg0.y);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "flattenOffset",
    value: function flattenOffset() {
      const x = this.x;
      x.flattenOffset();
      const y = this.y;
      y.flattenOffset();
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "extractOffset",
    value: function extractOffset() {
      const x = this.x;
      x.extractOffset();
      const y = this.y;
      y.extractOffset();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__getValue",
    value: function __getValue() {
      let x;
      let y;
      const point = { x: x.__getValue(), y: y.__getValue() };
      ({ x, y } = this);
      return point;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "resetAnimation",
    value: function resetAnimation(fn) {
      const self = this;
      const x = this.x;
      x.resetAnimation();
      const y = this.y;
      y.resetAnimation();
      if (fn) {
        fn(self.__getValue());
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "stopAnimation",
    value: function stopAnimation(fn) {
      const self = this;
      const x = this.x;
      x.stopAnimation();
      const y = this.y;
      y.stopAnimation();
      if (fn) {
        fn(self.__getValue());
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "addListener",
    value: function addListener(arg0) {
      let _listeners;
      let x;
      let y;
      const self = this;
      let closure_1 = arg0;
      closure_7 = tmp + 1;
      const StringResult = String(+closure_7);
      function jointCallback(arg0) {
        closure_1(self.__getValue());
      }
      const point = { x: x.addListener(jointCallback), y: y.addListener(jointCallback) };
      ({ x, _listeners, y } = this);
      _listeners[StringResult] = point;
      return StringResult;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "removeListener",
    value: function removeListener(arg0) {
      const x = this.x;
      x.removeListener(this._listeners[arg0].x);
      const y = this.y;
      y.removeListener(this._listeners[arg0].y);
      delete this._listeners[arg0];
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "removeAllListeners",
    value: function removeAllListeners() {
      const x = this.x;
      x.removeAllListeners();
      const y = this.y;
      y.removeAllListeners();
      this._listeners = {};
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "getLayout",
    value: function getLayout() {
      const rect = { left: this.x, top: this.y };
      return rect;
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "getTranslateTransform",
    value: function getTranslateTransform() {
      const items = [, ];
      const obj = { translateX: this.x };
      items[0] = obj;
      items[1] = { translateY: this.y };
      return items;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "__attach",
    value: function __attach() {
      const x = this.x;
      x.__addChild(this);
      const y = this.y;
      y.__addChild(this);
      _superPropGet.default(AnimatedValueXY, "__attach", this, 3)([]);
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "__detach",
    value: function __detach() {
      const x = this.x;
      x.__removeChild(this);
      const y = this.y;
      y.__removeChild(this);
      _superPropGet.default(AnimatedValueXY, "__detach", this, 3)([]);
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const x = this.x;
      x.__makeNative(arg0);
      const y = this.y;
      y.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedValueXY, "__makeNative", this, 3)(items);
    }
  };
  items[14] = entry14;
  return _createClass.default(AnimatedValueXY, items);
})(module_338.default);

export default closure_8;
