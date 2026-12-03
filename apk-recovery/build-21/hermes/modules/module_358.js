// Module ID: 358
// Function ID: 5202
// Dependencies: [8, 9, 14, 104, 19, 333, 338]

// Module 358
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod333 from "module_333" /* 333 */;
import _mod338 from "module_338" /* 338 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const module_333 = _interopDefault(_mod333);
let closure_6 = ((arg0) => {
  class AnimatedDiffClamp {
    constructor(_a, _min, _max, arg3) {
      AnimatedDiffClamp.default(this, AnimatedDiffClamp);
      const items = [arg3];
      const defaultResult1 = _callSuper.default(this, AnimatedDiffClamp, items);
      defaultResult1._a = _a;
      defaultResult1._min = _min;
      defaultResult1._max = _max;
      _a = defaultResult1._a;
      const __getValueResult = _a.__getValue();
      defaultResult1._lastValue = __getValueResult;
      defaultResult1._value = __getValueResult;
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedDiffClamp, arg0);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const _a = this._a;
      _a.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedDiffClamp, "__makeNative", this, 3)(items);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "interpolate",
    value: function interpolate(arg0) {
      const _default = new module_333.default(this, arg0);
      return _default;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getValue",
    value: function __getValue() {
      const _a = this._a;
      const __getValueResult = _a.__getValue();
      this._lastValue = __getValueResult;
      this._value = Math.min(Math.max(this._value + (__getValueResult - this._lastValue), this._min), this._max);
      return this._value;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__attach",
    value: function __attach() {
      const _a = this._a;
      _a.__addChild(this);
      _superPropGet.default(AnimatedDiffClamp, "__attach", this, 3)([]);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__detach",
    value: function __detach() {
      const _a = this._a;
      _a.__removeChild(this);
      _superPropGet.default(AnimatedDiffClamp, "__detach", this, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let _a;
      const range = { type: "diffclamp", input: _a.__getNativeTag(), min: this._min, max: this._max, debugID: this.__getDebugID() };
      _a = this._a;
      return range;
    }
  };
  items[5] = entry5;
  return _createClass.default(AnimatedDiffClamp, items);
})(_mod338);

export default closure_6;
