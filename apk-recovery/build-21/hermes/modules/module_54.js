// Module ID: 54
// Function ID: 1134
// Dependencies: [8, 9, 55, 56, 57, 58, 59, 51]

// Module 54
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod56 from "module_56" /* 56 */;
import invariant2 from "invariant" /* 57 */;
import _mod58 from "module_58" /* 58 */;
import _mod59 from "module_59" /* 59 */;
import module_55 from "module_55" /* 55 */;
import invariant from "invariant" /* 51 */;

let c1;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
_mod56.default;
let closure_4 = invariant2.default;
_mod58.default;
let closure_5 = _mod59.default;
let closure_7 = (() => {
  class MessageQueue {
    constructor() {
      _classCallCheck.default(this, MessageQueue);
      this._lazyCallableModules = {};
      const items = [[], [], [], 0];
      this._queue = items;
      this._successCallbacks = new Map();
      new Map();
      this._failureCallbacks = new Map();
      this._callID = 0;
      this._lastFlush = 0;
      new Map();
      this._eventLoopStartTime = Date.now();
      this._reactNativeMicrotasksCallback = null;
      const callFunctionReturnFlushedQueue = this.callFunctionReturnFlushedQueue;
      this.callFunctionReturnFlushedQueue = callFunctionReturnFlushedQueue.bind(this);
      const flushedQueue = this.flushedQueue;
      this.flushedQueue = flushedQueue.bind(this);
      const invokeCallbackAndReturnFlushedQueue = this.invokeCallbackAndReturnFlushedQueue;
      this.invokeCallbackAndReturnFlushedQueue = invokeCallbackAndReturnFlushedQueue.bind(this);
    }
  }
  const entry = {
    key: "callFunctionReturnFlushedQueue",
    value: function callFunctionReturnFlushedQueue(arg0, arg1, arg2) {
      const self = this;
      let closure_1 = arg0;
      let closure_2 = arg1;
      let closure_3 = arg2;
      this.__guard(() => {
        self.__callFunction(closure_1, closure_2, closure_3);
      });
      return this.flushedQueue();
    }
  };
  let items = [entry, , , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "invokeCallbackAndReturnFlushedQueue",
    value: function invokeCallbackAndReturnFlushedQueue(arg0, arg1) {
      const self = this;
      let closure_1 = arg0;
      let closure_2 = arg1;
      this.__guard(() => {
        self.__invokeCallback(closure_1, closure_2);
      });
      return this.flushedQueue();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "flushedQueue",
    value: function flushedQueue() {
      const self = this;
      this.__guard(() => {
        const result = self.__callReactNativeMicrotasks();
      });
      const _queue = this._queue;
      const items = [[], [], [], this._callID];
      this._queue = items;
      let tmp2 = null;
      if (_queue[0].length) {
        tmp2 = _queue;
      }
      return tmp2;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "getEventLoopRunningTime",
    value: function getEventLoopRunningTime() {
      return Date.now() - this._eventLoopStartTime;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "registerCallableModule",
    value: function registerCallableModule(ReactFabric, module_189) {
      let closure_0 = module_189;
      this._lazyCallableModules[ReactFabric] = () => closure_0;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "registerLazyCallableModule",
    value: function registerLazyCallableModule(ReactFabric, fn) {
      let closure_1 = fn;
      this._lazyCallableModules[ReactFabric] = () => {
        let closure_0;
        const tmp = c1;
        if (tmp) {
          closure_0 = c1();
          c1 = null;
        }
        return closure_0;
      };
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "getCallableModule",
    value: function getCallableModule(module) {
      let tmpResult = null;
      if (this._lazyCallableModules[module]) {
        tmpResult = tmp();
      }
      return tmpResult;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "callNativeSyncHook",
    value: function callNativeSyncHook(array, error, substr, arr, arr2) {
      this.processCallbacks(array, error, substr, arr, arr2);
      return MessageQueue.nativeCallSyncHook(array, error, substr);
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "processCallbacks",
    value: function processCallbacks(array, error, arr, arr2, arr22) {
      const self = this;
      if (arr) {
        if (arr) {
          arr.push(self._callID << 1);
        }
        if (arr2) {
          arr.push(self._callID << 1 | 1);
        }
        const _successCallbacks = self._successCallbacks;
        const result = _successCallbacks.set(self._callID, arr2);
        const _failureCallbacks = self._failureCallbacks;
        const result1 = _failureCallbacks.set(self._callID, arr);
      }
      self._callID = self._callID + 1;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "enqueueNativeCall",
    value: function enqueueNativeCall(array, error, substr, arr, arr2) {
      const self = this;
      this.processCallbacks(array, error, substr, arr, arr2);
      const first = this._queue[0];
      first.push(array);
      arr2 = this._queue[1];
      arr2.push(error);
      const arr3 = this._queue[2];
      arr3.push(substr);
      const timestamp = Date.now();
      if (MessageQueue.nativeFlushQueueImmediate) {
        if (timestamp - self._lastFlush >= 5) {
          const items = [[], [], [], self._callID];
          self._queue = items;
          self._lastFlush = timestamp;
          const result = MessageQueue.nativeFlushQueueImmediate(self._queue);
        }
      }
      module_55.counterEvent("pending_js_to_native_queue", self._queue[0].length);
      if (self.__spy) {
        const obj = { type: 1, module: "" + array, method: error, args: substr };
        self.__spy(obj);
      }
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "createDebugLookup",
    value: function createDebugLookup(arg0, arg1, arg2) {

    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "setReactNativeMicrotasksCallback",
    value: function setReactNativeMicrotasksCallback(callReactNativeMicrotasks) {
      this._reactNativeMicrotasksCallback = callReactNativeMicrotasks;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "__guard",
    value: function __guard(fn) {
      if (this.__shouldPauseOnThrow()) {
        fn();
      } else {
        try {
          fn();
        } catch (tmp3) {
          closure_1_5.reportFatalError(tmp3);
        }
      }
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "__shouldPauseOnThrow",
    value: function __shouldPauseOnThrow() {
      let tmp = typeof globalThis.DebuggerInternal !== "undefined";
      if (tmp) {
        tmp = globalThis.DebuggerInternal.shouldPauseOnThrow === true;
      }
      return tmp;
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "__callReactNativeMicrotasks",
    value: function __callReactNativeMicrotasks() {
      const self = this;
      module_55.beginEvent("JSTimers.callReactNativeMicrotasks()");
      try {
        if (self._reactNativeMicrotasksCallback != null) {
          const result = self._reactNativeMicrotasksCallback();
        }
        module_55.endEvent();
      } catch (tmp6) {
        module_55.endEvent();
        throw tmp6;
      }
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "__callFunction",
    value: function __callFunction(module, method, args) {
      const self = this;
      this._lastFlush = Date.now();
      this._eventLoopStartTime = this._lastFlush;
      const beginEvent = module_55.beginEvent;
      if (this.__spy) {
        const _HermesInternal2 = HermesInternal;
        beginEvent("" + module + "." + method + "(" + closure_1_4(args) + ")");
      } else {
        const _HermesInternal = HermesInternal;
        beginEvent("" + module + "." + method + "(...)");
      }
      try {
        if (self.__spy) {
          const obj = { type: 0, module, method, args };
          self.__spy(obj);
        }
        const callableModule = self.getCallableModule(module);
        if (!callableModule) {
          const _Object = Object;
          const keys = Object.keys(self._lazyCallableModules);
          const joined = keys.join(", ");
          let str9 = "false";
          if (MessageQueue.RN$Bridgeless === true) {
            str9 = "true";
          }
          const _HermesInternal3 = HermesInternal;
          invariant(false, "Failed to call into JavaScript module method " + module + "." + method + "(). Module has not been registered as callable. Bridgeless Mode: " + str9 + ". Registered callable JavaScript modules (n = " + keys.length + "): " + joined + ".\n          A frequent cause of the error is that the application entry file path is incorrect. This can also happen when the JS bundle is corrupt or there is an early initialization error when loading React Native.");
        }
        if (!callableModule[method]) {
          const _HermesInternal4 = HermesInternal;
          invariant(false, "Failed to call into JavaScript module method " + module + "." + method + "(). Module exists, but the method is undefined.");
        }
        const obj2 = callableModule[method];
        obj2.apply(callableModule, args);
        module_55.endEvent();
      } catch (tmp36) {
        module_55.endEvent();
        throw tmp36;
      }
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "__invokeCallback",
    value: function __invokeCallback(arg0, arg1) {
      let value;
      const self = this;
      this._lastFlush = Date.now();
      this._eventLoopStartTime = this._lastFlush;
      if (arg0 & 1) {
        const _successCallbacks = self._successCallbacks;
        value = _successCallbacks.get(tmp2);
      } else {
        const _failureCallbacks = self._failureCallbacks;
        value = _failureCallbacks.get(tmp2);
      }
      if (value) {
        const _successCallbacks2 = self._successCallbacks;
        _successCallbacks2.delete(arg0 >>> 1);
        const _failureCallbacks2 = self._failureCallbacks;
        _failureCallbacks2.delete(arg0 >>> 1);
        const items = [];
        HermesBuiltin.arraySpread(items, arg1, 0);
        HermesBuiltin.apply(value, items, undefined);
      }
    }
  };
  items[16] = entry16;
  const entry17 = {
    key: "spy",
    value: function spy(__spy) {
      if (__spy === true) {
        MessageQueue.prototype.__spy = (type) => {
          let str = "JS->N";
          const _console = console;
          if (type.type === 0) {
            str = "N->JS";
          }
          let str2 = "";
          const combined = "" + str + " : ";
          if (type.module != null) {
            str2 = `${type.module}.`;
          }
          const sum = combined + "" + str2 + type.method;
          log(sum + "(" + JSON.stringify(type.args) + ")");
        };
      } else if (__spy === false) {
        MessageQueue.prototype.__spy = null;
      } else {
        MessageQueue.prototype.__spy = __spy;
      }
    }
  };
  const items1 = [entry17];
  return _createClass.default(MessageQueue, items, items1);
})();

export default closure_7;
