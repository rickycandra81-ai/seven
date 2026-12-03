// Module ID: 269
// Function ID: 3746
// Dependencies: [156, 55, 220, 270, 103, 271, 239, 272]

// Module 269
import module_156 from "module_156" /* 156 */;

const require = globalThis.__r;

let obj;
if (!module_156) {
  obj = { default: module_156 };
  const obj2 = { default: module_156 };
} else {
  obj = module_156;
}
obj.default("Systrace", () => require("module_55"));
if (global.RN$Bridgeless !== true) {
  obj.default("JSTimers", () => require("module_220").default);
}
obj.default("RCTLog", () => require("invariant").default);
obj.default("RCTDeviceEventEmitter", () => require("module_103").default);
obj.default("RCTNativeAppEventEmitter", () => require("module_271").default);
obj.default("GlobalPerformanceLogger", () => require("module_239").default);
obj.default("HMRClient", () => require("module_272").default);
