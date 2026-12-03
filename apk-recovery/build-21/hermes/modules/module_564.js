// Module ID: 564
// Function ID: 6895
// Dependencies: [523]
// Exports: getExpoGoProjectConfig, isRunningInExpoGo

// Module 564
import _mod523 from "module_523" /* 523 */;

try {
  let requireNativeModuleResult = _mod523.requireNativeModule("ExpoGo");
} catch (err) {
  requireNativeModuleResult = null;
}

export function isRunningInExpoGo() {
  return closure_0 != null;
}
export function getExpoGoProjectConfig() {
  let projectConfig;
  if (requireNativeModuleResult != null) {
    projectConfig = requireNativeModuleResult.projectConfig;
  }
  if (projectConfig == null) {
    projectConfig = null;
  }
  return projectConfig;
}
