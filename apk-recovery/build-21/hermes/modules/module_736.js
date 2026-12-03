// Module ID: 736
// Function ID: 8395
// Dependencies: [67, 523, 737, 738]

// Module 736
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod737 from "module_737" /* 737 */;
import module_523 from "module_523" /* 523 */;
import module_738 from "module_738" /* 738 */;

function getPresentedNotificationsAsync() {
  return _getPresentedNotificationsAsync(...arguments);
}
async function _getPresentedNotificationsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_737.default.getPresentedNotificationsAsync) {
    const _default = module_737.default;
    const arr = yield _default.getPresentedNotificationsAsync();
    return arr.map((item) => module_738.mapNotification(item));
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getPresentedNotificationsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_737 = _interopDefault(_mod737);

export default getPresentedNotificationsAsync;
