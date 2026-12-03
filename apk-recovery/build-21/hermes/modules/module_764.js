// Module ID: 764
// Function ID: 8572
// Dependencies: [67, 523, 763]

// Module 764
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod763 from "module_763" /* 763 */;
import module_523 from "module_523" /* 523 */;

function setNotificationCategoryAsync(arg0, arg1, arg2) {
  return _setNotificationCategoryAsync(...arguments);
}
async function _setNotificationCategoryAsync(arg0, arg1, arg2) {
  let UnavailabilityError;
  let defaultResult;
  if (module_763.default.setNotificationCategoryAsync) {
    const _default = module_763.default;
    return yield _default.setNotificationCategoryAsync(arg0, arg1, arg2);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "setNotificationCategoryAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_763 = _interopDefault(_mod763);

export default setNotificationCategoryAsync;
