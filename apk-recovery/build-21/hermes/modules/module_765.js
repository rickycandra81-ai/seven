// Module ID: 765
// Function ID: 8579
// Dependencies: [67, 523, 763]

// Module 765
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod763 from "module_763" /* 763 */;
import module_523 from "module_523" /* 523 */;

function deleteNotificationCategoryAsync(arg0) {
  return _deleteNotificationCategoryAsync(...arguments);
}
async function _deleteNotificationCategoryAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_763.default.deleteNotificationCategoryAsync) {
    const _default = module_763.default;
    return yield _default.deleteNotificationCategoryAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "deleteNotificationCategoryAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_763 = _interopDefault(_mod763);

export default deleteNotificationCategoryAsync;
