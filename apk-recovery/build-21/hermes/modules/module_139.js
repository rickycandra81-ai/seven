// Module ID: 139
// Function ID: 1862
// Dependencies: [140]
// Exports: createViewConfig

// Module 139
import module_140_mod from "module_140" /* 140 */;

let tmp3;
function composeIndexers(bubblingEventTypes, bubblingEventTypes2) {
  let obj = bubblingEventTypes;
  if (bubblingEventTypes != null) {
    let obj2;
    if (bubblingEventTypes2 != null) {
      obj2 = {};
      const merged = Object.assign(obj);
      const merged1 = Object.assign(bubblingEventTypes2);
    }
    return obj2;
  }
  if (obj == null) {
    obj = bubblingEventTypes2;
  }
  if (obj == null) {
    obj = {};
  }
  obj2 = obj;
}
let module_140 = module_140_mod;
if (!module_140) {
  let obj = { default: module_140 };
  tmp3 = obj;
} else {
  tmp3 = module_140;
}
module_140 = tmp3;

export function createViewConfig(uiViewClassName) {
  const obj = { uiViewClassName: uiViewClassName.uiViewClassName, Commands: {}, bubblingEventTypes: composeIndexers(module_140.default.bubblingEventTypes, uiViewClassName.bubblingEventTypes), directEventTypes: composeIndexers(module_140.default.directEventTypes, uiViewClassName.directEventTypes), validAttributes: composeIndexers(module_140.default.validAttributes, uiViewClassName.validAttributes) };
  return obj;
}
