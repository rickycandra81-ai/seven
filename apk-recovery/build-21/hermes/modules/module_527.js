// Module ID: 527
// Function ID: 6729
// Dependencies: [74]

// Module 527
import react_native from "react-native" /* 74 */;

let name;

let NativeModules = react_native.NativeModules;
let NativeUnimoduleProxy;
if (NativeModules != null) {
  NativeUnimoduleProxy = NativeModules.NativeUnimoduleProxy;
}
const expo = global.expo;
let NativeModulesProxy;
if (expo != null) {
  const modules = expo.modules;
  if (modules != null) {
    NativeModulesProxy = modules.NativeModulesProxy;
  }
}
const modulesConstants = "modulesConstants";
const exportedMethods = "exportedMethods";
const obj2 = {};
if (NativeUnimoduleProxy) {
  if (NativeModulesProxy == null) {
    NativeModulesProxy = NativeUnimoduleProxy;
  }
  const _Object = Object;
  const keys = Object.keys(NativeModulesProxy.exportedMethods);
  let item = keys.forEach((item) => {
    NativeModules = item;
    let obj = NativeModulesProxy[modulesConstants][item];
    const tmp = obj2;
    if (!obj) {
      obj = {};
    }
    tmp[item] = obj;
    let arr = NativeModulesProxy[exportedMethods][item];
    item = arr.forEach((name) => {
      obj2[name][name.name] = function() {
        let num;
        const length = arguments.length;
        const arr = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          arr[num] = arguments[num];
        }
        let callMethod;
        if (NativeModulesProxy != null) {
          callMethod = NativeModulesProxy.callMethod;
        }
        if (callMethod) {
          return NativeModulesProxy.callMethod(name, name.name, arr);
        } else {
          const argumentsCount = name.argumentsCount;
          if (argumentsCount !== arr.length) {
            const _Error = Error;
            name = name.name;
            let str = "arguments";
            if (argumentsCount === 1) {
              str = "argument";
            }
            const _HermesInternal = HermesInternal;
            const prototype = _Error.prototype;
            const self = this;
            const self2 = this;
            const _Error1 = new _Error("Native method " + tmp6 + "." + name + " expects " + argumentsCount + " " + str + " but received " + arr.length);
            return reject(_Error1);
          } else {
            return NativeUnimoduleProxy.callMethod(name, tmp3, arr);
          }
        }
      };
    });
    const tmp3 = obj2[item];
    if (NativeModules.NativeModules.EXReactNativeEventEmitter) {
      tmp3.addListener = function() {
        let num;
        const length = arguments.length;
        const array = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          array[num] = arguments[num];
        }
        const EXReactNativeEventEmitter = item.NativeModules.EXReactNativeEventEmitter;
        const items = [item, ...array];
        return EXReactNativeEventEmitter.addProxiedListener.apply(items);
      };
      obj2[item].removeListeners = function() {
        let num;
        const length = arguments.length;
        const array = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          array[num] = arguments[num];
        }
        const EXReactNativeEventEmitter = item.NativeModules.EXReactNativeEventEmitter;
        const items = [item, ...array];
        return EXReactNativeEventEmitter.removeProxiedListeners.apply(items);
      };
    } else {
      tmp3.addListener = () => {

      };
      obj2[item].removeListeners = () => {

      };
    }
  });
} else {
  const _console = console;
  let str = "The \"EXNativeModulesProxy\" native module is not exported through NativeModules; verify that expo-modules-core's native code is linked properly";
  console.warn("The \"EXNativeModulesProxy\" native module is not exported through NativeModules; verify that expo-modules-core's native code is linked properly");
}

export default obj2;
