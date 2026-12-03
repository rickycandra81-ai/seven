// Module ID: 439
// Function ID: 6091
// Dependencies: [103, 144, 89, 163, 440, 442]

// Module 439
import _mod103 from "module_103" /* 103 */;
import _mod163 from "module_163" /* 163 */;
import AccessibilityInfo2 from "AccessibilityInfo" /* 440 */;
import AccessibilityManager2 from "AccessibilityManager" /* 442 */;
import renderElement from "module_144" /* 144 */;
import get_Version from "get Version" /* 89 */;

const module_103 = _interopDefault(_mod103);
const module_163 = _interopDefault(_mod163);
const AccessibilityInfo = _interopDefault(AccessibilityInfo2);
const AccessibilityManager = _interopDefault(AccessibilityManager2);
const items = [["change", "touchExplorationDidChange"], ["reduceMotionChanged", "reduceMotionDidChange"], ["highTextContrastChanged", "highTextContrastDidChange"], ["screenReaderChanged", "touchExplorationDidChange"], ["accessibilityServiceChanged", "accessibilityServiceDidChange"], ["invertColorsChanged", "invertColorDidChange"], ["grayscaleChanged", "grayscaleModeDidChange"]];
const map = new Map(items);
let closure_5 = {
  isBoldTextEnabled() {
    return Promise.resolve(false);
  },
  isGrayscaleEnabled() {
    const promise = new Promise((arg0, fn) => {
      let isGrayscaleEnabled;
      if (AccessibilityInfo.default != null) {
        isGrayscaleEnabled = _default.isGrayscaleEnabled;
      }
      if (isGrayscaleEnabled != null) {
        const _default2 = AccessibilityInfo.default;
        _default2.isGrayscaleEnabled(arg0);
      } else {
        fn(null);
      }
    });
    return promise;
  },
  isInvertColorsEnabled() {
    const promise = new Promise((arg0, fn) => {
      let prop;
      if (AccessibilityInfo.default != null) {
        prop = _default.isInvertColorsEnabled;
      }
      if (prop != null) {
        const _default2 = AccessibilityInfo.default;
        const result = _default2.isInvertColorsEnabled(arg0);
      } else {
        fn(null);
      }
    });
    return promise;
  },
  isReduceMotionEnabled() {
    const promise = new Promise((arg0, fn) => {
      if (AccessibilityInfo.default != null) {
        const _default = AccessibilityInfo.default;
        const result = _default.isReduceMotionEnabled(arg0);
      } else {
        fn(null);
      }
    });
    return promise;
  },
  isHighTextContrastEnabled() {
    const promise = new Promise((arg0, fn) => {
      let prop;
      if (AccessibilityInfo.default != null) {
        prop = _default.isHighTextContrastEnabled;
      }
      if (prop != null) {
        const _default2 = AccessibilityInfo.default;
        const result = _default2.isHighTextContrastEnabled(arg0);
      } else {
        fn(null);
      }
    });
    return promise;
  },
  isDarkerSystemColorsEnabled() {
    const promise = new Promise((arg0, arg1) => Promise.resolve(false));
    return promise;
  },
  prefersCrossFadeTransitions() {
    const promise = new Promise((arg0, arg1) => Promise.resolve(false));
    return promise;
  },
  isReduceTransparencyEnabled() {
    return Promise.resolve(false);
  },
  isScreenReaderEnabled() {
    const promise = new Promise((arg0, fn) => {
      if (AccessibilityInfo.default != null) {
        const _default = AccessibilityInfo.default;
        const result = _default.isTouchExplorationEnabled(arg0);
      } else {
        fn(null);
      }
    });
    return promise;
  },
  isAccessibilityServiceEnabled() {
    const promise = new Promise((arg0, fn) => {
      if (AccessibilityInfo.default != null) {
        if (AccessibilityInfo.default.isAccessibilityServiceEnabled != null) {
          const _default = AccessibilityInfo.default;
          const result = _default.isAccessibilityServiceEnabled(arg0);
        }
      }
      fn(null);
    });
    return promise;
  },
  addEventListener(arg0, arg1) {
    let addListenerResult;
    function remove() {

    }
    const value = map.get(arg0);
    if (value == null) {
      addListenerResult = { remove };
      const obj = { remove };
    } else {
      const _default = module_103.default;
      addListenerResult = _default.addListener(value, arg1);
    }
    return addListenerResult;
  },
  setAccessibilityFocus(arg0) {
    module_163.default(arg0, "focus");
  },
  sendAccessibilityEvent(arg0, arg1) {
    const result = renderElement.sendAccessibilityEvent(arg0, arg1);
  },
  announceForAccessibility(arg0) {
    if (AccessibilityInfo.default != null) {
      const result = _default.announceForAccessibility(arg0);
    }
  },
  announceForAccessibilityWithOptions(arg0, arg1) {
    if (AccessibilityInfo.default != null) {
      const result = _default.announceForAccessibility(arg0);
    }
  },
  getRecommendedTimeoutMillis(arg0) {
    let closure_0 = arg0;
    const promise = new Promise((fn, arg1) => {
      let prop;
      if (AccessibilityInfo.default != null) {
        prop = _default.getRecommendedTimeoutMillis;
      }
      if (prop) {
        const _default2 = AccessibilityInfo.default;
        const recommendedTimeoutMillis = _default2.getRecommendedTimeoutMillis(closure_0, fn);
      } else {
        fn(closure_0);
      }
    });
    return promise;
  }
};

export default closure_5;
