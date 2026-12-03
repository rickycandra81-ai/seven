// Module ID: 178
// Function ID: 2178
// Dependencies: [174, 175, 144]
// Exports: getNativeElementReference, getNativeNodeReference, getNativeTextReference, getOwnerDocument, getPublicInstanceFromInstanceHandle, setInstanceHandle, setOwnerDocument

// Module 178
import _mod144 from "module_144" /* 144 */;
import module_174 from "module_174" /* 174 */;
import renderElement from "module_175" /* 175 */;

let closure_4;

function getRendererProxy() {
  if (closure_4 == null) {
    closure_4 = _mod144;
  }
  return closure_4;
}
function getInstanceHandle(arg0) {
  return arg0[closure_5];
}
let closure_5 = Symbol("internalInstanceHandle");
let closure_6 = Symbol("ownerDocument");

export { getInstanceHandle };
export function setInstanceHandle(arg0, __internalInstanceHandle) {
  arg0[closure_5] = __internalInstanceHandle;
}
export function getOwnerDocument(arg0) {
  let tmp = arg0[closure_6];
  if (tmp == null) {
    tmp = null;
  }
  return tmp;
}
export function setOwnerDocument(arg0, arg1) {
  arg0[closure_6] = arg1;
}
export function getPublicInstanceFromInstanceHandle(parentNode) {
  if (renderElement.isReactNativeDocumentInstanceHandle(parentNode)) {
    return renderElement.getPublicInstanceFromReactNativeDocumentInstanceHandle(parentNode);
  } else if (module_174.isReactNativeDocumentElementInstanceHandle(parentNode)) {
    return module_174.getPublicInstanceFromReactNativeDocumentElementInstanceHandle(parentNode);
  } else {
    const obj = getRendererProxy();
    return obj.getPublicInstanceFromInternalInstanceHandle(parentNode);
  }
}
export function getNativeNodeReference(arg0) {
  const tmp = getInstanceHandle(arg0);
  if (renderElement.isReactNativeDocumentInstanceHandle(tmp)) {
    return renderElement.getNativeNodeReferenceFromReactNativeDocumentInstanceHandle(tmp);
  } else if (module_174.isReactNativeDocumentElementInstanceHandle(tmp)) {
    return module_174.getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle(tmp);
  } else {
    const obj = getRendererProxy();
    return obj.getNodeFromInternalInstanceHandle(tmp);
  }
}
export function getNativeElementReference(arg0) {
  const tmp = getInstanceHandle(arg0);
  if (module_174.isReactNativeDocumentElementInstanceHandle(tmp)) {
    return module_174.getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle(tmp);
  } else {
    const obj = getRendererProxy();
    return obj.getNodeFromInternalInstanceHandle(tmp);
  }
}
export function getNativeTextReference(arg0) {
  const tmp = getInstanceHandle(arg0);
  const obj = getRendererProxy();
  return obj.getNodeFromInternalInstanceHandle(tmp);
}
