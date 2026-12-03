// Module ID: 770
// Function ID: 8625
// Dependencies: [67, 523, 771]

// Module 770
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod771 from "module_771" /* 771 */;
import module_523 from "module_523" /* 523 */;

function registerTaskAsync(arg0) {
  return _registerTaskAsync(...arguments);
}
async function _registerTaskAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_771.default.registerTaskAsync) {
    const _default = module_771.default;
    return yield _default.registerTaskAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "registerTaskAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_771 = _interopDefault(_mod771);

export default registerTaskAsync;
