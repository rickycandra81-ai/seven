// Module ID: 128
// Function ID: 1766
// Dependencies: [129, 130, 131, 133]

// Module 128
import _mod131 from "module_131" /* 131 */;
import _mod133 from "module_133" /* 133 */;
import module_129_mod from "module_129" /* 129 */;
import nullthrows_mod from "nullthrows" /* 130 */;

let _default;
let tmp4;
function isFabricReactTag(c5) {
  return c5 % 2 === 0;
}
let module_129 = module_129_mod;
let nullthrows = nullthrows_mod;
if (!nullthrows) {
  tmp4 = { default: nullthrows };
  const obj2 = { default: nullthrows };
} else {
  tmp4 = nullthrows;
}
nullthrows = tmp4;
if (global.RN$Bridgeless === true) {
  _default = _mod131.default;
} else {
  _default = _mod133.default;
}
const obj3 = {};
const merged = Object.assign(_default);
obj3["measure"] = function measure(c5, fn) {
  if (isFabricReactTag(c5)) {
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result) {
      defaultResult.measure(result, fn);
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("measure cannot find view with tag #" + c5);
      fn();
    }
  } else {
    _default.measure(c5, fn);
  }
};
obj3["measureInWindow"] = function measureInWindow(c5, fn) {
  if (isFabricReactTag(c5)) {
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result) {
      defaultResult.measureInWindow(result, fn);
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("measure cannot find view with tag #" + c5);
      fn();
    }
  } else {
    _default.measureInWindow(c5, fn);
  }
};
obj3["measureLayout"] = function measureLayout(c5, arg1, arg2, arg3) {
  if (isFabricReactTag(c5)) {
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    const result1 = defaultResult.findShadowNodeByTag_DEPRECATED(arg1);
    if (result) {
      if (result1) {
        defaultResult.measureLayout(result, result1, arg2, arg3);
      }
    }
  } else {
    _default.measureLayout(c5, arg1, arg2, arg3);
  }
};
obj3["measureLayoutRelativeToParent"] = function measureLayoutRelativeToParent(c5, arg1, arg2) {
  let closure_0;
  module_129 = arg2;
  if (isFabricReactTag(c5)) {
    const _console = console;
    console.warn("RCTUIManager.measureLayoutRelativeToParent method is deprecated and it will not be implemented in newer versions of RN (Fabric) - T47686450");
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result) {
      defaultResult.measure(result, (arg0, arg1, arg2, arg3, arg4, arg5) => {
        closure_0(arg0, arg1, arg2, arg3);
      });
    }
  } else {
    const result1 = _default.measureLayoutRelativeToParent(c5, arg1, arg2);
  }
};
obj3["dispatchViewManagerCommand"] = function dispatchViewManagerCommand(c5, c52, items) {
  if (typeof c5 !== "number") {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("dispatchViewManagerCommand: found null reactTag");
    throw error;
  } else if (isFabricReactTag(c5)) {
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result) {
      const _HermesInternal = HermesInternal;
      defaultResult.dispatchCommand(result, "" + c5, items);
    }
  } else {
    const result1 = _default.dispatchViewManagerCommand(c5, c5, items);
  }
};

export default obj3;
