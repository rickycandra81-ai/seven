// Module ID: 339
// Function ID: 4902
// Dependencies: [8, 9, 108, 109, 323, 51]

// Module 339
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;

let closure_5;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const invariant = _interopDefault(invariant2);
let c5 = 1;
function _assertNativeAnimatedModule() {
  const _default = get_nativeEventEmitter.default;
  const result = _default.assertNativeAnimatedModule();
  let c6 = null;
}
const field = _classPrivateFieldKey.default("listeners");
let closure_8 = (() => {
  class AnimatedNode {
    constructor(arg0) {
      AnimatedNode.default(this, AnimatedNode);
      Object.defineProperty(this, closure_1_7, { writable: true, value: undefined });
      this._platformConfig = undefined;
      this.__isNative = false;
      this.__nativeTag = undefined;
      this.__debugID = undefined;
      const defaultResult1 = _classPrivateFieldBase.default(this, closure_1_7);
      defaultResult1[closure_1_7] = new Map();
      new Map();
    }
  }
  const entry = {
    key: "__attach",
    value: function __attach() {

    }
  };
  const items = [entry, , , , , , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "__detach",
    value: function __detach() {
      const self = this;
      this.removeAllListeners();
      if (this.__isNative) {
        if (self.__nativeTag != null) {
          const API = closure_1_3.default.API;
          API.dropAnimatedNode(self.__nativeTag);
          self.__nativeTag = undefined;
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getValue",
    value: function __getValue() {

    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__getAnimatedValue",
    value: function __getAnimatedValue() {
      return this.__getValue();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__addChild",
    value: function __addChild(arg0) {

    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__removeChild",
    value: function __removeChild(arg0) {

    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getChildren",
    value: function __getChildren() {
      return [];
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "__makeNative",
    value: function __makeNative(_platformConfig) {
      invariant.default(this.__isNative, "This node cannot be made a \"native\" animated node");
      this._platformConfig = _platformConfig;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "addListener",
    value: function addListener(arg0) {
      closure_5 = tmp + 1;
      const StringResult = String(+closure_5);
      const obj = _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
      const result = obj.set(StringResult, arg0);
      return StringResult;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "removeListener",
    value: function removeListener(arg0) {
      const obj = _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
      obj.delete(arg0);
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "removeAllListeners",
    value: function removeAllListeners() {
      const obj = _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
      obj.clear();
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "hasListeners",
    value: function hasListeners() {
      return _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7].size > 0;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "__onAnimatedValueUpdateReceived",
    value: function __onAnimatedValueUpdateReceived(arg0, arg1) {
      this.__callListeners(arg0 + arg1);
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "__callListeners",
    value: function __callListeners(value) {
      const obj = { value };
      const arr = _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
      const item = arr.forEach((fn) => {
        fn(obj);
      });
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "__getNativeTag",
    value: function __getNativeTag() {
      const self = this;
      let __nativeTag = this.__nativeTag;
      if (__nativeTag == null) {
        if (_assertNativeAnimatedModule != null) {
          tmp9();
        }
        invariant.default(self.__isNative, "Attempt to get native tag from node not marked as \"native\"");
        const _default = closure_1_3.default;
        const newNodeTag = _default.generateNewNodeTag();
        self.__nativeTag = newNodeTag;
        const __getNativeConfigResult = self.__getNativeConfig();
        if (self._platformConfig) {
          __getNativeConfigResult.platformConfig = self._platformConfig;
        }
        const API = closure_1_3.default.API;
        const animatedNode = API.createAnimatedNode(newNodeTag, __getNativeConfigResult);
        __nativeTag = newNodeTag;
      }
      return __nativeTag;
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      const error = new Error("This JS animated node type cannot be used as native animated node");
      throw error;
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "__getPlatformConfig",
    value: function __getPlatformConfig() {
      return this._platformConfig;
    }
  };
  items[16] = entry16;
  const entry17 = {
    key: "__setPlatformConfig",
    value: function __setPlatformConfig(_platformConfig) {
      this._platformConfig = _platformConfig;
    }
  };
  items[17] = entry17;
  const entry18 = {
    key: "toJSON",
    value: function toJSON() {
      return this.__getValue();
    }
  };
  items[18] = entry18;
  const entry19 = {
    key: "__getDebugID",
    value: function __getDebugID() {

    }
  };
  items[19] = entry19;
  return _createClass.default(AnimatedNode, items);
})();

export default closure_8;
