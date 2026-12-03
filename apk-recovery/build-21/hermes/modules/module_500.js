// Module ID: 500
// Function ID: 6529
// Dependencies: [67, 8, 9, 266, 501, 51, 89]

// Module 500
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import get_Version from "get Version" /* 89 */;
import DialogManagerAndroid2 from "DialogManagerAndroid" /* 266 */;
import PermissionsAndroid2 from "PermissionsAndroid" /* 501 */;

const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const DialogManagerAndroid = _interopDefault(DialogManagerAndroid2);
const PermissionsAndroid = _interopDefault(PermissionsAndroid2);
const invariant = _interopDefault(invariant2);
let _default = get_Version.default;
const RESULTS = Object.freeze({ GRANTED: "granted", DENIED: "denied", NEVER_ASK_AGAIN: "never_ask_again" });
const PERMISSIONS = Object.freeze({ READ_CALENDAR: "android.permission.READ_CALENDAR", WRITE_CALENDAR: "android.permission.WRITE_CALENDAR", CAMERA: "android.permission.CAMERA", READ_CONTACTS: "android.permission.READ_CONTACTS", WRITE_CONTACTS: "android.permission.WRITE_CONTACTS", GET_ACCOUNTS: "android.permission.GET_ACCOUNTS", ACCESS_FINE_LOCATION: "android.permission.ACCESS_FINE_LOCATION", ACCESS_COARSE_LOCATION: "android.permission.ACCESS_COARSE_LOCATION", ACCESS_BACKGROUND_LOCATION: "android.permission.ACCESS_BACKGROUND_LOCATION", RECORD_AUDIO: "android.permission.RECORD_AUDIO", READ_PHONE_STATE: "android.permission.READ_PHONE_STATE", CALL_PHONE: "android.permission.CALL_PHONE", READ_CALL_LOG: "android.permission.READ_CALL_LOG", WRITE_CALL_LOG: "android.permission.WRITE_CALL_LOG", ADD_VOICEMAIL: "com.android.voicemail.permission.ADD_VOICEMAIL", READ_VOICEMAIL: "com.android.voicemail.permission.READ_VOICEMAIL", WRITE_VOICEMAIL: "com.android.voicemail.permission.WRITE_VOICEMAIL", USE_SIP: "android.permission.USE_SIP", PROCESS_OUTGOING_CALLS: "android.permission.PROCESS_OUTGOING_CALLS", BODY_SENSORS: "android.permission.BODY_SENSORS", BODY_SENSORS_BACKGROUND: "android.permission.BODY_SENSORS_BACKGROUND", SEND_SMS: "android.permission.SEND_SMS", RECEIVE_SMS: "android.permission.RECEIVE_SMS", READ_SMS: "android.permission.READ_SMS", RECEIVE_WAP_PUSH: "android.permission.RECEIVE_WAP_PUSH", RECEIVE_MMS: "android.permission.RECEIVE_MMS", READ_EXTERNAL_STORAGE: "android.permission.READ_EXTERNAL_STORAGE", READ_MEDIA_IMAGES: "android.permission.READ_MEDIA_IMAGES", READ_MEDIA_VIDEO: "android.permission.READ_MEDIA_VIDEO", READ_MEDIA_AUDIO: "android.permission.READ_MEDIA_AUDIO", READ_MEDIA_VISUAL_USER_SELECTED: "android.permission.READ_MEDIA_VISUAL_USER_SELECTED", WRITE_EXTERNAL_STORAGE: "android.permission.WRITE_EXTERNAL_STORAGE", BLUETOOTH_CONNECT: "android.permission.BLUETOOTH_CONNECT", BLUETOOTH_SCAN: "android.permission.BLUETOOTH_SCAN", BLUETOOTH_ADVERTISE: "android.permission.BLUETOOTH_ADVERTISE", ACCESS_MEDIA_LOCATION: "android.permission.ACCESS_MEDIA_LOCATION", ACCEPT_HANDOVER: "android.permission.ACCEPT_HANDOVER", ACTIVITY_RECOGNITION: "android.permission.ACTIVITY_RECOGNITION", ANSWER_PHONE_CALLS: "android.permission.ANSWER_PHONE_CALLS", READ_PHONE_NUMBERS: "android.permission.READ_PHONE_NUMBERS", UWB_RANGING: "android.permission.UWB_RANGING", POST_NOTIFICATIONS: "android.permission.POST_NOTIFICATIONS", NEARBY_WIFI_DEVICES: "android.permission.NEARBY_WIFI_DEVICES" });
const tmp3 = (() => {
  class PermissionsAndroidImpl {
    constructor() {
      _classCallCheck.default(this, PermissionsAndroidImpl);
      this.PERMISSIONS = PERMISSIONS;
      this.RESULTS = RESULTS;
    }
  }
  const entry = {
    key: "checkPermission",
    value: function checkPermission(arg0) {
      console.warn("\"PermissionsAndroid.checkPermission\" is deprecated. Use \"PermissionsAndroid.check\" instead");
      invariant.default(PermissionsAndroid.default, "PermissionsAndroid is not installed correctly.");
      const _default = PermissionsAndroid.default;
      return _default.checkPermission(arg0);
    }
  };
  const items = [entry, , , , ];
  const entry1 = {
    key: "check",
    value: function check(arg0) {
      invariant.default(PermissionsAndroid.default, "PermissionsAndroid is not installed correctly.");
      const _default = PermissionsAndroid.default;
      return _default.checkPermission(arg0);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "requestPermission",
    value: (() => {
      let closure_0 = PermissionsAndroidImpl.default(async function(arg0, arg1) {
        const self = this;
        console.warn("\"PermissionsAndroid.requestPermission\" is deprecated. Use \"PermissionsAndroid.request\" instead");
        return (await self.request(arg0, arg1)) === self.RESULTS.GRANTED;
      });
      return function requestPermission(arg0, arg1) {
        return closure_0(...arguments);
      };
    })()
  };
  let _default = _createClass.default;
  items[2] = entry2;
  const entry3 = {
    key: "request",
    value: (() => {
      let closure_0 = PermissionsAndroidImpl.default(async function(arg0, arg1) {
        closure_0 = arg0;
        let closure_1 = arg1;
        let defaultResult = invariant.default(PermissionsAndroid.default, "PermissionsAndroid is not installed correctly.");
        if (arg1) {
          let _default = PermissionsAndroid.default;
          if (await _default.shouldShowRequestPermissionRationale(arg0)) {
            if (DialogManagerAndroid.default) {
              const self = this;
              const self2 = this;
              const promise = new Promise((arg0, defaultResult) => {
                closure_0 = arg0;
                const obj = {};
                const merged = Object.assign(defaultResult);
                let _default = DialogManagerAndroid.default;
                _default.showAlert(obj, () => {
                  const error = new Error("Error showing rationale");
                  return defaultResult(error);
                }, () => {
                  const _default = PermissionsAndroid.default;
                  return closure_0(_default.requestPermission(closure_0));
                });
              });
              return promise;
            }
          }
        }
        const _default2 = PermissionsAndroid.default;
        return _default2.requestPermission(arg0);
      });
      return function request(arg0, arg1) {
        return closure_0(...arguments);
      };
    })()
  };
  items[3] = entry3;
  const entry4 = {
    key: "requestMultiple",
    value: function requestMultiple(arg0) {
      invariant.default(PermissionsAndroid.default, "PermissionsAndroid is not installed correctly.");
      const _default = PermissionsAndroid.default;
      return _default.requestMultiplePermissions(arg0);
    }
  };
  items[4] = entry4;
  return _default(PermissionsAndroidImpl, items);
})();
let closure_8 = new tmp3();
new tmp3();

export default closure_8;
