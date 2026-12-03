// Module ID: 746
// Function ID: 8457
// Dependencies: [67, 523, 742]

// Module 746
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod742 from "module_742" /* 742 */;
import module_523 from "module_523" /* 523 */;

function deleteNotificationChannelAsync(arg0) {
  return _deleteNotificationChannelAsync(...arguments);
}
async function _deleteNotificationChannelAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_742.default.deleteNotificationChannelAsync) {
    const _default = module_742.default;
    return yield _default.deleteNotificationChannelAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "deleteNotificationChannelAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_742 = _interopDefault(_mod742);

export default deleteNotificationChannelAsync;
