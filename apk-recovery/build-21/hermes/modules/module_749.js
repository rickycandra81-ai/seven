// Module ID: 749
// Function ID: 8473
// Dependencies: [67, 523, 748]

// Module 749
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod748 from "module_748" /* 748 */;
import module_523 from "module_523" /* 523 */;

function getNotificationChannelGroupAsync(arg0) {
  return _getNotificationChannelGroupAsync(...arguments);
}
async function _getNotificationChannelGroupAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_748.default.getNotificationChannelGroupAsync) {
    const _default = module_748.default;
    return yield _default.getNotificationChannelGroupAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getNotificationChannelGroupAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_748 = _interopDefault(_mod748);

export default getNotificationChannelGroupAsync;
