// Module ID: 242
// Function ID: 3388
// Dependencies: [8, 9, 89, 103, 51]

// Module 242
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _mod103 from "module_103" /* 103 */;
import get_Version from "get Version" /* 89 */;

let c1;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_103 = _interopDefault(_mod103);
const invariant = _interopDefault(invariant2);
let closure_4 = (() => {
  class NativeEventEmitter {
    constructor(addListener) {
      NativeEventEmitter.default(this, NativeEventEmitter);
      let tmp3 = !(!addListener);
      if (tmp3) {
        tmp3 = typeof addListener.addListener === "function";
      }
      let tmp5 = !(!addListener);
      if (tmp5) {
        tmp5 = typeof addListener.removeListeners === "function";
      }
      if (addListener) {
        if (tmp3) {
          if (tmp5) {
            this._nativeModule = addListener;
          }
        }
      }
      if (addListener != null) {
        if (!tmp3) {
          const _console = console;
          console.warn("`new NativeEventEmitter()` was called with a non-null argument without the required `addListener` method.");
        }
        if (!tmp5) {
          const _console2 = console;
          console.warn("`new NativeEventEmitter()` was called with a non-null argument without the required `removeListeners` method.");
        }
      }
    }
  }
  const entry = {
    key: "addListener",
    value: function addListener(arg0, arg1, arg2) {
      const self = this;
      let _nativeModule = this._nativeModule;
      if (_nativeModule != null) {
        _nativeModule.addListener(arg0);
      }
      const _default = module_103.default;
      let closure_1 = _default.addListener(arg0, arg1, arg2);
      return {
        remove() {
          if (c1 != null) {
            const _nativeModule = self._nativeModule;
            if (_nativeModule != null) {
              _nativeModule.removeListeners(1);
            }
            c1.remove();
            c1 = null;
          }
        }
      };
    }
  };
  let items = [entry, , , ];
  const entry1 = {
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
      const items = [arg0, ..._Array1];
      const _default = module_103.default;
      _default.emit.apply(items);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "removeAllListeners",
    value: function removeAllListeners(arg0) {
      const self = this;
      invariant.default(arg0 != null, "`NativeEventEmitter.removeAllListener()` requires a non-null argument.");
      const _nativeModule = this._nativeModule;
      if (_nativeModule != null) {
        _nativeModule.removeListeners(self.listenerCount(arg0));
      }
      const _default = module_103.default;
      _default.removeAllListeners(arg0);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "listenerCount",
    value: function listenerCount(arg0) {
      const _default = module_103.default;
      return _default.listenerCount(arg0);
    }
  };
  items[3] = entry3;
  return _createClass.default(NativeEventEmitter, items);
})();

export default closure_4;
