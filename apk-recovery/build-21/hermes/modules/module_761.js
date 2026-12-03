// Module ID: 761
// Function ID: 8556
// Dependencies: [67, 523, 756]

// Module 761
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod756 from "module_756" /* 756 */;
import module_523 from "module_523" /* 523 */;

function cancelAllScheduledNotificationsAsync() {
  return _cancelAllScheduledNotificationsAsync(...arguments);
}
async function _cancelAllScheduledNotificationsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_756.default.cancelAllScheduledNotificationsAsync) {
    const _default = module_756.default;
    return yield _default.cancelAllScheduledNotificationsAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "cancelAllScheduledNotificationsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_756 = _interopDefault(_mod756);

export default cancelAllScheduledNotificationsAsync;
