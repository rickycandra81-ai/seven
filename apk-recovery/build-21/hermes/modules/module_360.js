// Module ID: 360
// Function ID: 5224
// Dependencies: [8, 9, 14, 104, 19, 333, 338]

// Module 360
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
  class AnimatedModulo {
    constructor(_a, _modulus, arg2) {
      AnimatedModulo.default(this, AnimatedModulo);
      const items = [arg2];
      const defaultResult1 = _callSuper.default(this, AnimatedModulo, items);
      defaultResult1._a = _a;
      defaultResult1._modulus = _modulus;
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedModulo, arg0);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const _a = this._a;
      _a.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedModulo, "__makeNative", this, 3)(items);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "__getValue",
    value: function __getValue() {
      const _a = this._a;
      return (_a.__getValue() % this._modulus + this._modulus) % this._modulus;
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
      _superPropGet.default(AnimatedModulo, "__attach", this, 3)([]);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__detach",
    value: function __detach() {
      const _a = this._a;
      _a.__removeChild(this);
      _superPropGet.default(AnimatedModulo, "__detach", this, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let _a;
      const obj = { type: "modulus", input: _a.__getNativeTag(), modulus: this._modulus, debugID: this.__getDebugID() };
      _a = this._a;
      return obj;
    }
  };
  items[5] = entry5;
  return _createClass.default(AnimatedModulo, items);
})(_mod338);

export default closure_6;
