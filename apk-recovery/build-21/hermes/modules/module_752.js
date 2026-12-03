// Module ID: 752
// Function ID: 8494
// Dependencies: [67, 523, 753]

// Module 752
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod753 from "module_753" /* 753 */;
import module_523 from "module_523" /* 523 */;

function getBadgeCountAsync() {
  return _getBadgeCountAsync(...arguments);
}
async function _getBadgeCountAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_753.default.getBadgeCountAsync) {
    const _default = module_753.default;
    return yield _default.getBadgeCountAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "getBadgeCountAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_753 = _interopDefault(_mod753);

export default getBadgeCountAsync;
