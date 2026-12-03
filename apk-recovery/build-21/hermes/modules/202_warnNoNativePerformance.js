// Module ID: 202
// Function ID: 2908
// Name: warnNoNativePerformance
// Dependencies: [58]
// Exports: warnNoNativePerformance

// Module 202 (warnNoNativePerformance)
import module_58_mod from "module_58" /* 58 */;

let tmp3;
let module_58 = module_58_mod;
if (!module_58) {
  tmp3 = { default: module_58 };
  const obj = { default: module_58 };
} else {
  tmp3 = module_58;
}
module_58 = tmp3;

export function warnNoNativePerformance() {
  module_58.default("missing-native-performance", "Missing native implementation of Performance");
}
