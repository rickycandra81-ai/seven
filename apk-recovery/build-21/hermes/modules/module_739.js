// Module ID: 739
// Function ID: 8415
// Dependencies: [67, 523, 737]

// Module 739
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod737 from "module_737" /* 737 */;
import module_523 from "module_523" /* 523 */;

function dismissNotificationAsync(c5) {
  return _dismissNotificationAsync(...arguments);
}
async function _dismissNotificationAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_737.default.dismissNotificationAsync) {
    const _default = module_737.default;
    return yield _default.dismissNotificationAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "dismissNotificationAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_737 = _interopDefault(_mod737);

export default dismissNotificationAsync;
