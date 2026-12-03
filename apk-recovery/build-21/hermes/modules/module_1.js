// Module ID: 1
// Function ID: 595
// Dependencies: [2, 566, 567, 564, 523, 568]

// Module 1
import module_2 from "module_2" /* 2 */;
import module_566 from "disableErrorHandling" /* 566 */;
import module_567_mod from "module_567" /* 567 */;
import module_564 from "module_564" /* 564 */;
import module_523 from "module_523" /* 523 */;
import module_568 from "module_568" /* 568 */;

let tmp19;
let module_567 = module_567_mod;
if (!module_567) {
  tmp19 = { default: module_567 };
  const obj16 = { default: module_567 };
} else {
  tmp19 = module_567;
}
module_567 = tmp19;

export const disableErrorHandling = module_566.disableErrorHandling;
export const registerRootComponent = module_567.default;
export const isRunningInExpoGo = module_564.isRunningInExpoGo;
export const getExpoGoProjectConfig = module_564.getExpoGoProjectConfig;
export const EventEmitter = module_523.EventEmitter;
export const SharedObject = module_523.SharedObject;
export const SharedRef = module_523.SharedRef;
export const NativeModule = module_523.NativeModule;
export const requireNativeModule = module_523.requireNativeModule;
export const requireOptionalNativeModule = module_523.requireOptionalNativeModule;
export const requireNativeView = module_523.requireNativeViewManager;
export const registerWebModule = module_523.registerWebModule;
export const reloadAppAsync = module_523.reloadAppAsync;
export const useEvent = module_568.useEvent;
export const useEventListener = module_568.useEventListener;
