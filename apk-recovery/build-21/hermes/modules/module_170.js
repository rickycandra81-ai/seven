// Module ID: 170
// Function ID: 2092
// Dependencies: [83, 171, 176, 186, 187, 144]
// Exports: createPublicInstance, createPublicRootInstance, createPublicTextInstance, getInternalInstanceHandleFromPublicInstance, getNativeTagFromPublicInstance, getNodeFromPublicInstance

// Module 170
import _mod83 from "module_83" /* 83 */;
import _mod144 from "module_144" /* 144 */;
import _mod171 from "module_171" /* 171 */;
import _mod176 from "module_176" /* 176 */;
import _mod186 from "module_186" /* 186 */;
import _mod187 from "module_187" /* 187 */;

let closure_3, closure_4, closure_5, closure_6, nodeFromInternalInstanceHandle;

function getReactNativeDocumentModule() {
  if (closure_3 == null) {
    closure_3 = _mod171;
  }
  return closure_3;
}
function getReactNativeElementClass() {
  if (closure_5 == null) {
    closure_5 = _mod176.default;
  }
  return closure_5;
}
function getReactFabricHostComponentClass() {
  if (closure_4 == null) {
    closure_4 = _mod186.default;
  }
  return closure_4;
}
function getReadOnlyTextClass() {
  if (closure_6 == null) {
    closure_6 = _mod187.default;
  }
  return closure_6;
}
const module_83 = _interopNamespace(_mod83);

export function createPublicRootInstance(containerTag) {
  if (module_83.enableAccessToHostTreeInFabric()) {
    const obj = getReactNativeDocumentModule();
    return obj.createReactNativeDocument(containerTag);
  } else {
    return null;
  }
}
export function createPublicInstance(c188, viewConfig, internalInstanceHandle, publicInstance) {
  if (module_83.enableAccessToHostTreeInFabric()) {
    const tmp9 = getReactNativeElementClass();
    const prototype2 = tmp9.prototype;
    const self3 = this;
    const self4 = this;
    const tmp92 = new tmp9(c188, viewConfig, internalInstanceHandle, publicInstance);
    return tmp92;
  } else {
    const tmp2 = getReactFabricHostComponentClass();
    const prototype = tmp2.prototype;
    const self = this;
    const self2 = this;
    const tmp22 = new tmp2(c188, viewConfig, internalInstanceHandle);
    return tmp22;
  }
}
export function createPublicTextInstance(stateNode, arg1) {
  const tmp = getReadOnlyTextClass();
  const tmp2 = new tmp(stateNode, arg1);
  return tmp2;
}
export function getNativeTagFromPublicInstance(hostInstance) {
  return hostInstance.__nativeTag;
}
export function getNodeFromPublicInstance(__internalInstanceHandle) {
  let closure_7;
  if (__internalInstanceHandle.__internalInstanceHandle == null) {
    return null;
  } else {
    if (nodeFromInternalInstanceHandle == null) {
      nodeFromInternalInstanceHandle = _mod144;
    }
    return nodeFromInternalInstanceHandle.getNodeFromInternalInstanceHandle(__internalInstanceHandle.__internalInstanceHandle);
  }
}
export function getInternalInstanceHandleFromPublicInstance(_internalInstanceHandle) {
  return _internalInstanceHandle._internalInstanceHandle != null ? _internalInstanceHandle._internalInstanceHandle : _internalInstanceHandle.__internalInstanceHandle;
}
