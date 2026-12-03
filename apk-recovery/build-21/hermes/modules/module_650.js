// Module ID: 650
// Function ID: 7834
// Dependencies: [67, 523, 648]

// Module 650
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod648 from "module_648" /* 648 */;
import module_523 from "module_523" /* 523 */;

function unregisterForNotificationsAsync() {
  return _unregisterForNotificationsAsync(...arguments);
}
async function _unregisterForNotificationsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else if (module_648.default.unregisterForNotificationsAsync) {
    const _default = module_648.default;
    return _default.unregisterForNotificationsAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "unregisterForNotificationsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_648 = _interopDefault(_mod648);

export default unregisterForNotificationsAsync;
