// Module ID: 755
// Function ID: 8514
// Dependencies: [67, 523, 756, 738]

// Module 755
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod756 from "module_756" /* 756 */;
import module_523 from "module_523" /* 523 */;
import module_738 from "module_738" /* 738 */;

function getAllScheduledNotificationsAsync() {
  return _getAllScheduledNotificationsAsync(...arguments);
}
async function _getAllScheduledNotificationsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_756.default.getAllScheduledNotificationsAsync) {
    const _default = module_756.default;
    const arr = yield _default.getAllScheduledNotificationsAsync();
    return arr.map((item) => module_738.mapNotificationRequest(item));
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getAllScheduledNotificationsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_756 = _interopDefault(_mod756);

export default getAllScheduledNotificationsAsync;
