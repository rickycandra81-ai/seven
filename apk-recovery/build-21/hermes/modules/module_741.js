// Module ID: 741
// Function ID: 8429
// Dependencies: [67, 523, 742]

// Module 741
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod742 from "module_742" /* 742 */;
import module_523 from "module_523" /* 523 */;

function getNotificationChannelsAsync() {
  return _getNotificationChannelsAsync(...arguments);
}
async function _getNotificationChannelsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_742.default.getNotificationChannelsAsync) {
    const _default = module_742.default;
    const tmp5 = yield _default.getNotificationChannelsAsync();
    let items = tmp5;
    if (tmp5 == null) {
      items = [];
    }
    return items;
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getNotificationChannelsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_742 = _interopDefault(_mod742);

export default getNotificationChannelsAsync;
