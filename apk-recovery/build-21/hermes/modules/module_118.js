// Module ID: 118
// Function ID: 1707
// Dependencies: [95, 82, 119, 87, 88, 124, 96, 125, 126, 127, 100, 128, 130]

// Module 118
import _mod82 from "module_82" /* 82 */;
import _mod87 from "module_87" /* 87 */;
import _mod88 from "module_88" /* 88 */;
import _mod96 from "module_96" /* 96 */;
import _mod100 from "module_100" /* 100 */;
import _mod119 from "module_119" /* 119 */;
import _mod124 from "module_124" /* 124 */;
import _mod125 from "module_125" /* 125 */;
import _mod126 from "module_126" /* 126 */;
import _mod127 from "module_127" /* 127 */;
import _mod128 from "module_128" /* 128 */;
import module_95_mod from "module_95" /* 95 */;
import nullthrows from "nullthrows" /* 130 */;

let tmp4;
function attachDefaultEventTypes(viewManagerConfig) {
  const constants = closure_11.getConstants();
  if (!constants.ViewManagerNames) {
    if (!constants.LazyViewManagersEnabled) {
      viewManagerConfig.bubblingEventTypes = merge(viewManagerConfig.bubblingEventTypes, constants.genericBubblingEventTypes);
      viewManagerConfig.directEventTypes = merge(viewManagerConfig.directEventTypes, constants.genericDirectEventTypes);
    }
  }
  merge(viewManagerConfig, nullthrows(closure_11.getDefaultEventTypes)());
}
function merge(bubblingEventTypes, genericBubblingEventTypes) {
  let tmp4;
  const tmp2 = genericBubblingEventTypes;
  if (tmp2) {
    if (bubblingEventTypes) {
      const keys = Object.keys();
      if (keys !== undefined) {
        let tmp6 = tmp4;
        while (keys[tmp] !== undefined) {
          tmp4 = tmp6;
          if (!genericBubblingEventTypes.hasOwnProperty(tmp7)) {
            continue;
          } else {
            let tmp8 = genericBubblingEventTypes[tmp7];
            let tmp9 = tmp8;
            if (bubblingEventTypes.hasOwnProperty(tmp7)) {
              let tmp10 = bubblingEventTypes[tmp7];
              tmp9 = tmp8;
              tmp6 = tmp10;
              if (typeof tmp8 === "object") {
                tmp9 = tmp8;
                tmp6 = tmp10;
                if (typeof tmp10 === "object") {
                  tmp9 = merge(tmp10, tmp8);
                  tmp6 = tmp10;
                }
              }
            }
            bubblingEventTypes[tmp7] = tmp9;
            tmp4 = tmp6;
            continue;
          }
          continue;
        }
      }
      return bubblingEventTypes;
    } else {
      return genericBubblingEventTypes;
    }
  } else {
    return bubblingEventTypes;
  }
}
function getDifferForType(arg0) {
  if ("CATransform3D" === arg0) {
    return closure_8;
  } else if ("CGPoint" === arg0) {
    return closure_9;
  } else if ("CGSize" === arg0) {
    return closure_10;
  } else if ("UIEdgeInsets" === arg0) {
    return closure_7;
  } else if ("Point" === arg0) {
    return closure_9;
  } else if ("EdgeInsets" === arg0) {
    return closure_7;
  } else {
    return null;
  }
}
function getProcessorForType(arg0) {
  if ("CGColor" !== arg0) {
    if ("UIColor" !== arg0) {
      if ("CGColorArray" !== arg0) {
        if ("UIColorArray" !== arg0) {
          if ("CGImage" !== arg0) {
            if ("UIImage" !== arg0) {
              if ("RCTImageSource" !== arg0) {
                if ("BoxShadowArray" === arg0) {
                  return module_95.default;
                } else if ("FilterArray" === arg0) {
                  return closure_6;
                } else if ("Color" === arg0) {
                  return closure_4;
                } else if ("ColorArray" === arg0) {
                  return closure_5;
                } else if ("Filter" === arg0) {
                  return closure_6;
                } else if ("BackgroundImage" === arg0) {
                  return closure_3;
                } else if ("ImageSource" === arg0) {
                  return closure_2;
                } else if ("BoxShadow" === arg0) {
                  return module_95.default;
                } else {
                  return null;
                }
              }
            }
          }
          return closure_2;
        }
      }
      return closure_5;
    }
  }
  return closure_4;
}
let module_95 = module_95_mod;
if (!module_95) {
  let obj2 = { default: module_95 };
  tmp4 = obj2;
} else {
  tmp4 = module_95;
}
module_95 = tmp4;
const style = _mod82.default;
let closure_2 = _mod119.default;
let closure_3 = _mod87.default;
let closure_4 = _mod88.default;
let closure_5 = _mod124.default;
let closure_6 = _mod96.default;
let closure_7 = _mod125.default;
let closure_8 = _mod126.default;
let closure_9 = _mod127.default;
let closure_10 = _mod100.default;
let closure_11 = _mod128.default;
function getNativeComponentAttributes(uiViewClassName) {
  let NativeProps;
  let baseModuleName;
  let baseModuleName1;
  let bubblingEventTypes;
  let directEventTypes;
  const viewManagerConfig = closure_11.getViewManagerConfig(uiViewClassName);
  if (viewManagerConfig == null) {
    return null;
  } else {
    ({ baseModuleName, bubblingEventTypes, directEventTypes, NativeProps } = viewManagerConfig);
    if (bubblingEventTypes == null) {
      bubblingEventTypes = {};
    }
    if (directEventTypes == null) {
      directEventTypes = {};
    }
    let tmp2 = directEventTypes;
    let tmp3 = bubblingEventTypes;
    let tmp4 = NativeProps;
    let tmp5 = bubblingEventTypes;
    let tmp6 = directEventTypes;
    let tmp7 = NativeProps;
    if (baseModuleName) {
      do {
        let viewManagerConfig1 = closure_11.getViewManagerConfig(baseModuleName);
        baseModuleName1 = null;
        let tmp14 = tmp3;
        let tmp15 = tmp2;
        let tmp16 = tmp4;
        if (viewManagerConfig1) {
          let obj = {};
          let merged = Object.assign(viewManagerConfig1.bubblingEventTypes);
          let merged1 = Object.assign(tmp10);
          let obj2 = {};
          let merged2 = Object.assign(viewManagerConfig1.directEventTypes);
          let merged3 = Object.assign(tmp11);
          let obj3 = {};
          let merged4 = Object.assign(viewManagerConfig1.NativeProps);
          let merged5 = Object.assign(tmp12);
          baseModuleName1 = viewManagerConfig1.baseModuleName;
          tmp14 = obj;
          tmp15 = obj2;
          tmp16 = obj3;
        }
        baseModuleName = baseModuleName1;
        tmp3 = tmp14;
        tmp2 = tmp15;
        tmp4 = tmp16;
        tmp5 = tmp14;
        tmp6 = tmp15;
        tmp7 = tmp16;
      } while (baseModuleName1);
    }
    const obj4 = { style };
    for (const key10049 in tmp7) {
      let obj7;
      let tmp39 = tmp7[key10049];
      let tmp41 = getDifferForType(tmp39);
      let tmp43 = getProcessorForType(tmp39);
      if (tmp41 == null) {
        let flag = true;
        if (tmp43 != null) {
          let obj5 = { process: tmp43 };
          flag = obj5;
        }
        obj7 = flag;
      } else if (tmp43 == null) {
        let obj6 = { diff: tmp41 };
        obj7 = obj6;
      } else {
        obj7 = { diff: tmp41, process: tmp43 };
      }
      obj4[key10049] = obj7;
      continue;
    }
    const _Object = Object;
    const obj8 = { uiViewClassName, validAttributes: obj4, bubblingEventTypes: tmp5, directEventTypes: tmp6 };
    const merged6 = Object.assign(viewManagerConfig, obj8);
    attachDefaultEventTypes(viewManagerConfig);
    return viewManagerConfig;
  }
}

export default getNativeComponentAttributes;
