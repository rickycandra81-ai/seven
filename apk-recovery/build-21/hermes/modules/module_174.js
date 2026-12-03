// Module ID: 174
// Function ID: 2139
// Dependencies: [9, 8]
// Exports: createReactNativeDocumentElementInstanceHandle, getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle, getPublicInstanceFromReactNativeDocumentElementInstanceHandle, isReactNativeDocumentElementInstanceHandle, setNativeElementReferenceForReactNativeDocumentElementInstanceHandle, setPublicInstanceForReactNativeDocumentElementInstanceHandle

// Module 174
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
class ReactNativeDocumentElementInstanceHandleImpl {
  constructor() {
    _classCallCheck.default(this, ReactNativeDocumentElementInstanceHandleImpl);
  }
}
let closure_1 = _createClass.default(ReactNativeDocumentElementInstanceHandleImpl);

export function createReactNativeDocumentElementInstanceHandle() {
  const tmp = new closure_1();
  return tmp;
}
export function getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle(instanceHandle) {
  return instanceHandle.nativeElementReference;
}
export function setNativeElementReferenceForReactNativeDocumentElementInstanceHandle(reactNativeDocumentElementInstanceHandle, _default) {
  reactNativeDocumentElementInstanceHandle.nativeElementReference = _default;
}
export function getPublicInstanceFromReactNativeDocumentElementInstanceHandle(publicInstance) {
  return publicInstance.publicInstance;
}
export function setPublicInstanceForReactNativeDocumentElementInstanceHandle(reactNativeDocumentElementInstanceHandle, _default1) {
  reactNativeDocumentElementInstanceHandle.publicInstance = _default1;
}
export function isReactNativeDocumentElementInstanceHandle(instanceHandle) {
  return instanceHandle instanceof closure_1;
}
