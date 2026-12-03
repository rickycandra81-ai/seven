// Module ID: 773
// Function ID: 8641
// Dependencies: [67, 9, 8, 14, 19, 523, 774, 738]
// Exports: setNotificationHandler

// Module 773
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod774 from "module_774" /* 774 */;
import module_523 from "module_523" /* 523 */;
import module_738 from "module_738" /* 738 */;

let UnavailabilityError, _defaultResult, _null, _null2, defaultResult, items, obj;

const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_774 = _interopDefault(_mod774);
let closure_8 = ((CodedError) => {
  class NotificationTimeoutError {
    constructor(arg0, arg1) {
      defaultResult = closure_1_2.default(this, NotificationTimeoutError);
      _default = closure_1_3.default;
      items = ["ERR_NOTIFICATION_TIMEOUT"];
      items[1] = "Notification handling timed out for ID " + CodedError + ".";
      _defaultResult = _default(this, NotificationTimeoutError, items);
      obj = { id: CodedError, notification: arg1 };
      _defaultResult.info = obj;
      return _defaultResult;
    }
  }
  _inherits.default(NotificationTimeoutError, CodedError);
  return _createClass.default(NotificationTimeoutError);
})(module_523.CodedError);
const legacyEventEmitter = new module_523.LegacyEventEmitter(module_774.default);
const onHandleNotification = "onHandleNotification";
const onHandleNotificationTimeout = "onHandleNotificationTimeout";
let c12 = null;
let c13 = null;
const NotificationTimeoutError_export = closure_8;

export { NotificationTimeoutError_export as NotificationTimeoutError };
export function setNotificationHandler(arg0) {
  let closure_12;
  let closure_13;
  let closure_0 = arg0;
  const tmp = _null;
  if (tmp) {
    _null.remove();
    _null = null;
  }
  const tmp5 = _null2;
  if (tmp5) {
    _null2.remove();
    _null2 = null;
  }
  if (arg0) {
    _null = legacyEventEmitter.addListener(onHandleNotification, (() => {
      closure_0 = closure_0.default(async function(arg0) {
        const id = arg0.id;
        if (module_774.default.handleNotificationAsync) {
          try {
            const tmp11 = await closure_0.handleNotification(closure_3_7.mapNotification(tmp));
            if (tmp11.shouldShowAlert) {
              const _console = console;
              console.warn("[expo-notifications]: `shouldShowAlert` is deprecated. Specify `shouldShowBanner` and / or `shouldShowList` instead.");
            }
            const _default = module_774.default;
            await _default.handleNotificationAsync(id, tmp11);
            const handleSuccess = closure_0.handleSuccess;
            if (handleSuccess != null) {
              handleSuccess(id);
            }
          } catch (tmp22) {
            const handleError2 = closure_0.handleError;
            if (handleError2 != null) {
              handleError2(id, tmp22);
            }
          }
        } else {
          const handleError = closure_0.handleError;
          if (handleError != null) {
            UnavailabilityError = UnavailabilityError.UnavailabilityError;
            const prototype = UnavailabilityError.prototype;
            const self = this;
            const self2 = this;
            const unavailabilityError = new UnavailabilityError("Notifications", "handleNotificationAsync");
            handleError(id, unavailabilityError);
          }
        }
      });
      return function(arg0) {
        return closure_0(...arguments);
      };
    })());
    let tmp11 = legacyEventEmitter;
    _null2 = legacyEventEmitter.addListener(onHandleNotificationTimeout, function(id) {
      id = id.id;
      const handleError = closure_0.handleError;
      let handleErrorResult;
      if (handleError != null) {
        const prototype = closure_1_8.prototype;
        const self = this;
        const self2 = this;
        const tmp7 = new closure_1_8(id, module_738.mapNotification(tmp));
        handleErrorResult = handleError(id, tmp7);
      }
      return handleErrorResult;
    });
  }
}
