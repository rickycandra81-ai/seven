// Module ID: 52
// Function ID: 1116
// Dependencies: [38, 53, 51, 60]

// Module 52
import _mod53 from "module_53" /* 53 */;
import _mod60 from "module_60" /* 60 */;
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import invariant from "invariant" /* 51 */;

let tmp4;
function genModule(global, index) {
  let closure_1;
  let closure_0 = index;
  if (global) {
    const defaultResult = _slicedToArray.default(global, 5);
    const first = defaultResult[0];
    _slicedToArray = tmp4;
    closure_2 = defaultResult[3];
    let closure_3 = defaultResult[4];
    let str = "RCT";
    let tmp5 = closure_3;
    let tmp6 = !first.startsWith("RCT");
    if (tmp6) {
      let str2 = "RK";
      tmp6 = !first.startsWith("RK");
    }
    tmp5(tmp6, `Module name prefixes should've been stripped by the native side but wasn't for ${obj}`);
    if (!defaultResult[1]) {
      if (!defaultResult[2]) {
        return { name: first };
      }
    }
    obj3 = {};
    if (defaultResult[2]) {
      const item = arr.forEach((item, index) => {
        const flag = closure_2 && arrayContains(closure_2, index) || false;
        const flag2 = closure_3 && arrayContains(closure_3, index) || false;
        let tmp6 = !flag;
        const tmp5 = closure_3;
        if (!tmp6) {
          tmp6 = !flag2;
        }
        tmp5(tmp6, "Cannot have a method that is both async and a sync hook");
        let str = "promise";
        if (!flag) {
          let str2 = "async";
          if (flag2) {
            str2 = "sync";
          }
          str = str2;
        }
        obj3[item] = genMethod(closure_0, index, str);
      });
    }
    let _Object = Object;
    const merged = Object.assign(obj3, tmp4);
    if (obj3.getConstants == null) {
      obj3.getConstants = () => {
        let frozen = closure_1;
        if (!frozen) {
          const _Object = Object;
          frozen = Object.freeze({});
        }
        return frozen;
      };
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("Unable to define method 'getConstants()' on NativeModule '" + first + "'. NativeModule '" + first + "' already has a constant or method called 'getConstants'. Please remove it.");
    }
    return { name: first, module: obj3 };
  } else {
    return null;
  }
}
function loadModule(arg0, index) {
  invariant(global.nativeRequireModuleConfig, "Can't lazily create module without nativeRequireModuleConfig");
  const tmp2 = genModule(global.nativeRequireModuleConfig(arg0), index);
  return tmp2 && tmp2.module;
}
function genMethod(arg0, arg1, type) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  let tmp = type === "promise" ? (function promiseMethodWrapper() {
    let num;
    const length = arguments.length;
    const array = new Array(length);
    for (let num = 0; num < length; num = num + 1) {
      array[num] = arguments[num];
    }
    const error = new Error();
    const promise = new Promise((substr, arg1) => {
      closure_1 = arg1;
      type.enqueueNativeCall(array, error, substr, (arg0) => substr(arg0), (arg0) => closure_1(updateErrorWithErrorData(arg0, closure_1)));
    });
    return promise;
  }) : (function nonPromiseMethodWrapper() {
    let num;
    const length = arguments.length;
    const arr = new Array(length);
    for (let num = 0; num < length; num = num + 1) {
      arr[num] = arguments[num];
    }
    let tmp = null;
    if (arr.length > 0) {
      tmp = arr[arr.length - 1];
    }
    let tmp2 = null;
    if (arr.length > 1) {
      tmp2 = arr[arr.length - 2];
    }
    if (typeof tmp2 === "function") {
      invariant(typeof tmp === "function", "Cannot have a non-function arg after a function arg.");
    }
    let tmp7 = null;
    if (typeof tmp === "function") {
      tmp7 = tmp;
    }
    let tmp8 = null;
    if (typeof tmp2 === "function") {
      tmp8 = tmp2;
    }
    const substr = arr.slice(0, arr.length - (tmp3 + tmp4));
    if (type === "sync") {
      return type.callNativeSyncHook(closure_0, closure_1, substr, tmp8, tmp7);
    } else {
      type.enqueueNativeCall(closure_0, closure_1, substr, tmp8, tmp7);
    }
  });
  tmp.type = type;
  return tmp;
}
function arrayContains(arr, arg1) {
  return arr.indexOf(arg1) !== -1;
}
function updateErrorWithErrorData(prototype, defaultResult) {
  let obj = prototype;
  const _Object = Object;
  if (!prototype) {
    obj = {};
  }
  return assign(defaultResult, obj);
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  const obj2 = { default: _slicedToArray };
  tmp4 = obj2;
} else {
  tmp4 = _slicedToArray;
}
_slicedToArray = tmp4;
let closure_2 = _mod53.default;
global.__fbGenNativeModule = genModule;
let obj3 = {};
let nativeModuleProxy = obj3;
if (global.nativeModuleProxy) {
  nativeModuleProxy = global.nativeModuleProxy;
  obj3 = nativeModuleProxy;
} else {
  const __fbBatchedBridgeConfig = global.__fbBatchedBridgeConfig;
  let str = "__fbBatchedBridgeConfig is not set, cannot invoke native modules";
  invariant(__fbBatchedBridgeConfig, "__fbBatchedBridgeConfig is not set, cannot invoke native modules");
  const num = 3;
  let closure_5 = _mod60.default;
  let arr = __fbBatchedBridgeConfig.remoteModuleConfig || [];
  let item = arr.forEach((item, index) => {
    let closure_0 = index;
    const tmp = genModule(item, index);
    const name = tmp;
    if (name) {
      if (tmp.module) {
        nativeModuleProxy[tmp.name] = tmp.module;
      } else {
        const obj = {
          get() {
                return loadModule(name.name, closure_0);
              }
        };
        closure_5(nativeModuleProxy, tmp.name, obj);
      }
    }
  });
}

export default obj3;
