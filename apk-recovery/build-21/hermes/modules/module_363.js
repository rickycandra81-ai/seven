// Module ID: 363
// Function ID: 5257
// Dependencies: [8, 9, 14, 104, 19, 323, 339]

// Module 363
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod339 from "module_339" /* 339 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
let closure_6 = ((arg0) => {
  class AnimatedTracking {
    constructor(_value, _parent, _animationClass, _animationConfig, _callback, arg5) {
      AnimatedTracking.default(this, AnimatedTracking);
      const items = [arg5];
      const defaultResult1 = _callSuper.default(this, AnimatedTracking, items);
      defaultResult1._value = _value;
      defaultResult1._parent = _parent;
      defaultResult1._animationClass = _animationClass;
      defaultResult1._animationConfig = _animationConfig;
      const _default = getnativeEventEmitter.default;
      defaultResult1._useNativeDriver = _default.shouldUseNativeDriver(_animationConfig);
      defaultResult1._callback = _callback;
      defaultResult1.__attach();
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedTracking, arg0);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      this.__isNative = true;
      const _parent = this._parent;
      _parent.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedTracking, "__makeNative", this, 3)(items);
      const _value = this._value;
      _value.__makeNative(arg0);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "__getValue",
    value: function __getValue() {
      const _parent = this._parent;
      return _parent.__getValue();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__attach",
    value: function __attach() {
      const self = this;
      const _parent = this._parent;
      _parent.__addChild(this);
      if (this._useNativeDriver) {
        self.__makeNative(self._animationConfig.platformConfig);
      }
      _superPropGet.default(AnimatedTracking, "__attach", self, 3)([]);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__detach",
    value: function __detach() {
      const _parent = this._parent;
      _parent.__removeChild(this);
      _superPropGet.default(AnimatedTracking, "__detach", this, 3)([]);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "update",
    value: function update() {
      let _animationClass;
      let _value;
      ({ _value, _animationClass } = this);
      const obj = {};
      const animate = _value.animate;
      const merged = Object.assign(this._animationConfig);
      const toValue = this._animationConfig.toValue;
      obj["toValue"] = toValue.__getValue();
      const _animationClass1 = new _animationClass(obj);
      animate(_animationClass1, this._callback);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let _default;
      let _parent;
      let _value;
      let result;
      const _animationClass = this._animationClass;
      const obj = {};
      const merged = Object.assign(this._animationConfig);
      obj["toValue"] = undefined;
      const _animationClass1 = new _animationClass(obj);
      const obj2 = { type: "tracking", animationId: _default.generateNewAnimationId(), animationConfig: result, toValue: _parent.__getNativeTag(), value: _value.__getNativeTag(), debugID: this.__getDebugID() };
      _default = getnativeEventEmitter.default;
      result = _animationClass1.__getNativeAnimationConfig();
      _parent = this._parent;
      _value = this._value;
      return obj2;
    }
  };
  items[5] = entry5;
  return _createClass.default(AnimatedTracking, items);
})(_mod339);

export default closure_6;
