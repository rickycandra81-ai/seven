// Module ID: 744
// Function ID: 8445
// Dependencies: [67, 523, 742, 745]

// Module 744
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod742 from "module_742" /* 742 */;
import module_523 from "module_523" /* 523 */;
import module_745 from "module_745" /* 745 */;

function setNotificationChannelAsync(c5, importance) {
  return _setNotificationChannelAsync(...arguments);
}
async function _setNotificationChannelAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (module_742.default.setNotificationChannelAsync) {
    let importance;
    if (arg1 != null) {
      importance = arg1.importance;
    }
    if (importance === AndroidImportance.AndroidImportance.UNSPECIFIED) {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn(`${"Warning: You are setting the importance of the notification channel \"" + arg0 + "\" to \"UNSPECIFIED\". "}This may lead to errors on some Android versions. It's recommended to instead use AndroidImportance.DEFAULT.`);
    }
    const _default = module_742.default;
    return yield _default.setNotificationChannelAsync(arg0, arg1);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "setNotificationChannelAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_742 = _interopDefault(_mod742);

export default setNotificationChannelAsync;
