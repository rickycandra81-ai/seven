// Module ID: 647
// Function ID: 7822
// Dependencies: [67, 523, 648, 649]

// Module 647
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod648 from "module_648" /* 648 */;
import module_523 from "module_523" /* 523 */;
import module_649 from "module_649" /* 649 */;

function getDevicePushTokenAsync() {
  return _getDevicePushTokenAsync(...arguments);
}
async function _getDevicePushTokenAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_648.default.getDevicePushTokenAsync) {
    let tmp10;
    const result = module_649.warnOfExpoGoPushUsage();
    const tmp6 = c4;
    if (tmp6) {
      tmp10 = yield c4;
    } else {
      const _default = module_648.default;
      const devicePushTokenAsync = _default.getDevicePushTokenAsync();
      c4 = null;
      tmp10 = yield devicePushTokenAsync;
    }
    const obj = { type: "android", data: tmp10 };
    return obj;
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "getDevicePushTokenAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_648 = _interopDefault(_mod648);
let c4 = null;

export default getDevicePushTokenAsync;
