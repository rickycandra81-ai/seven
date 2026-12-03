// Module ID: 550
// Function ID: 6822
// Dependencies: [8, 9, 51, 74]

// Module 550
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import react_native from "react-native" /* 74 */;

let NativeEventEmitter;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const invariant = _interopDefault(invariant2);
let closure_4 = (() => {
  class LegacyEventEmitter {
    constructor(__expo_module_name__) {
      const self = this;
      LegacyEventEmitter.default(this, LegacyEventEmitter);
      this._listenerCount = 0;
      if (__expo_module_name__.__expo_module_name__) {
        return __expo_module_name__;
      } else {
        self._nativeModule = __expo_module_name__;
        NativeEventEmitter = NativeEventEmitter.NativeEventEmitter;
        const prototype = NativeEventEmitter.prototype;
        const self2 = this;
        const self3 = this;
        const nativeEventEmitter = new NativeEventEmitter(__expo_module_name__);
        self._eventEmitter = nativeEventEmitter;
      }
    }
  }
  const entry = {
    key: "addListener",
    value: function addListener(arg0, arg1) {
      const self = this;
      if (!this._listenerCount) {
        if (self._nativeModule.startObserving) {
          const _nativeModule = self._nativeModule;
          _nativeModule.startObserving();
        }
      }
      self._listenerCount = self._listenerCount + 1;
      const _eventEmitter = self._eventEmitter;
      const obj = {
        ["@@nativeEmitterSubscription@@"]: _eventEmitter.addListener(arg0, arg1),
        ["remove"]: function remove() {
          self.removeSubscription(obj);
        }
      };
      return obj;
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "removeAllListeners",
    value: function removeAllListeners(arg0) {
      let length;
      const self = this;
      const _eventEmitter = this._eventEmitter;
      if (this._eventEmitter.listenerCount) {
        length = _eventEmitter.listenerCount(arg0);
      } else {
        length = _eventEmitter.listeners(arg0).length;
      }
      const _eventEmitter2 = self._eventEmitter;
      _eventEmitter2.removeAllListeners(arg0);
      self._listenerCount = self._listenerCount - length;
      invariant.default(self._listenerCount >= 0, "EventEmitter must have a non-negative number of listeners");
      if (!self._listenerCount) {
        if (self._nativeModule.stopObserving) {
          const _nativeModule = self._nativeModule;
          _nativeModule.stopObserving();
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "removeSubscription",
    value: function removeSubscription(Symbol_nativeEmitterSubscription@@) {
      const self = this;
      const prop = Symbol_nativeEmitterSubscription@@[Symbol.nativeEmitterSubscription@@];
      if (prop) {
        if ("remove" in prop) {
          const remove = prop.remove;
          if (remove != null) {
            remove();
          }
        }
        self._listenerCount = self._listenerCount - 1;
        delete tmp[Symbol.nativeEmitterSubscription@@];
        Symbol_nativeEmitterSubscription@@.remove = () => {

        };
        if (!self._listenerCount) {
          if (self._nativeModule.stopObserving) {
            const _nativeModule = self._nativeModule;
            _nativeModule.stopObserving();
          }
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "emit",
    value: function emit(arg0) {
      let num2;
      const length = arguments.length;
      const _Array = Array;
      let num = 0;
      if (length > 1) {
        num = length - 1;
      }
      const _Array1 = new _Array(num);
      for (let num2 = 1; num2 < length; num2 = num2 + 1) {
        _Array1[num2 - 1] = arguments[num2];
      }
      const _eventEmitter = this._eventEmitter;
      const items = [arg0, ..._Array1];
      _eventEmitter.emit.apply(items);
    }
  };
  items[3] = entry3;
  return _createClass.default(LegacyEventEmitter, items);
})();
const LegacyEventEmitter_export = closure_4;

export { LegacyEventEmitter_export as LegacyEventEmitter };
