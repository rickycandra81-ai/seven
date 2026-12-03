// Module ID: 772
// Function ID: 8634
// Dependencies: [67, 523, 771]

// Module 772
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod771 from "module_771" /* 771 */;
import module_523 from "module_523" /* 523 */;

function unregisterTaskAsync(arg0) {
  return _unregisterTaskAsync(...arguments);
}
async function _unregisterTaskAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_771.default.unregisterTaskAsync) {
    const _default = module_771.default;
    return yield _default.unregisterTaskAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "unregisterTaskAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_771 = _interopDefault(_mod771);

export default unregisterTaskAsync;
