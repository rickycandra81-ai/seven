// Module ID: 526
// Function ID: 6726
// Dependencies: [74, 527, 528, 529]
// Exports: requireNativeModule

// Module 526
import react_native_mod from "react-native" /* 74 */;
import module_527_mod from "module_527" /* 527 */;
import module_528 from "module_528" /* 528 */;
import react_native_mod2 from "react-native" /* 529 */;

let tmp3;
function requireOptionalNativeModule(ExpoUpdates) {
  const result = react_native.ensureNativeModulesAreInstalled();
  try {
    const _globalThis = globalThis;
    let tmp4;
    if (expo != null) {
      const modules = expo.modules;
      if (modules != null) {
        tmp4 = modules[ExpoUpdates];
      }
    }
    let tmp6 = tmp4;
    if (tmp4 == null) {
      tmp6 = module_527.default[ExpoUpdates];
    }
    let turboModuleToExpoProxy = tmp6;
    if (tmp6 == null) {
      const TurboModuleRegistry = react_native.TurboModuleRegistry;
      turboModuleToExpoProxy = module_528.createTurboModuleToExpoProxy(TurboModuleRegistry.get(ExpoUpdates), ExpoUpdates);
    }
    let tmp13 = turboModuleToExpoProxy;
    if (turboModuleToExpoProxy == null) {
      tmp13 = null;
    }
    return tmp13;
  } catch (tmp14) {
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.warn("An error occurred while requiring the '" + ExpoUpdates + "' module: " + tmp14.message);
    return null;
  }
}
let react_native = react_native_mod2;
let module_527 = module_527_mod;
if (!module_527) {
  tmp3 = { default: module_527 };
  const obj = { default: module_527 };
} else {
  tmp3 = module_527;
}
module_527 = tmp3;
react_native = react_native_mod2;

export function requireNativeModule(ExpoGo) {
  const tmp = requireOptionalNativeModule(ExpoGo);
  if (tmp) {
    return tmp;
  } else {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const error = new Error("Cannot find native module '" + ExpoGo + "'");
    throw error;
  }
}
export { requireOptionalNativeModule };
