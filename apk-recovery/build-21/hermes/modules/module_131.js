// Module ID: 131
// Function ID: 1782
// Dependencies: [132, 60, 89, 129, 130]

// Module 131
import _mod60 from "module_60" /* 60 */;
import nullthrows2 from "nullthrows" /* 130 */;
import unstable_hasComponent from "unstable_hasComponent" /* 132 */;
import get_Version from "get Version" /* 89 */;
import module_129 from "module_129" /* 129 */;

let closure_6;
let closure_7;
function raiseSoftError(clearJSResponder, c5) {
  const _console = console;
  let str = "";
  const combined = "[ReactNative Architecture][JS] '" + clearJSResponder + "' is not available in the new React Native architecture.";
  if (c5) {
    const _HermesInternal = HermesInternal;
    str = " " + c5;
  }
  error(combined + str);
}
let module_60 = _interopDefault(_mod60);
const nullthrows = _interopDefault(nullthrows2);
const RN$LegacyInterop_UIManager_getConstants = global.RN$LegacyInterop_UIManager_getConstants;
const tmp4 = (() => {
  let c0 = false;
  let closure_1 = {};
  return () => {
    const tmp = c0;
    if (!tmp) {
      closure_1 = nullthrows.default(RN$LegacyInterop_UIManager_getConstants)();
      c0 = true;
    }
    return closure_1;
  };
})();
let closure_5 = tmp4;
({ RN$LegacyInterop_UIManager_getConstantsForViewManager: closure_6, RN$LegacyInterop_UIManager_getDefaultEventTypes: closure_7 } = global);
let closure_8 = (() => {
  let c0 = false;
  let c1 = null;
  return () => {
    let closure_1;
    const tmp = c0;
    if (!tmp) {
      closure_1 = nullthrows.default(closure_1_7)();
      c0 = true;
    }
    return closure_1;
  };
})();
const obj5 = {};
const obj2 = {
  measure(arg0, arg1) {
    raiseSoftError("measure");
  },
  measureInWindow(arg0, arg1) {
    raiseSoftError("measureInWindow");
  },
  measureLayout(arg0, arg1, arg2, arg3) {
    raiseSoftError("measureLayout");
  },
  measureLayoutRelativeToParent(arg0, arg1, arg2) {
    raiseSoftError("measureLayoutRelativeToParent");
  },
  dispatchViewManagerCommand(arg0, arg1, arg2) {
    raiseSoftError("dispatchViewManagerCommand");
  }
};
const obj3 = {
  createView(arg0, arg1, arg2, arg3) {
    raiseSoftError("createView");
  },
  updateView(_nativeTag, uiViewClassName, arg2) {
    raiseSoftError("updateView");
  },
  setChildren(_nativeTag, items) {
    raiseSoftError("setChildren");
  },
  manageChildren(_nativeTag, items, items1, items2, items3, items4) {
    raiseSoftError("manageChildren");
  },
  setJSResponder(_nativeTag, arg1) {
    raiseSoftError("setJSResponder");
  },
  clearJSResponder() {
    raiseSoftError("clearJSResponder");
  }
};
const obj4 = {
  getConstantsForViewManager(c5) {
    const tmp = closure_6;
    if (tmp) {
      return closure_6(c5);
    } else {
      raiseSoftError("getConstantsForViewManager");
      return {};
    }
  },
  getDefaultEventTypes() {
    const tmp = closure_7;
    if (tmp) {
      return closure_8();
    } else {
      raiseSoftError("getDefaultEventTypes");
      return [];
    }
  },
  setLayoutAnimationEnabledExperimental(arg0) {

  },
  sendAccessibilityEvent(c5, c52) {
    const obj = { TYPE_VIEW_FOCUSED: 8, TYPE_WINDOW_STATE_CHANGED: 32, TYPE_VIEW_CLICKED: 1, TYPE_VIEW_HOVER_ENTER: 128 };
    let str = "focus";
    if (c5 !== obj.TYPE_VIEW_FOCUSED) {
      str = "windowStateChange";
      if (c5 !== obj.TYPE_WINDOW_STATE_CHANGED) {
        str = "click";
        if (c5 !== obj.TYPE_VIEW_CLICKED) {
          str = "viewHoverEnter";
          if (c5 !== obj.TYPE_VIEW_HOVER_ENTER) {
            const _console = console;
            const _HermesInternal = HermesInternal;
            console.error("sendAccessibilityEvent() dropping event: Called with unsupported eventType: " + c5);
          }
        }
      }
    }
    const defaultResult = nullthrows.default(module_129.getFabricUIManager());
    const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result) {
      const result1 = defaultResult.sendAccessibilityEvent(result, str);
    } else {
      const _console2 = console;
      const _HermesInternal2 = HermesInternal;
      console.error("sendAccessibilityEvent() dropping event: Cannot find view with tag #" + c5);
    }
  }
};
const merged = Object.assign(obj2);
const merged1 = Object.assign({});
const merged2 = Object.assign(obj4);
const merged3 = Object.assign(obj3);
obj5["getViewManagerConfig"] = function getViewManagerConfig(c5) {
  const tmp = RN$LegacyInterop_UIManager_getConstants;
  if (tmp) {
    const tmp10 = closure_5();
    if (!tmp10[c5]) {
      if (obj5.getConstantsForViewManager) {
        tmp10[c5] = obj5.getConstantsForViewManager(c5);
      }
    }
    return tmp10[c5];
  } else {
    const _HermesInternal = HermesInternal;
    const _HermesInternal2 = HermesInternal;
    const combined = "getViewManagerConfig('" + c5 + "')";
    raiseSoftError(combined, "If '" + c5 + "' has a ViewManager and you want to retrieve its native ViewConfig, please turn on the native ViewConfig interop layer. If you want to see if this component is registered with React Native, please call hasViewManagerConfig('" + c5 + "') instead.");
    return null;
  }
};
obj5["hasViewManagerConfig"] = function hasViewManagerConfig(unstable_hasComponent) {
  return unstable_hasComponent.unstable_hasComponent(unstable_hasComponent);
};
obj5["getConstants"] = function getConstants() {
  const tmp = RN$LegacyInterop_UIManager_getConstants;
  if (tmp) {
    return closure_5();
  } else {
    raiseSoftError("getConstants");
    return null;
  }
};
obj5["findSubviewIn"] = function findSubviewIn(c5, arg1, arg2) {
  let closure_0 = arg2;
  const defaultResult = nullthrows.default(module_129.getFabricUIManager());
  module_60 = defaultResult;
  const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
  if (result) {
    defaultResult.findNodeAtPoint(result, arg1[0], arg1[1], (stateNode) => {
      if (stateNode == null) {
        const _console2 = console;
        console.error("findSubviewIn(): Cannot find node at point");
      } else {
        const node = stateNode.stateNode.node;
        if (node) {
          const nativeTag = stateNode.stateNode.canonical.nativeTag;
          defaultResult.measure(node, (arg0, arg1, arg2, arg3, arg4, arg5) => {
            nativeTag(nativeTag, arg4, arg5, arg2, arg3);
          });
        } else {
          const _console = console;
          console.error("findSubviewIn(): Cannot find node at point");
        }
      }
    });
  } else {
    let _console = console;
    const _HermesInternal = HermesInternal;
    console.error("findSubviewIn() noop: Cannot find view with reactTag " + c5);
  }
};
obj5["viewIsDescendantOf"] = function viewIsDescendantOf(c5, c52, fn) {
  const defaultResult = nullthrows.default(module_129.getFabricUIManager());
  const result = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
  if (result) {
    const result1 = defaultResult.findShadowNodeByTag_DEPRECATED(c5);
    if (result1) {
      const items = [(defaultResult.compareDocumentPosition(result1, result) & 16) !== 0];
      fn(items);
    } else {
      const _console2 = console;
      const _HermesInternal2 = HermesInternal;
      console.error("viewIsDescendantOf() noop: Cannot find view with ancestorReactTag " + c5);
    }
  } else {
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.error("viewIsDescendantOf() noop: Cannot find view with reactTag " + c5);
  }
};
obj5["configureNextLayoutAnimation"] = function configureNextLayoutAnimation(duration, fn2, fn3) {
  const defaultResult = nullthrows.default(module_129.getFabricUIManager());
  const result = defaultResult.configureNextLayoutAnimation(duration, fn2, fn3);
};
if (RN$LegacyInterop_UIManager_getConstants) {
  const _Object = Object;
  const keys = Object.keys(tmp4());
  const item = keys.forEach((item) => {
    obj5[item] = closure_5()[item];
  });
  if (obj5.getConstants().ViewManagerNames) {
    const ViewManagerNames = obj5.getConstants().ViewManagerNames;
    const item1 = ViewManagerNames.forEach((item) => {
      let closure_0 = item;
      const obj = {
        get() {
          return nullthrows.default(obj5.getConstantsForViewManager)(closure_0);
        }
      };
      module_60.default(obj5, item, obj);
    });
  }
}

export default obj5;
