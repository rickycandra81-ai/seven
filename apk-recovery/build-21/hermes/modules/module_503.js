// Module ID: 503
// Function ID: 6557
// Dependencies: [8, 9, 242, 89, 504, 51]

// Module 503
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _mod242 from "module_242" /* 242 */;
import PushNotificationManager2 from "PushNotificationManager" /* 504 */;
import get_Version from "get Version" /* 89 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_242 = _interopDefault(_mod242);
const PushNotificationManager = _interopDefault(PushNotificationManager2);
const invariant = _interopDefault(invariant2);
let _default = new module_242.default(null);
const map = new Map();
const tmp7 = (() => {
  class PushNotificationIOS {
    constructor(remote) {
      const self = this;
      PushNotificationIOS.default(this, self);
      this._data = {};
      this._remoteNotificationCompleteCallbackCalled = false;
      this._isRemote = remote.remote;
      if (this._isRemote) {
        self._notificationId = remote.notificationId;
      }
      if (remote.remote) {
        const _Object = Object;
        const keys = Object.keys(remote);
        const item = keys.forEach((item) => {
          if (item === "aps") {
            ({ alert: self._alert, sound: self._sound, badge: self._badgeCount, category: self._category, "content-available": self._contentAvailable, "thread-id": self._threadID } = remote[item]);
          } else {
            self._data[item] = remote[item];
          }
        });
      } else {
        ({ applicationIconBadgeNumber: self._badgeCount, soundName: self._sound, alertBody: self._alert, userInfo: self._data, category: self._category } = remote);
      }
    }
  }
  const entry = {
    key: "finish",
    value: function finish(arg0) {
      const self = this;
      if (this._isRemote) {
        if (self._notificationId) {
          if (!self._remoteNotificationCompleteCallbackCalled) {
            self._remoteNotificationCompleteCallbackCalled = true;
            invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
            _default = PushNotificationManager.default;
            const result = _default.onFinishRemoteNotification(self._notificationId, arg0);
          }
        }
      }
    }
  };
  const items = [entry, , , , , , , , ];
  const entry1 = {
    key: "getMessage",
    value: function getMessage() {
      return this._alert;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "getSound",
    value: function getSound() {
      return this._sound;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "getCategory",
    value: function getCategory() {
      return this._category;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getAlert",
    value: function getAlert() {
      return this._alert;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "getContentAvailable",
    value: function getContentAvailable() {
      return this._contentAvailable;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "getBadgeCount",
    value: function getBadgeCount() {
      return this._badgeCount;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "getData",
    value: function getData() {
      return this._data;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "getThreadID",
    value: function getThreadID() {
      return this._threadID;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "presentLocalNotification",
    value: function presentLocalNotification(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.presentLocalNotification(arg0);
    }
  };
  const items1 = [entry9, , , , , , , , , , , , , , , , ];
  const entry10 = {
    key: "scheduleLocalNotification",
    value: function scheduleLocalNotification(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.scheduleLocalNotification(arg0);
    }
  };
  items1[1] = entry10;
  const entry11 = {
    key: "cancelAllLocalNotifications",
    value: function cancelAllLocalNotifications() {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.cancelAllLocalNotifications();
    }
  };
  items1[2] = entry11;
  const entry12 = {
    key: "removeAllDeliveredNotifications",
    value: function removeAllDeliveredNotifications() {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.removeAllDeliveredNotifications();
    }
  };
  items1[3] = entry12;
  const entry13 = {
    key: "getDeliveredNotifications",
    value: function getDeliveredNotifications(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const deliveredNotifications = _default.getDeliveredNotifications(arg0);
    }
  };
  items1[4] = entry13;
  const entry14 = {
    key: "removeDeliveredNotifications",
    value: function removeDeliveredNotifications(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.removeDeliveredNotifications(arg0);
    }
  };
  items1[5] = entry14;
  const entry15 = {
    key: "setApplicationIconBadgeNumber",
    value: function setApplicationIconBadgeNumber(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.setApplicationIconBadgeNumber(arg0);
    }
  };
  items1[6] = entry15;
  const entry16 = {
    key: "getApplicationIconBadgeNumber",
    value: function getApplicationIconBadgeNumber(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const applicationIconBadgeNumber = _default.getApplicationIconBadgeNumber(arg0);
    }
  };
  items1[7] = entry16;
  const entry17 = {
    key: "cancelLocalNotifications",
    value: function cancelLocalNotifications(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const result = _default.cancelLocalNotifications(arg0);
    }
  };
  items1[8] = entry17;
  const entry18 = {
    key: "getScheduledLocalNotifications",
    value: function getScheduledLocalNotifications(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const scheduledLocalNotifications = _default.getScheduledLocalNotifications(arg0);
    }
  };
  items1[9] = entry18;
  const entry19 = {
    key: "addEventListener",
    value: function addEventListener(arg0, arg1) {
      let addListenerResult;
      let closure_0 = arg1;
      let tmp = arg0 === "notification";
      let tmp2 = tmp;
      _default = invariant.default;
      if (!tmp) {
        tmp2 = arg0 === "register";
      }
      if (!tmp2) {
        tmp2 = arg0 === "registrationError";
      }
      if (!tmp2) {
        tmp2 = arg0 === "localNotification";
      }
      _default(tmp2, "PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events");
      if (tmp) {
        addListenerResult = closure_1_4.addListener("remoteNotificationReceived", (arg0) => {
          const tmp = new closure_0(arg0);
          closure_0(tmp);
        });
      } else if (arg0 === "localNotification") {
        addListenerResult = closure_1_4.addListener("localNotificationReceived", (arg0) => {
          const tmp = new closure_0(arg0);
          closure_0(tmp);
        });
      } else if (arg0 === "register") {
        addListenerResult = closure_1_4.addListener("remoteNotificationsRegistered", (deviceToken) => {
          closure_0(deviceToken.deviceToken);
        });
      } else if (arg0 === "registrationError") {
        addListenerResult = closure_1_4.addListener("remoteNotificationRegistrationError", (arg0) => {
          closure_0(arg0);
        });
      }
      const result = map.set(arg0, addListenerResult);
    }
  };
  items1[10] = entry19;
  const entry20 = {
    key: "removeEventListener",
    value: function removeEventListener(arg0) {
      let tmp = arg0 === "notification";
      _default = invariant.default;
      if (!tmp) {
        tmp = arg0 === "register";
      }
      if (!tmp) {
        tmp = arg0 === "registrationError";
      }
      if (!tmp) {
        tmp = arg0 === "localNotification";
      }
      _default(tmp, "PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events");
      const value = map.get(arg0);
      if (value) {
        value.remove();
        map.delete(arg0);
      }
    }
  };
  items1[11] = entry20;
  const entry21 = {
    key: "requestPermissions",
    value: function requestPermissions(alert) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      return _default.requestPermissions({ alert: true, badge: true, sound: true });
    }
  };
  items1[12] = entry21;
  const entry22 = {
    key: "abandonPermissions",
    value: function abandonPermissions() {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      _default.abandonPermissions();
    }
  };
  items1[13] = entry22;
  const entry23 = {
    key: "checkPermissions",
    value: function checkPermissions(fn) {
      invariant.default(typeof fn === "function", "Must provide a valid callback");
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      _default.checkPermissions(fn);
    }
  };
  items1[14] = entry23;
  const entry24 = {
    key: "getInitialNotification",
    value: function getInitialNotification() {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const initialNotification = _default.getInitialNotification();
      return initialNotification.then(function(result) {
        let tmp = result;
        if (tmp) {
          const prototype = PushNotificationIOS.prototype;
          const self = this;
          const self2 = this;
          tmp = new PushNotificationIOS(result);
        }
        return tmp;
      });
    }
  };
  items1[15] = entry24;
  const entry25 = {
    key: "getAuthorizationStatus",
    value: function getAuthorizationStatus(arg0) {
      invariant.default(PushNotificationManager.default, "PushNotificationManager is not available.");
      _default = PushNotificationManager.default;
      const authorizationStatus = _default.getAuthorizationStatus(arg0);
    }
  };
  items1[16] = entry25;
  return _createClass.default(PushNotificationIOS, items, items1);
})();
tmp7.FetchResult = { NewData: "UIBackgroundFetchResultNewData", NoData: "UIBackgroundFetchResultNoData", ResultFailed: "UIBackgroundFetchResultFailed" };
let closure_6 = tmp7;

export default closure_6;
