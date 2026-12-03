// Module ID: 185
// Function ID: 2303
// Dependencies: [129, 50, 130]
// Exports: getRawNativeDOMForTests

// Module 185
import get2 from "get" /* 50 */;
import module_129 from "module_129" /* 129 */;
import nullthrows_mod from "nullthrows" /* 130 */;

let tmp4;
const get = _interopNamespace(get2);
let nullthrows = nullthrows_mod;
if (!nullthrows) {
  tmp4 = { default: nullthrows };
  const obj3 = { default: nullthrows };
} else {
  tmp4 = nullthrows;
}
nullthrows = tmp4;
const nativeProps = get.get("NativeDOMCxx");
let closure_3 = {
  compareDocumentPosition(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.compareDocumentPosition(arg0, arg1);
  },
  getChildNodes(arg0) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getChildNodes(arg0);
  },
  getParentNode(nativeNodeReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getParentNode(nativeNodeReference);
  },
  isConnected(nativeNodeReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.isConnected(nativeNodeReference);
  },
  getBorderWidth(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getBorderWidth(nativeElementReference);
  },
  getBoundingClientRect(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getBoundingClientRect(arg0, arg1);
  },
  getInnerSize(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getInnerSize(nativeElementReference);
  },
  getScrollPosition(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getScrollPosition(nativeElementReference);
  },
  getScrollSize(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getScrollSize(nativeElementReference);
  },
  getTagName(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getTagName(nativeElementReference);
  },
  getTextContent(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getTextContent(nativeElementReference);
  },
  hasPointerCapture(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.hasPointerCapture(arg0, arg1);
  },
  releasePointerCapture(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.releasePointerCapture(arg0, arg1);
  },
  setPointerCapture(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.setPointerCapture(arg0, arg1);
  },
  getOffset(nativeElementReference) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.getOffset(nativeElementReference);
  },
  linkRootNode(arg0, reactNativeDocumentElementInstanceHandle) {
    let linkRootNode;
    const _default = nullthrows.default;
    if (nativeProps != null) {
      linkRootNode = nativeProps.linkRootNode;
    }
    return _default(linkRootNode)(arg0, reactNativeDocumentElementInstanceHandle);
  },
  measure(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.measure(arg0, arg1);
  },
  measureInWindow(arg0, arg1) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.measureInWindow(arg0, arg1);
  },
  measureLayout(arg0, arg1, arg2, arg3) {
    const defaultResult = nullthrows.default(closure_2);
    return defaultResult.measureLayout(arg0, arg1, arg2, arg3);
  },
  setNativeProps(arg0, arg1) {
    let setNativeProps;
    if (nativeProps != null) {
      setNativeProps = nativeProps.setNativeProps;
    }
    if (setNativeProps == null) {
      const defaultResult = nullthrows.default(module_129.getFabricUIManager());
      defaultResult.setNativeProps(arg0, arg1);
    } else {
      return nativeProps.setNativeProps(arg0, arg1);
    }
  }
};

export default closure_3;
export function getRawNativeDOMForTests() {
  return closure_2;
}
