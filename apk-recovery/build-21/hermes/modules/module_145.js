// Module ID: 145
// Function ID: 1884
// Dependencies: [146, 114, 153, 296]
// Exports: dispatchCommand, findHostInstance_DEPRECATED, findNodeHandle, getNodeFromInternalInstanceHandle, getPublicInstanceFromInternalInstanceHandle, getPublicInstanceFromRootTag, isChildPublicInstance, isProfilingRenderer, renderElement, sendAccessibilityEvent, unmountComponentAtNodeAndRemoveContainer, unstable_batchedUpdates

// Module 145
import ReactFabric from "ReactFabric" /* 153 */;
import _mod296 from "module_296" /* 296 */;
import module_146 from "module_146" /* 146 */;
import react from "react" /* 114 */;


export function renderElement(useFabric) {
  let element;
  let rootTag;
  let useConcurrentRoot;
  ({ element, rootTag, useConcurrentRoot } = useFabric);
  if (useFabric.useFabric) {
    const _default2 = ReactFabric.default;
    const obj2 = { onCaughtError: module_146.onCaughtError, onUncaughtError: module_146.onUncaughtError, onRecoverableError: module_146.onRecoverableError };
    _default2.render(element, rootTag, null, useConcurrentRoot, obj2);
  } else {
    const _default = _mod296.default;
    const obj = { onCaughtError: module_146.onCaughtError, onUncaughtError: module_146.onUncaughtError, onRecoverableError: module_146.onRecoverableError };
    _default.render(element, rootTag, undefined, obj);
  }
}
export function findHostInstance_DEPRECATED(arg0) {
  const _default = _mod296.default;
  return _default.findHostInstance_DEPRECATED(arg0);
}
export function findNodeHandle(root) {
  const _default = _mod296.default;
  return _default.findNodeHandle(root);
}
export function dispatchCommand(nodeFromPublicInstance, setNativeRefreshing, items) {
  if (global.RN$Bridgeless === true) {
    const _default2 = ReactFabric.default;
    return _default2.dispatchCommand(nodeFromPublicInstance, setNativeRefreshing, items);
  } else {
    const _default = _mod296.default;
    return _default.dispatchCommand(nodeFromPublicInstance, setNativeRefreshing, items);
  }
}
export function sendAccessibilityEvent(arg0, arg1) {
  const _default = _mod296.default;
  return _default.sendAccessibilityEvent(arg0, arg1);
}
export function unmountComponentAtNodeAndRemoveContainer(arg0) {
  const _default = _mod296.default;
  const result = _default.unmountComponentAtNodeAndRemoveContainer(arg0);
}
export function unstable_batchedUpdates(arg0, arg1) {
  const _default = _mod296.default;
  return _default.unstable_batchedUpdates(arg0, arg1);
}
export function isProfilingRenderer() {
  return Boolean(false);
}
export function isChildPublicInstance(arg0, arg1) {
  const _default = _mod296.default;
  return _default.isChildPublicInstance(arg0, arg1);
}
export function getNodeFromInternalInstanceHandle(__internalInstanceHandle) {
  const _default = ReactFabric.default;
  return _default.getNodeFromInternalInstanceHandle(__internalInstanceHandle);
}
export function getPublicInstanceFromInternalInstanceHandle(parentNode) {
  const _default = ReactFabric.default;
  return _default.getPublicInstanceFromInternalInstanceHandle(parentNode);
}
export function getPublicInstanceFromRootTag(arg0) {
  const _default = ReactFabric.default;
  return _default.getPublicInstanceFromRootTag(arg0);
}
