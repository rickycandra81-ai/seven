// Module ID: 766
// Function ID: 8586
// Dependencies: [67, 523, 756, 757]

// Module 766
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod756 from "module_756" /* 756 */;
import module_523 from "module_523" /* 523 */;
import module_757 from "module_757" /* 757 */;

function getNextTriggerDateAsync(arg0) {
  return _getNextTriggerDateAsync(...arguments);
}
async function _getNextTriggerDateAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_756.default.getNextTriggerDateAsync) {
    getNextTriggerDateAsync = module_756.default.getNextTriggerDateAsync;
    const _default = module_756.default;
    return yield getNextTriggerDateAsync(closure_2_3.parseTrigger(arg0));
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "getNextTriggerDateAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_756 = _interopDefault(_mod756);

export default getNextTriggerDateAsync;
