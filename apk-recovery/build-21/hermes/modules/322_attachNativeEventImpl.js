// Module ID: 322
// Function ID: 4635
// Name: attachNativeEventImpl
// Dependencies: [8, 9, 323, 144, 329, 340, 51]

// Module 322 (attachNativeEventImpl)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import flushValue2 from "flushValue" /* 329 */;
import _mod340 from "module_340" /* 340 */;
import renderElement from "module_144" /* 144 */;

function attachNativeEventImpl(root, arg1, error, arg3) {
  let closure_0 = arg1;
  let closure_1 = arg3;
  const items = [];
  function traverse(nativeEvent, nativeEventPath) {
    if (nativeEvent instanceof flushValue.default) {
      nativeEvent.__makeNative(closure_1);
      const push = items.push;
      const obj = { nativeEventPath, animatedValueTag: nativeEvent.__getNativeTag() };
      push(obj);
    } else if (nativeEvent instanceof module_340.default) {
      traverse(nativeEvent.x, nativeEventPath.concat("x"));
      traverse(nativeEvent.y, nativeEventPath.concat("y"));
    } else if (typeof nativeEvent === "object") {
      for (const key10010 in nativeEvent) {
        let tmp12 = traverse(nativeEvent[key10010], nativeEventPath.concat(key10010));
        continue;
      }
    }
  }
  let nativeEvent = error[0];
  const _default = invariant.default;
  if (nativeEvent) {
    nativeEvent = error[0].nativeEvent;
  }
  _default(nativeEvent, "Native driven events only support animated values contained inside `nativeEvent`.");
  traverse(error[0].nativeEvent, []);
  const findNodeHandleResult = traverse.findNodeHandle(root);
  flushValue = findNodeHandleResult;
  if (findNodeHandleResult != null) {
    let item = items.forEach((item) => {
      const API = items.default.API;
      const result = API.addAnimatedEventToView(closure_4, closure_0, item);
    });
  }
  let obj = {
    detach() {
      if (closure_4 != null) {
        const item = items.forEach((animatedValueTag) => {
          const API = items.default.API;
          const result = API.removeAnimatedEventFromView(closure_1_4, closure_1_0, animatedValueTag.animatedValueTag);
        });
      }
    }
  };
  return obj;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
let flushValue = _interopDefault(flushValue2);
const module_340 = _interopDefault(_mod340);
const invariant = _interopDefault(invariant2);
let closure_7 = (() => {
  class AnimatedEvent {
    constructor(_argMapping, useNativeDriver) {
      let tmp = useNativeDriver;
      const self = this;
      AnimatedEvent.default(this, self);
      this._listeners = [];
      this._callListeners = function() {
        let num;
        const length = arguments.length;
        const array = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          array[num] = arguments[num];
        }
        const _listeners = array._listeners;
        const item = _listeners.forEach((fn) => fn(...array));
      };
      this._argMapping = _argMapping;
      if (useNativeDriver == null) {
        const _console = console;
        console.warn("Animated.event now requires a second argument for options");
        tmp = { useNativeDriver: false };
        const obj = { useNativeDriver: false };
      }
      if (tmp.listener) {
        self.__addListener(tmp.listener);
      }
      self._attachedEvent = null;
      const _default = getnativeEventEmitter.default;
      self.__isNative = _default.shouldUseNativeDriver(tmp);
      self.__platformConfig = tmp.platformConfig;
    }
  }
  const entry = {
    key: "__addListener",
    value: function __addListener(listener) {
      const _listeners = this._listeners;
      _listeners.push(listener);
    }
  };
  let items = [entry, , , , ];
  const entry1 = {
    key: "__removeListener",
    value: function __removeListener(arg0) {
      let closure_0 = arg0;
      const _listeners = this._listeners;
      this._listeners = _listeners.filter((item) => item !== closure_0);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__attach",
    value: function __attach(arg0, arg1) {
      invariant.default(this.__isNative, "Only native driven events need to be attached.");
      this._attachedEvent = attachNativeEventImpl(arg0, arg1, this._argMapping, this.__platformConfig);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__detach",
    value: function __detach(arg0, arg1) {
      invariant.default(this.__isNative, "Only native driven events need to be detached.");
      if (this._attachedEvent) {
        const _attachedEvent = this._attachedEvent;
        _attachedEvent.detach();
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__getHandler",
    value: function __getHandler() {
      const self = this;
      return this.__isNative ? this._callListeners : (function() {
        let num;
        const length = arguments.length;
        const array = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          array[num] = arguments[num];
        }
        function traverse(setValue, arg1) {
          if (setValue instanceof flushValue.default) {
            if (typeof arg1 === "number") {
              setValue.setValue(arg1);
            }
          } else if (setValue instanceof module_340.default) {
            if (typeof arg1 === "object") {
              traverse(setValue.x, arg1.x);
              traverse(setValue.y, arg1.y);
            }
          } else if (typeof setValue === "object") {
            for (const key10010 in setValue) {
              let tmp10 = traverse(setValue[key10010], arg1[key10010]);
              continue;
            }
          }
        }
        const _argMapping = array._argMapping;
        const item = _argMapping.forEach((item, index) => {
          traverse(item, array[index]);
        });
        const items = [...array];
        array._callListeners.apply(items);
      });
    }
  };
  items[4] = entry4;
  return _createClass.default(AnimatedEvent, items);
})();
const AnimatedEvent_export = closure_7;

export { attachNativeEventImpl };
export { AnimatedEvent_export as AnimatedEvent };
