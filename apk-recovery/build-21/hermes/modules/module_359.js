// Module ID: 359
// Function ID: 5213
// Dependencies: [8, 9, 14, 104, 19, 333, 339, 329, 338]

// Module 359
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import flushValue2 from "flushValue" /* 329 */;
import _mod333 from "module_333" /* 333 */;
import _mod338 from "module_338" /* 338 */;
import _mod339 from "module_339" /* 339 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const module_333 = _interopDefault(_mod333);
const module_339 = _interopDefault(_mod339);
const flushValue = _interopDefault(flushValue2);
let closure_8 = ((arg0) => {
  class AnimatedDivision {
    constructor(error, __getValue, arg2) {
      AnimatedDivision.default(this, AnimatedDivision);
      const items = [arg2];
      const defaultResult1 = _callSuper.default(this, AnimatedDivision, items);
      defaultResult1._warnedAboutDivideByZero = false;
      if (__getValue === 0) {
        const _console = console;
        console.error("Detected potential division by zero in AnimatedDivision");
      }
      let _default1 = error;
      if (typeof error === "number") {
        const prototype = _default.prototype;
        const self = this;
        const self2 = this;
        _default1 = new _default(error);
      }
      defaultResult1._a = _default1;
      let _default21 = __getValue;
      if (typeof __getValue === "number") {
        const prototype2 = _default2.prototype;
        const self3 = this;
        const self4 = this;
        _default21 = new _default2(__getValue);
      }
      defaultResult1._b = _default21;
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedDivision, arg0);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const _a = this._a;
      _a.__makeNative(arg0);
      const _b = this._b;
      _b.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedDivision, "__makeNative", this, 3)(items);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "__getValue",
    value: function __getValue() {
      let _a;
      let _b;
      const self = this;
      ({ _a, _b } = this);
      const __getValueResult = _a.__getValue();
      const __getValueResult1 = _b.__getValue();
      if (__getValueResult1 === 0) {
        if (!self._warnedAboutDivideByZero) {
          const _console = console;
          console.error("Detected division by zero in AnimatedDivision");
          self._warnedAboutDivideByZero = true;
        }
        return 0;
      } else {
        self._warnedAboutDivideByZero = false;
        return __getValueResult / __getValueResult1;
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "interpolate",
    value: function interpolate(arg0) {
      const _default = new module_333.default(this, arg0);
      return _default;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__attach",
    value: function __attach() {
      const _a = this._a;
      _a.__addChild(this);
      const _b = this._b;
      _b.__addChild(this);
      _superPropGet.default(AnimatedDivision, "__attach", this, 3)([]);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__detach",
    value: function __detach() {
      const _a = this._a;
      _a.__removeChild(this);
      const _b = this._b;
      _b.__removeChild(this);
      _superPropGet.default(AnimatedDivision, "__detach", this, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let items;
      const _a = this._a;
      const obj = { type: "division", input: items, debugID: this.__getDebugID() };
      items = [_a.__getNativeTag(), ];
      const _b = this._b;
      items[1] = _b.__getNativeTag();
      return obj;
    }
  };
  items[5] = entry5;
  return _createClass.default(AnimatedDivision, items);
})(_mod338);

export default closure_8;
