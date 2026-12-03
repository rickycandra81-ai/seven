// Module ID: 642
// Function ID: 7706
// Name: notificationAsync
// Dependencies: [67, 523, 643, 644]
// Exports: impactAsync, notificationAsync, performAndroidHapticsAsync, selectionAsync

// Module 642 (notificationAsync)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod643 from "module_643" /* 643 */;
import module_523 from "module_523" /* 523 */;
import module_644 from "module_644" /* 644 */;

async function _notificationAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 0) {
    let Success;
    if (arguments[0] !== undefined) {
      Success = arguments[0];
    }
    let notificationAsync;
    if (module_643.default != null) {
      notificationAsync = _default.notificationAsync;
    }
    if (notificationAsync) {
      const _default2 = module_643.default;
      yield _default2.notificationAsync(Success);
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("Haptics", "notificationAsync");
      throw unavailabilityError;
    }
  }
  Success = module_644.NotificationFeedbackType.Success;
}
async function _impactAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 0) {
    let Medium;
    if (arguments[0] !== undefined) {
      Medium = arguments[0];
    }
    let impactAsync;
    if (module_643.default != null) {
      impactAsync = _default.impactAsync;
    }
    if (impactAsync) {
      const _default2 = module_643.default;
      yield _default2.impactAsync(Medium);
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("Haptic", "impactAsync");
      throw unavailabilityError;
    }
  }
  Medium = ImpactFeedbackStyle.ImpactFeedbackStyle.Medium;
}
async function _selectionAsync() {
  let UnavailabilityError;
  let defaultResult;
  let selectionAsync;
  if (module_643.default != null) {
    selectionAsync = _default.selectionAsync;
  }
  if (selectionAsync) {
    const _default2 = module_643.default;
    yield _default2.selectionAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Haptic", "selectionAsync");
    throw unavailabilityError;
  }
}
async function _performAndroidHapticsAsync(arg0) {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    const _default = module_643.default;
    _default.performHapticsAsync(arg0);
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_643 = _interopDefault(_mod643);

export function notificationAsync() {
  return _notificationAsync(...arguments);
}
export function impactAsync() {
  return _impactAsync(...arguments);
}
export function selectionAsync() {
  return _selectionAsync(...arguments);
}
export function performAndroidHapticsAsync(arg0) {
  return _performAndroidHapticsAsync(...arguments);
}
export const NotificationFeedbackType = module_644.NotificationFeedbackType;
export const ImpactFeedbackStyle = module_644.ImpactFeedbackStyle;
export const AndroidHaptics = module_644.AndroidHaptics;
