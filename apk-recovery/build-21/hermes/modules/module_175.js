// Module ID: 175
// Function ID: 2148
// Dependencies: [144]
// Exports: createReactNativeDocumentInstanceHandle, getNativeNodeReferenceFromReactNativeDocumentInstanceHandle, getPublicInstanceFromReactNativeDocumentInstanceHandle, isReactNativeDocumentInstanceHandle

// Module 175
import _mod144 from "module_144" /* 144 */;

const renderElement = _interopNamespace(_mod144);

export function createReactNativeDocumentInstanceHandle(containerTag) {
  return containerTag;
}
export function getNativeNodeReferenceFromReactNativeDocumentInstanceHandle(instanceHandle) {
  return instanceHandle;
}
export function getPublicInstanceFromReactNativeDocumentInstanceHandle(parentNode) {
  return renderElement.getPublicInstanceFromRootTag(Number(parentNode));
}
export function isReactNativeDocumentInstanceHandle(instanceHandle) {
  return typeof instanceHandle === "number" && instanceHandle % 10 === 1;
}
