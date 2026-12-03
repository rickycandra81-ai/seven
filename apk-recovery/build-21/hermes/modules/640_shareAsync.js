// Module ID: 640
// Function ID: 7694
// Name: shareAsync
// Dependencies: [67, 523, 641]
// Exports: isAvailableAsync, shareAsync

// Module 640 (shareAsync)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod641 from "module_641" /* 641 */;
import module_523 from "module_523" /* 523 */;

async function _isAvailableAsync() {
  let defaultResult;
  if (module_641.default) {
    if (module_641.default.isAvailableAsync) {
      const _default = module_641.default;
      return yield _default.isAvailableAsync();
    } else {
      return true;
    }
  } else {
    return false;
  }
}
async function _shareAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 1) {
    if (module_641.default) {
      if (module_641.default.shareAsync) {
        const _default = module_641.default;
        return yield _default.shareAsync(arg0, {});
      }
    }
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Sharing", "shareAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_641 = _interopDefault(_mod641);

export function isAvailableAsync() {
  return _isAvailableAsync(...arguments);
}
export function shareAsync(uri) {
  return _shareAsync(...arguments);
}
