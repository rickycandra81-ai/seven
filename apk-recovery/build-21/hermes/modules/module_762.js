// Module ID: 762
// Function ID: 8563
// Dependencies: [67, 523, 763]

// Module 762
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod763 from "module_763" /* 763 */;
import module_523 from "module_523" /* 523 */;

function getNotificationCategoriesAsync() {
  return _getNotificationCategoriesAsync(...arguments);
}
async function _getNotificationCategoriesAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_763.default.getNotificationCategoriesAsync) {
    const _default = module_763.default;
    return yield _default.getNotificationCategoriesAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getNotificationCategoriesAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_763 = _interopDefault(_mod763);

export default getNotificationCategoriesAsync;
