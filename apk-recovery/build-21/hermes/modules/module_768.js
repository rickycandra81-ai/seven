// Module ID: 768
// Function ID: 8604
// Dependencies: [67, 523, 769, 738]
// Exports: addNotificationReceivedListener, addNotificationResponseClearedListener, addNotificationResponseReceivedListener, addNotificationsDroppedListener, clearLastNotificationResponseAsync, getLastNotificationResponseAsync

// Module 768
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod769 from "module_769" /* 769 */;
import module_523 from "module_523" /* 523 */;
import module_738 from "module_738" /* 738 */;

async function _getLastNotificationResponseAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    return getLastNotificationResponse();
  }
}
function getLastNotificationResponse() {
  if (module_769.default.getLastNotificationResponse) {
    const _default = module_769.default;
    const lastNotificationResponse = _default.getLastNotificationResponse();
    const result = lastNotificationResponse && module_738.mapNotificationResponse(lastNotificationResponse);
    return result;
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "getLastNotificationResponse");
    throw unavailabilityError;
  }
}
async function _clearLastNotificationResponseAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    clearLastNotificationResponse();
  }
}
function clearLastNotificationResponse() {
  if (module_769.default.clearLastNotificationResponse) {
    const _default = module_769.default;
    const result = _default.clearLastNotificationResponse();
    legacyEventEmitter.emit(onDidClearNotificationResponse, []);
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ExpoNotifications", "clearLastNotificationResponse");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_769 = _interopDefault(_mod769);
const legacyEventEmitter = new module_523.LegacyEventEmitter(module_769.default);
const onDidReceiveNotification = "onDidReceiveNotification";
const onNotificationsDeleted = "onNotificationsDeleted";
const onDidReceiveNotificationResponse = "onDidReceiveNotificationResponse";
const onDidClearNotificationResponse = "onDidClearNotificationResponse";
let c9 = "expo.modules.notifications.actions.DEFAULT";

export const DEFAULT_ACTION_IDENTIFIER = c9;
export function addNotificationReceivedListener(arg0) {
  let closure_0 = arg0;
  return legacyEventEmitter.addListener(onDidReceiveNotification, (notification) => {
    closure_0(module_738.mapNotification(notification));
  });
}
export function addNotificationsDroppedListener(arg0) {
  return legacyEventEmitter.addListener(onNotificationsDeleted, arg0);
}
export function addNotificationResponseReceivedListener(arg0) {
  let closure_0 = arg0;
  return legacyEventEmitter.addListener(onDidReceiveNotificationResponse, (lastNotificationResponse) => {
    closure_0(module_738.mapNotificationResponse(lastNotificationResponse));
  });
}
export function getLastNotificationResponseAsync() {
  return _getLastNotificationResponseAsync(...arguments);
}
export { getLastNotificationResponse };
export function clearLastNotificationResponseAsync() {
  return _clearLastNotificationResponseAsync(...arguments);
}
export { clearLastNotificationResponse };
export function addNotificationResponseClearedListener(arg0) {
  return legacyEventEmitter.addListener(onDidClearNotificationResponse, arg0);
}
