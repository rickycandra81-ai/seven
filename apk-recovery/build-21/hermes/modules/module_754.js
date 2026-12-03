// Module ID: 754
// Function ID: 8507
// Dependencies: [67, 523, 753]

// Module 754
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod753 from "module_753" /* 753 */;
import module_523 from "module_523" /* 523 */;

function setBadgeCountAsync(arg0, arg1) {
  return _setBadgeCountAsync(...arguments);
}
async function _setBadgeCountAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (module_753.default.setBadgeCountAsync) {
    let android;
    if (arg1 != null) {
      android = arg1.android;
    }
    const _default = module_753.default;
    return yield _default.setBadgeCountAsync(arg0, android);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "setBadgeCountAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_753 = _interopDefault(_mod753);

export default setBadgeCountAsync;
