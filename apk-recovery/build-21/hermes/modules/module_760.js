// Module ID: 760
// Function ID: 8549
// Dependencies: [67, 523, 756]

// Module 760
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod756 from "module_756" /* 756 */;
import module_523 from "module_523" /* 523 */;

function cancelScheduledNotificationAsync(arg0) {
  return _cancelScheduledNotificationAsync(...arguments);
}
async function _cancelScheduledNotificationAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_756.default.cancelScheduledNotificationAsync) {
    const _default = module_756.default;
    return yield _default.cancelScheduledNotificationAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "cancelScheduledNotificationAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_756 = _interopDefault(_mod756);

export default cancelScheduledNotificationAsync;
