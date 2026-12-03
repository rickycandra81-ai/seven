// Module ID: 129
// Function ID: 1775
// Dependencies: [60]
// Exports: getFabricUIManager

// Module 129
import module_60_mod from "module_60" /* 60 */;

let closure_2;

let tmp3;
function createProxyWithCachedProperties(nativeFabricUIManager, items) {
  let closure_0 = nativeFabricUIManager;
  let obj = Object.create(nativeFabricUIManager);
  function _loop(item10010) {
    obj = {
      get() {
        return item10010[item10010];
      }
    };
    obj.default(obj, item10010, obj);
  }
  for (const item10010 of items) {
    let _loopResult = _loop(item10010);
    continue;
  }
  return obj;
}
let module_60 = module_60_mod;
if (!module_60) {
  let obj = { default: module_60 };
  tmp3 = obj;
} else {
  tmp3 = module_60;
}
module_60 = tmp3;
let closure_3 = ["createNode", "cloneNode", "cloneNodeWithNewChildren", "cloneNodeWithNewProps", "cloneNodeWithNewChildrenAndProps", "createChildSet", "appendChild", "appendChildToSet", "completeRoot", "measure", "measureInWindow", "measureLayout", "configureNextLayoutAnimation", "sendAccessibilityEvent", "findShadowNodeByTag_DEPRECATED", "setNativeProps", "dispatchCommand", "compareDocumentPosition", "getBoundingClientRect", "unstable_DefaultEventPriority", "unstable_DiscreteEventPriority", "unstable_ContinuousEventPriority", "unstable_IdleEventPriority", "unstable_getCurrentEventPriority"];

export function getFabricUIManager() {
  if (closure_2 == null) {
    if (global.nativeFabricUIManager != null) {
      closure_2 = createProxyWithCachedProperties(global.nativeFabricUIManager, closure_3);
    }
  }
  return closure_2;
}
