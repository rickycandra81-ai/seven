// Module ID: 645
// Function ID: 7733
// Name: requestNotificationPermission
// Dependencies: [67, 646]
// Exports: armRest, notifyHydrate, notifyPR, notifyRestDone, onNotificationTap, requestNotificationPermission

// Module 645 (requestNotificationPermission)
import _mod646 from "module_646" /* 646 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;

let tmp3;
async function _requestNotificationPermission() {
  let defaultResult;
  try {
    if (yield closure_2_1.getPermissionsAsync().status !== "granted") {
      yield closure_2_1.requestPermissionsAsync();
    }
  } catch (err) {
  }
}
function restAlarmArmed() {
  return c5;
}
async function _armRest(arg0, arg1) {
  let defaultResult;
  let obj2;
  let obj3;
  let obj4;
  let str;
  let str2;
  yield closure_2_10();
  const rounded = Math.round((arg0 - Date.now()) / 1000);
  if (rounded > 0) {
    try {
      const obj = { content: obj2, trigger: obj4 };
      obj2 = { title: str, body: str2, data: obj3 };
      str = "Rest over";
      const scheduleNotificationAsync = module_646.scheduleNotificationAsync;
      if (arg1) {
        str = "Next exercise";
      }
      str2 = "Time for the next set.";
      if (arg1) {
        str2 = "Rest is done \u2014 start the next exercise.";
      }
      obj3 = { tag };
      obj4 = { type: module_646.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: rounded, repeats: false };
      c5 = yield scheduleNotificationAsync(obj);
    } catch (err) {
      c5 = null;
    }
  }
}
function disarmRest() {
  return _disarmRest(...arguments);
}
async function _disarmRest() {
  let defaultResult;
  c5 = null;
  if (c5) {
    try {
      yield closure_2_1.cancelScheduledNotificationAsync(tmp2);
      yield closure_2_1.dismissNotificationAsync(c5);
    } catch (err) {
    }
  }
}
async function _notifyRestDone() {
  let defaultResult;
  if (!restAlarmArmed()) {
    yield closure_2_15(closure_2_2, "Rest over", "Time for the next set.");
  }
}
async function _notifyHydrate(arg0) {
  let defaultResult;
  yield closure_2_15(closure_2_3, "Drink water", "You\u2019ve finished " + arg0 + " exercises today. Take a water break.");
}
async function _notifyPR(arg0, arg1) {
  let defaultResult;
  yield closure_2_15(closure_2_4, "New PR", arg0 + " \u00B7 " + arg1);
}
function show(arg0, arg1, arg2) {
  return _show(...arguments);
}
async function _show(tag, title, body) {
  let defaultResult;
  let obj2;
  let obj3;
  try {
    const tmp4 = React4[tag];
    if (tmp4) {
      const result = module_646.dismissNotificationAsync(tmp3);
      yield result.catch(() => {

      });
    }
    const obj = { content: obj2, trigger: null };
    obj2 = { title, body, data: obj3 };
    obj3 = { tag };
    React4[tag] = yield closure_2_1.scheduleNotificationAsync(obj);
  } catch (err) {
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  let obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;
let module_646 = _interopNamespace(_mod646);
let obj3 = {
  handleNotification: (() => {
    let closure_0;
    _asyncToGenerator = _asyncToGenerator.default(async () => obj ? obj.resume() : { shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false });
    return function handleNotification() {
      return closure_0(...arguments);
    };
  })()
};
let result = module_646.setNotificationHandler(obj3);
let c2 = "seven-rest";
let c3 = "seven-hydrate";
let c4 = "seven-pr";
let c5 = null;
let closure_6 = {};

export function requestNotificationPermission() {
  return _requestNotificationPermission(...arguments);
}
export { restAlarmArmed };
export function armRest(sum1, arg1) {
  return _armRest(...arguments);
}
export { disarmRest };
export function notifyRestDone() {
  return _notifyRestDone(...arguments);
}
export function notifyHydrate(sum) {
  return _notifyHydrate(...arguments);
}
export function notifyPR(arg0, arg1) {
  return _notifyPR(...arguments);
}
export function onNotificationTap(arg0) {
  let closure_1;
  let closure_0 = arg0;
  module_646 = module_646.addNotificationResponseReceivedListener((notification) => {
    const tag = (notification.notification.request.content.data || {}).tag;
    if (typeof tag === "string") {
      closure_0(tag);
    }
  });
  return () => closure_1.remove();
}
