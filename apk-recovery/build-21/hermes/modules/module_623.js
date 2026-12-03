// Module ID: 623
// Function ID: 7486
// Dependencies: [74, 624]

// Module 623
import "react-native";
import react_native from "react-native" /* 624 */;

let tmp4;
if (react_native.TurboModuleRegistry) {
  const TurboModuleRegistry = react_native.TurboModuleRegistry;
  let value = TurboModuleRegistry.get("PlatformLocalStorage");
  if (!value) {
    const TurboModuleRegistry2 = react_native.TurboModuleRegistry;
    value = TurboModuleRegistry2.get("RNC_AsyncSQLiteDBStorage");
  }
  if (!value) {
    const TurboModuleRegistry3 = react_native.TurboModuleRegistry;
    value = TurboModuleRegistry3.get("RNCAsyncStorage");
  }
  tmp4 = value;
} else {
  tmp4 = react_native.NativeModules.PlatformLocalStorage || react_native.NativeModules.RNC_AsyncSQLiteDBStorage || react_native.NativeModules.RNCAsyncStorage;
}
let tmp6 = tmp4;
if (!tmp6) {
  tmp6 = tmp4;
  if (react_native.shouldFallbackToLegacyNativeModule()) {
    if (react_native.TurboModuleRegistry) {
      const TurboModuleRegistry4 = react_native.TurboModuleRegistry;
      let value2 = TurboModuleRegistry4.get("AsyncSQLiteDBStorage");
      if (!value2) {
        const TurboModuleRegistry5 = react_native.TurboModuleRegistry;
        value2 = TurboModuleRegistry5.get("AsyncLocalStorage");
      }
      tmp6 = value2;
    } else {
      tmp6 = react_native.NativeModules.AsyncSQLiteDBStorage || react_native.NativeModules.AsyncLocalStorage;
    }
  }
}
let closure_0 = tmp6;

export default closure_0;
