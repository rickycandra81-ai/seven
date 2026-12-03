// Module ID: 542
// Function ID: 6786
// Name: react-native
// Dependencies: [529]
// Exports: registerWebModule

// Module 542 (react-native)
import react_native from "react-native" /* 529 */;


export function registerWebModule(name, arg1) {
  name = arg1;
  const result = react_native.ensureNativeModulesAreInstalled();
  if (arg1 == null) {
    name = name.name;
  }
  if (name) {
    let modules1;
    if (globalThis != null) {
      if (expo != null) {
        modules1 = expo.modules;
      }
    }
    if (!modules1) {
      const _globalThis = globalThis;
      globalThis.expo.modules = {};
    }
    const _globalThis2 = globalThis;
    const _globalThis3 = globalThis;
    if (globalThis.expo.modules[name]) {
      return modules[name];
    } else {
      const prototype2 = name.prototype;
      const self3 = this;
      const self4 = this;
      modules[name] = new name();
      const _globalThis4 = globalThis;
      const tmp5 = new name();
      return globalThis.expo.modules[name];
    }
  } else {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Web module implementation is missing a name - it is either not a class or has been minified. Pass the name as a second argument to the `registerWebModule` function.");
    throw error;
  }
}
