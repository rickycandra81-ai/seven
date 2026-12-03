// Module ID: 529
// Function ID: 6743
// Name: react-native
// Dependencies: [74]
// Exports: ensureNativeModulesAreInstalled

// Module 529 (react-native)
import react_native from "react-native" /* 74 */;


export function ensureNativeModulesAreInstalled() {
  if (!globalThis.expo) {
    try {
      const TurboModuleRegistry = react_native.TurboModuleRegistry;
      const value = TurboModuleRegistry.get("ExpoModulesCore");
      if (value != null) {
        value.installModules();
      }
    } catch (tmp4) {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.error("Unable to install Expo modules: " + tmp4);
    }
  }
}
