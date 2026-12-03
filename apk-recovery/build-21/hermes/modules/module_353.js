// Module ID: 353
// Function ID: 5157
// Dependencies: []
// Exports: isPublicInstance

// Module 353
function isLegacyFabricInstance(_internalInstanceHandle) {
  return _internalInstanceHandle != null && _internalInstanceHandle._internalInstanceHandle != null && _internalInstanceHandle._internalInstanceHandle.stateNode != null && _internalInstanceHandle._internalInstanceHandle.stateNode.canonical != null;
}

export function isPublicInstance(nativeScrollRef) {
  let tmp = nativeScrollRef != null;
  if (tmp) {
    tmp = nativeScrollRef.__nativeTag != null || isLegacyFabricInstance(nativeScrollRef);
    const tmp2 = nativeScrollRef.__nativeTag != null || isLegacyFabricInstance(nativeScrollRef);
  }
  return tmp;
}
