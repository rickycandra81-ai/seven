// Module ID: 751
// Function ID: 8487
// Dependencies: [67, 523, 748]

// Module 751
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod748 from "module_748" /* 748 */;
import module_523 from "module_523" /* 523 */;

function deleteNotificationChannelAsync(arg0) {
  return _deleteNotificationChannelAsync(...arguments);
}
async function _deleteNotificationChannelAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_748.default.deleteNotificationChannelGroupAsync) {
    const _default = module_748.default;
    return yield _default.deleteNotificationChannelGroupAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "deleteNotificationChannelGroupAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_748 = _interopDefault(_mod748);

export default deleteNotificationChannelAsync;
