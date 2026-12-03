// Module ID: 142
// Function ID: 1872
// Name: DynamicallyInjectedByGestureHandler
// Dependencies: [89]
// Exports: ConditionallyIgnoredEventHandlers, DynamicallyInjectedByGestureHandler, isIgnored

// Module 142 (DynamicallyInjectedByGestureHandler)
import get_Version from "get Version" /* 89 */;

const weakSet = new WeakSet();

export function DynamicallyInjectedByGestureHandler(arg0) {
  weakSet.add(arg0);
  return arg0;
}
export function ConditionallyIgnoredEventHandlers(arg0) {

}
export function isIgnored(obj) {
  if (typeof obj === "object") {
    if (obj != null) {
      return weakSet.has(obj);
    }
  }
  return false;
}
