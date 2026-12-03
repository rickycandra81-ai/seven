// Module ID: 232
// Function ID: 3287
// Name: dispatchTrustedEvent
// Dependencies: [168]
// Exports: dispatchTrustedEvent

// Module 232 (dispatchTrustedEvent)
import module_168 from "module_168" /* 168 */;

let closure_1 = Symbol("EventTarget[get the parent]");
let closure_2 = Symbol("EventTarget[dispatch]");

export const EVENT_TARGET_GET_THE_PARENT_KEY = closure_1;
export const INTERNAL_DISPATCH_METHOD_KEY = closure_2;
export function dispatchTrustedEvent(upload, _default1) {
  module_168.setIsTrusted(_default1, true);
  return upload[closure_2](_default1);
}
