// Module ID: 163
// Function ID: 2019
// Dependencies: [128, 130]

// Module 163
import _mod128 from "module_128" /* 128 */;
import nullthrows2 from "nullthrows" /* 130 */;

const module_128 = _interopDefault(_mod128);
const nullthrows = _interopDefault(nullthrows2);
function legacySendAccessibilityEvent(_nativeTag, arg1) {
  if (arg1 === "focus") {
    const _default = module_128.default;
    const defaultResult = nullthrows.default(module_128.default.sendAccessibilityEvent);
    defaultResult(_nativeTag, _default.getConstants().AccessibilityEventTypes.typeViewFocused);
  }
  if (arg1 === "click") {
    const _default2 = module_128.default;
    const defaultResult1 = nullthrows.default(module_128.default.sendAccessibilityEvent);
    defaultResult1(_nativeTag, _default2.getConstants().AccessibilityEventTypes.typeViewClicked);
  }
}

export default legacySendAccessibilityEvent;
