// Module ID: 329
// Function ID: 4728
// Name: flushValue
// Dependencies: [8, 9, 14, 104, 19, 108, 109, 323, 330, 333, 338]

// Module 329 (flushValue)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod330 from "module_330" /* 330 */;
import _mod333 from "module_333" /* 333 */;
import _mod338 from "module_338" /* 338 */;

let value;

function flushValue(self) {
  function findAnimatedStyles(update) {
    if (typeof update.update === "function") {
      set.add(update);
    } else {
      const __getChildrenResult = update.__getChildren();
      const item = __getChildrenResult.forEach(findAnimatedStyles);
    }
  }
  const set = new Set();
  findAnimatedStyles(self);
  let item = set.forEach((update) => update.update());
}
function _executeAsAnimatedBatch(combined, fn) {
  const result = API.setWaitingForIdentifier(combined);
  fn();
  const result1 = API.unsetWaitingForIdentifier(combined);
}
function _ensureUpdateSubscriptionExists2() {
  const self = this;
  if (_classPrivateFieldBase.default(this, closure_11)[closure_11] == null) {
    const __getNativeTagResult = self.__getNativeTag();
    _createClass = __getNativeTagResult;
    let result = API.startListeningToAnimatedNodeValue(__getNativeTagResult);
    const nativeEventEmitter = get_nativeEventEmitter.default.nativeEventEmitter;
    let closure_2 = nativeEventEmitter.addListener("onAnimatedValueUpdate", (tag) => {
      if (tag.tag === closure_1) {
        const result = self.__onAnimatedValueUpdateReceived(tag.value, tag.offset);
      }
    });
    const obj = {
      remove() {
          if (_classPrivateFieldBase.default(self, closure_1_11)[closure_1_11] != null) {
            _classPrivateFieldBase.default(self, closure_1_11)[closure_1_11] = null;
            closure_2.remove();
            const result = API.stopListeningToAnimatedNodeValue(closure_1);
          }
        }
    };
    _classPrivateFieldBase.default(self, closure_11)[closure_11] = obj;
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
let _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_330 = _interopDefault(_mod330);
const module_333 = _interopDefault(_mod333);
const API = get_nativeEventEmitter2.default.API;
const module_338 = _interopDefault(_mod338);
const field = _classPrivateFieldKey.default("listenerCount");
const field2 = _classPrivateFieldKey.default("updateSubscription");
const field3 = _classPrivateFieldKey.default("ensureUpdateSubscriptionExists");
let closure_13 = ((module_338) => {
  class AnimatedValue {
    constructor(_value, useNativeDriver) {
      AnimatedValue.default(this, AnimatedValue);
      const items = [useNativeDriver];
      const defaultResult1 = _callSuper.default(this, AnimatedValue, items);
      const obj = { value };
      Object.defineProperty(defaultResult1, closure_1_12, obj);
      Object.defineProperty(defaultResult1, closure_1_10, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_11, { writable: true, value: undefined });
      if (typeof _value !== "number") {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("AnimatedValue: Attempting to set value to undefined");
        throw error;
      } else {
        _classPrivateFieldBase.default(defaultResult1, closure_1_10)[closure_1_10] = 0;
        _classPrivateFieldBase.default(defaultResult1, closure_1_11)[closure_1_11] = null;
        defaultResult1._value = _value;
        defaultResult1._startingValue = _value;
        defaultResult1._offset = 0;
        defaultResult1._animation = null;
        if (useNativeDriver) {
          if (useNativeDriver.useNativeDriver) {
            defaultResult1.__makeNative();
          }
        }
        return defaultResult1;
      }
    }
  }
  let defaultResult = _inherits.default(AnimatedValue, module_338);
  const entry = {
    key: "__detach",
    value: function __detach() {
      const self = this;
      if (this.__isNative) {
        value = API.getValue(self.__getNativeTag(), (arg0) => {
          self._value = arg0 - self._offset;
        });
      }
      self.stopAnimation();
      _superPropGet.default(self, "__detach", self, 3)([]);
    }
  };
  let items = [entry, , , , , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "__getValue",
    value: function __getValue() {
      return this._value + this._offset;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const items = [arg0];
      _superPropGet.default(AnimatedValue, "__makeNative", this, 3)(items);
      if (_classPrivateFieldBase.default(this, closure_1_10)[closure_1_10] > 0) {
        const defaultResult = _classPrivateFieldBase.default(this, closure_1_12);
        defaultResult[closure_1_12]();
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "addListener",
    value: function addListener(arg0) {
      const items = [arg0];
      const tmp = _superPropGet.default(AnimatedValue, "addListener", this, 3)(items);
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_10);
      defaultResult[closure_1_10] = defaultResult[closure_1_10] + 1;
      if (this.__isNative) {
        const defaultResult1 = _classPrivateFieldBase.default(this, closure_1_12);
        defaultResult1[closure_1_12]();
      }
      return tmp;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "removeListener",
    value: function removeListener(arg0) {
      const self = this;
      const items = [arg0];
      _superPropGet.default(AnimatedValue, "removeListener", this, 3)(items);
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_10);
      defaultResult[closure_1_10] = defaultResult[closure_1_10] - 1;
      if (this.__isNative) {
        if (_classPrivateFieldBase.default(self, closure_1_10)[closure_1_10] === 0) {
          const obj = _classPrivateFieldBase.default(self, closure_1_11)[closure_1_11];
          if (obj != null) {
            obj.remove();
          }
        }
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "removeAllListeners",
    value: function removeAllListeners() {
      _superPropGet.default(AnimatedValue, "removeAllListeners", this, 3)([]);
      _classPrivateFieldBase.default(this, closure_1_10)[closure_1_10] = 0;
      if (this.__isNative) {
        const obj = _classPrivateFieldBase.default(this, closure_1_11)[closure_1_11];
        if (obj != null) {
          obj.remove();
        }
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "setValue",
    value: function setValue(_value) {
      const self = this;
      let closure_1 = _value;
      if (this._animation) {
        const _animation = self._animation;
        _animation.stop();
        self._animation = null;
      }
      self._updateValue(_value, !self.__isNative);
      if (self.__isNative) {
        const str = self.__getNativeTag();
        _executeAsAnimatedBatch(str.toString(), () => API.setAnimatedNodeValue(self.__getNativeTag(), closure_1));
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "setOffset",
    value: function setOffset(_offset) {
      const self = this;
      this._offset = _offset;
      if (this.__isNative) {
        const result = API.setAnimatedNodeOffset(self.__getNativeTag(), _offset);
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "flattenOffset",
    value: function flattenOffset() {
      const self = this;
      this._value = this._value + this._offset;
      this._offset = 0;
      if (this.__isNative) {
        const result = API.flattenAnimatedNodeOffset(self.__getNativeTag());
      }
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "extractOffset",
    value: function extractOffset() {
      const self = this;
      this._offset = this._offset + this._value;
      this._value = 0;
      if (this.__isNative) {
        const str = self.__getNativeTag();
        _executeAsAnimatedBatch(str.toString(), () => API.extractAnimatedNodeOffset(self.__getNativeTag()));
      }
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "stopAnimation",
    value: function stopAnimation(fn) {
      const self = this;
      this.stopTracking();
      if (this._animation) {
        const _animation = self._animation;
        _animation.stop();
      }
      self._animation = null;
      if (fn) {
        if (self.__isNative) {
          value = API.getValue(self.__getNativeTag(), fn);
        } else {
          fn(self.__getValue());
        }
      }
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "resetAnimation",
    value: function resetAnimation(arg0) {
      const self = this;
      this.stopAnimation(arg0);
      this._value = this._startingValue;
      if (this.__isNative) {
        API.setAnimatedNodeValue(self.__getNativeTag(), self._startingValue);
      }
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "__onAnimatedValueUpdateReceived",
    value: function __onAnimatedValueUpdateReceived(_value, _offset) {
      this._updateValue(_value, false);
      if (_offset != null) {
        this._offset = _offset;
      }
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "interpolate",
    value: function interpolate(arg0) {
      const _default = new module_333.default(this, arg0);
      return _default;
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "animate",
    value: function animate(_default1, _callback) {
      const self = this;
      let closure_2 = null;
      if (_default1.__isInteraction) {
        let _default = module_330.default;
        closure_2 = _default.createInteractionHandle();
      }
      const _animation = self._animation;
      if (_animation) {
        const _animation2 = self._animation;
        _animation2.stop();
      }
      self._animation = _default1;
      _default1.start(self._value, (_value) => {
        self._updateValue(_value, true);
      }, (arg0) => {
        self._animation = null;
        if (closure_2 !== null) {
          const _default = module_330.default;
          const result = _default.clearInteractionHandle(closure_2);
        }
        const tmp4 = _callback;
        if (tmp4) {
          _callback(arg0);
        }
      }, _animation, self);
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "stopTracking",
    value: function stopTracking() {
      const self = this;
      if (this._tracking) {
        const _tracking = self._tracking;
        _tracking.__detach();
      }
      self._tracking = null;
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "track",
    value: function track(_default21) {
      this.stopTracking();
      this._tracking = _default21;
      if (this._tracking) {
        const _tracking = this._tracking;
        _tracking.update();
      }
    }
  };
  items[16] = entry16;
  const entry17 = {
    key: "_updateValue",
    value: function _updateValue(_value, arg1) {
      const self = this;
      if (_value === undefined) {
        const _Error = Error;
        const self2 = this;
        const self3 = this;
        const error = new Error("AnimatedValue: Attempting to set value to undefined");
        throw error;
      } else {
        self._value = _value;
        const tmp = arg1;
        if (tmp) {
          flushValue(self);
        }
        self.__callListeners(self.__getValue());
      }
    }
  };
  items[17] = entry17;
  const entry18 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      const obj = { type: "value", value: this._value, offset: this._offset, debugID: this.__getDebugID() };
      return obj;
    }
  };
  items[18] = entry18;
  return _createClass.default(AnimatedValue, items);
})(module_338.default);

export { flushValue };
export default closure_13;
