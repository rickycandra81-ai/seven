// Module ID: 133
// Function ID: 1818
// Dependencies: [134, 130, 52, 60, 89, 136]

// Module 133
import _mod52 from "module_52" /* 52 */;
import _mod60 from "module_60" /* 60 */;
import get_Version from "get Version" /* 89 */;
import nullthrows2 from "nullthrows" /* 130 */;
import UIManager2 from "UIManager" /* 134 */;
import _mod136 from "module_136" /* 136 */;

function getConstants() {
  let constants;
  const tmp = c9;
  if (!tmp) {
    const _default = UIManager.default;
    constants = _default.getConstants();
    c9 = true;
  }
  return constants;
}
function getViewManagerConfig(c5) {
  if (closure_6[c5] === undefined) {
    if (UIManager.default.getConstantsForViewManager) {
      try {
        const _default = UIManager.default;
        closure_6[c5] = _default.getConstantsForViewManager(c5);
      } catch (tmp5) {
        const _console = console;
        console.error("NativeUIManager.getConstantsForViewManager('" + c5 + "') threw an exception.", tmp5);
        closure_6[c5] = null;
      }
    }
  }
  if (closure_6[c5]) {
    return closure_6[c5];
  } else if (global.nativeCallSyncHook) {
    if (UIManager.default.lazilyLoadView) {
      if (!set.has(c5)) {
        const tmp19 = nullthrows.default(UIManager.default.lazilyLoadView)(c5);
        set.add(c5);
        if (tmp19 != null) {
          if (tmp19.viewConfig != null) {
            getConstants()[c5] = tmp19.viewConfig;
            lazifyViewManagerConfig(c5);
          }
        }
      }
    }
    return closure_6[c5];
  } else {
    return closure_6[c5];
  }
}
function lazifyViewManagerConfig(c5) {
  const tmp = getConstants()[c5];
  let closure_0 = tmp;
  closure_6[c5] = tmp;
  if (tmp.Manager) {
    let obj = {
      get() {
          closure_0 = tmp;
          const obj = {};
          if (closure_1_3[closure_0.Manager]) {
            const _Object = Object;
            const keys = Object.keys(tmp);
            const item = keys.forEach((item) => {
              if (typeof closure_0[item] !== "function") {
                obj[item] = closure_0[item];
              }
            });
          }
          return obj;
        }
    };
    const tmp3 = closure_4(tmp, "Constants", obj);
    obj2 = {
      get() {
          closure_0 = tmp;
          const obj = {};
          let c2 = 0;
          if (closure_1_3[closure_0.Manager]) {
            const _Object = Object;
            const keys = Object.keys(tmp);
            const item = keys.forEach((item) => {
              if (typeof closure_0[item] === "function") {
                let closure_2 = tmp3 + 1;
                obj[item] = +closure_2;
              }
            });
          }
          return obj;
        }
    };
    closure_4(tmp, "Commands", obj2);
  }
}
const UIManager = _interopDefault(UIManager2);
const nullthrows = _interopDefault(nullthrows2);
let closure_3 = _mod52.default;
let closure_4 = _mod60.default;
let _default = get_Version.default;
let closure_5 = _mod136.default;
let closure_6 = {};
const set = new Set();
let closure_8 = {};
let c9 = false;
let obj2 = {};
const merged = Object.assign(UIManager.default);
obj2["createView"] = function createView(arg0, arg1, arg2, arg3) {
  const _default = UIManager.default;
  const view = _default.createView(arg0, arg1, arg2, arg3);
};
obj2["getConstants"] = function getConstants() {
  return getConstants();
};
obj2["getViewManagerConfig"] = function getViewManagerConfig(arg0) {
  return getViewManagerConfig(arg0);
};
obj2["hasViewManagerConfig"] = function hasViewManagerConfig(arg0) {
  return getViewManagerConfig(arg0) != null;
};
UIManager.default.getViewManagerConfig = obj2.getViewManagerConfig;
if (getConstants().ViewManagerNames) {
  const _default2 = UIManager.default;
  const ViewManagerNames = _default2.getConstants().ViewManagerNames;
  let item = ViewManagerNames.forEach((item) => {
    let closure_0 = item;
    const obj = {
      get() {
        return nullthrows.default(UIManager.default.getConstantsForViewManager)(closure_0);
      }
    };
    closure_4(UIManager.default, item, obj);
  });
}
if (!global.nativeCallSyncHook) {
  let _Object = Object;
  let keys = Object.keys(getConstants());
  const item1 = keys.forEach((item) => {
    let viewManagerConfig;
    let closure_0 = item;
    if (!closure_5.includes(item)) {
      if (!closure_6[item]) {
        closure_6[item] = getConstants()[item];
      }
      const obj = {
        get() {
            const combined = "Accessing view manager configs directly off UIManager via UIManager['" + closure_0 + "'] ";
            warn(combined + "is no longer supported. Use UIManager.getViewManagerConfig('" + closure_0 + "') instead.");
            return viewManagerConfig.getViewManagerConfig(closure_0);
          }
      };
      closure_4(UIManager.default, item, obj);
    }
  });
}

export default obj2;
