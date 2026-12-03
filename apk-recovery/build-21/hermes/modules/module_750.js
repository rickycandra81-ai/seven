// Module ID: 750
// Function ID: 8480
// Dependencies: [67, 523, 748]

// Module 750
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod748 from "module_748" /* 748 */;
import module_523 from "module_523" /* 523 */;

function setNotificationChannelGroupAsync(arg0, arg1) {
  return _setNotificationChannelGroupAsync(...arguments);
}
async function _setNotificationChannelGroupAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (module_748.default.setNotificationChannelGroupAsync) {
    const _default = module_748.default;
    return yield _default.setNotificationChannelGroupAsync(arg0, arg1);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "setNotificationChannelGroupAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_748 = _interopDefault(_mod748);

export default setNotificationChannelGroupAsync;
