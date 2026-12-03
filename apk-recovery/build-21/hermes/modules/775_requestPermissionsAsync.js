// Module ID: 775
// Function ID: 8654
// Name: requestPermissionsAsync
// Dependencies: [67, 523, 776]
// Exports: getPermissionsAsync, requestPermissionsAsync

// Module 775 (requestPermissionsAsync)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod776 from "module_776" /* 776 */;
import module_523 from "module_523" /* 523 */;

async function _getPermissionsAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_776.default.getPermissionsAsync) {
    const _default = module_776.default;
    return yield _default.getPermissionsAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "getPermissionsAsync");
    throw unavailabilityError;
  }
}
async function _requestPermissionsAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  let tmp = arg0;
  if (module_776.default.requestPermissionsAsync) {
    if (tmp == null) {
      const obj = { ios: { allowAlert: true, allowBadge: true, allowSound: true } };
      tmp = obj;
    }
    const _default = module_776.default;
    return yield _default.requestPermissionsAsync(tmp.android);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "requestPermissionsAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_776 = _interopDefault(_mod776);

export function getPermissionsAsync() {
  return _getPermissionsAsync(...arguments);
}
export function requestPermissionsAsync(android) {
  return _requestPermissionsAsync(...arguments);
}
