// Module ID: 740
// Function ID: 8422
// Dependencies: [67, 523, 737]

// Module 740
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod737 from "module_737" /* 737 */;
import module_523 from "module_523" /* 523 */;

function dismissAllNotificationsAsync() {
  return _dismissAllNotificationsAsync(...arguments);
}
async function _dismissAllNotificationsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_737.default.dismissAllNotificationsAsync) {
    const _default = module_737.default;
    return yield _default.dismissAllNotificationsAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "dismissAllNotificationsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_737 = _interopDefault(_mod737);

export default dismissAllNotificationsAsync;
