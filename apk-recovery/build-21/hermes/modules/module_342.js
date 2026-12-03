// Module ID: 342
// Function ID: 4960
// Dependencies: [8, 9, 108, 109, 323, 83, 343]

// Module 342
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod83 from "module_83" /* 83 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod343 from "module_343" /* 343 */;

let closure_6;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_83 = _interopNamespace(_mod83);
const module_343 = _interopDefault(_mod343);
let c6 = 1;
const field = _classPrivateFieldKey.default("nativeID");
const field2 = _classPrivateFieldKey.default("onEnd");
const field3 = _classPrivateFieldKey.default("useNativeDriver");
let closure_10 = (() => {
  class Animation {
    constructor(isInteraction) {
      let iterations;
      const self = this;
      Animation.default(this, Animation);
      Object.defineProperty(this, closure_1_7, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_8, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_9, { writable: true, value: undefined });
      const _default = getnativeEventEmitter.default;
      const defaultResult1 = _classPrivateFieldBase.default(this, closure_1_9);
      defaultResult1[closure_1_9] = _default.shouldUseNativeDriver(isInteraction);
      this.__active = false;
      isInteraction = isInteraction.isInteraction;
      if (isInteraction == null) {
        isInteraction = !_classPrivateFieldBase.default(self, closure_1_9)[closure_1_9];
      }
      self.__isInteraction = isInteraction;
      ({ isLooping: self.__isLooping, iterations } = isInteraction);
      if (iterations == null) {
        iterations = 1;
      }
      self.__iterations = iterations;
    }
  }
  const entry = {
    key: "start",
    value: function start(arg0, arg1, arg2, arg3, __isNative) {
      const self = this;
      if (!_classPrivateFieldBase.default(this, closure_1_9)[closure_1_9]) {
        if (__isNative.__isNative === true) {
          const _Error = Error;
          const self2 = this;
          const self3 = this;
          const error = new Error("Attempting to run JS driven animation on animated node that has been moved to \"native\" earlier by starting an animation with `useNativeDriver: true`");
          throw error;
        }
      }
      _classPrivateFieldBase.default(self, closure_1_8)[closure_1_8] = arg2;
      self.__active = true;
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "stop",
    value: function stop() {
      const self = this;
      if (_classPrivateFieldBase.default(this, closure_1_7)[closure_1_7] != null) {
        const tmp13 = _classPrivateFieldBase.default(self, closure_1_7)[closure_1_7];
        const _HermesInternal = HermesInternal;
        const combined = "" + tmp13 + ":stopAnimation";
        try {
          const API = getnativeEventEmitter.default.API;
          const result = API.setWaitingForIdentifier(combined);
          const API2 = getnativeEventEmitter.default.API;
          API2.stopAnimation(tmp13);
          const API3 = getnativeEventEmitter.default.API;
          const result1 = API3.unsetWaitingForIdentifier(combined);
        } catch (tmp8) {
          const API4 = getnativeEventEmitter.default.API;
          const result2 = API4.unsetWaitingForIdentifier(combined);
          throw tmp8;
        }
      }
      self.__active = false;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getNativeAnimationConfig",
    value: function __getNativeAnimationConfig() {
      const error = new Error("This animation type cannot be offloaded to native");
      throw error;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__findAnimatedPropsNodes",
    value: function __findAnimatedPropsNodes(item10011) {
      const self = this;
      const items = [];
      if (item10011 instanceof module_343.default) {
        items.push(item10011);
        return items;
      } else {
        const __getChildrenResult = item10011.__getChildren();
        for (const item10011 of __getChildrenResult) {
          let push = items.push;
          let items1 = [];
          let arraySpreadResult = HermesBuiltin.arraySpread(items1, self.__findAnimatedPropsNodes(item10011), 0);
          let applyResult = HermesBuiltin.apply(push, items1, items);
          continue;
        }
        return items;
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__startAnimationIfNative",
    value: function __startAnimationIfNative(__makeNative) {
      const self = this;
      if (_classPrivateFieldBase.default(this, closure_1_9)[closure_1_9]) {
        const tmp2 = globalThis;
        const _HermesInternal = HermesInternal;
        const combined = "" + closure_6 + ":startAnimation";
        closure_6 = closure_6 + 1;
        const API = getnativeEventEmitter.default.API;
        let result = API.setWaitingForIdentifier(combined);
        const tmp4 = combined;
        try {
          let result1 = self.__getNativeAnimationConfig();
          __makeNative.__makeNative(result1.platformConfig);
          const _default = getnativeEventEmitter.default;
          const defaultResult = _classPrivateFieldBase.default(self, closure_1_7);
          defaultResult[closure_1_7] = _default.generateNewAnimationId();
          const API2 = getnativeEventEmitter.default.API;
          const startAnimatingNode = API2.startAnimatingNode;
          startAnimatingNode(_classPrivateFieldBase.default(self, closure_1_7)[closure_1_7], __makeNative.__getNativeTag(), result1, (value) => {
            self.__notifyAnimationEnd(value);
            value = value.value;
            if (value != null) {
              const result = __makeNative.__onAnimatedValueUpdateReceived(value, tmp2);
              const result1 = self.__findAnimatedPropsNodes(__makeNative);
              const item = result1.forEach((update) => update.update());
            }
          });
          const API3 = getnativeEventEmitter.default.API;
          const result2 = API3.unsetWaitingForIdentifier(tmp4);
          return true;
        } catch (tmp21) {
          const API4 = getnativeEventEmitter.default.API;
          const result3 = API4.unsetWaitingForIdentifier(combined);
          throw tmp21;
        }
      } else {
        return false;
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__notifyAnimationEnd",
    value: function __notifyAnimationEnd(value) {
      const tmp = _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
      if (tmp != null) {
        _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8] = null;
        tmp(value);
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getDebugID",
    value: function __getDebugID() {

    }
  };
  items[6] = entry6;
  return _createClass.default(Animation, items);
})();

export default closure_10;
