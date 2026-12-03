// Module ID: 624
// Function ID: 7488
// Name: react-native
// Dependencies: [74]
// Exports: shouldFallbackToLegacyNativeModule

// Module 624 (react-native)
import react_native from "react-native" /* 74 */;


export function shouldFallbackToLegacyNativeModule() {
  const NativeUnimoduleProxy = react_native.NativeModules.NativeUnimoduleProxy;
  let ExponentConstants;
  if (NativeUnimoduleProxy != null) {
    const modulesConstants = NativeUnimoduleProxy.modulesConstants;
    if (modulesConstants != null) {
      ExponentConstants = modulesConstants.ExponentConstants;
    }
  }
  if (ExponentConstants) {
    const tmp2 = ExponentConstants.appOwnership && !ExponentConstants.executionEnvironment;
    if (!tmp2) {
      const items = ["storeClient", "standalone"];
    }
    return true;
  }
  return false;
}
