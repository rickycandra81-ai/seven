// Module ID: 659
// Function ID: 7931
// Dependencies: [38, 67, 660, 652, 523, 657]
// Exports: hasDeviceTokenChangedAsync, updateDevicePushTokenAsync

// Module 659
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod652 from "module_652" /* 652 */;
import _mod657 from "module_657" /* 657 */;
import ok from "ok" /* 660 */;
import module_523 from "module_523" /* 523 */;

function getLastRegisteredTokenDataAsync() {
  return _getLastRegisteredTokenDataAsync(...arguments);
}
async function _getLastRegisteredTokenDataAsync() {
  let defaultResult;
  try {
    if (module_657.default.getRegistrationInfoAsync) {
      const _default = module_657.default;
      const tmp4 = yield _default.getRegistrationInfoAsync();
      const tmp5 = tmp4;
      if (tmp5) {
        const _JSON = JSON;
        const parsed = JSON.parse(tmp4);
        let tmp10;
        if (parsed != null) {
          tmp10 = parsed[lastRegisteredDeviceToken];
        }
        let tmp12 = tmp10;
        if (tmp10 == null) {
          tmp12 = null;
        }
        return tmp12;
      } else {
        return null;
      }
    } else {
      return null;
    }
  } catch (err) {
    return null;
  }
}
function setLastRegisteredTokenDataAsync(arg0) {
  return _setLastRegisteredTokenDataAsync(...arguments);
}
async function _setLastRegisteredTokenDataAsync(arg0) {
  let defaultResult;
  try {
    if (module_657.default.getRegistrationInfoAsync) {
      if (module_657.default.setRegistrationInfoAsync) {
        let parsed;
        const _default = module_657.default;
        const tmp4 = yield _default.getRegistrationInfoAsync();
        const tmp5 = tmp4;
        if (tmp5) {
          const _JSON = JSON;
          parsed = JSON.parse(tmp4);
        } else {
          parsed = {};
        }
        parsed[lastRegisteredDeviceToken] = arg0;
        const _JSON2 = JSON;
        const setRegistrationInfoAsync = module_657.default.setRegistrationInfoAsync;
        const _default2 = module_657.default;
        yield setRegistrationInfoAsync(JSON.stringify(parsed));
      }
    }
  } catch (err) {
  }
}
async function _hasDeviceTokenChangedAsync(arg0) {
  let defaultResult;
  try {
    const tmp2 = yield closure_2_18();
    const tmp5 = yield closure_2_9();
    const tmp3 = tmp2;
    if (tmp5 == null) {
      return true;
    } else {
      const _Date = Date;
      const registeredAt = tmp6.registeredAt;
      let num = registeredAt;
      const timestamp = Date.now();
      if (registeredAt == null) {
        num = 0;
      }
      const diff = timestamp - num;
      if (diff >= 0) {
        if (tmp9 < React6) {
          let tmp15 = arg0.data !== tmp5.deviceToken;
          const tmp14 = arg0.data !== tmp5.deviceToken;
          if (!tmp15) {
            tmp15 = applicationId.applicationId !== tmp6.appId;
          }
          const tmp18 = tmp15 || tmp3 !== tmp6.development;
          const tmp21 = tmp18 || getTypeOfToken(arg0) !== tmp5.type;
          return tmp21;
        }
      }
      return true;
    }
  } catch (err) {
    return true;
  }
}
async function _updateDevicePushTokenAsync(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  let c2 = true;
  function retry() {
    c2 = true;
  }
  const tmp = (() => {
    let closure_0 = _asyncToGenerator.default(async (arg0) => {
      let obj3;
      const items = [shouldUseDevelopmentNotificationService(), getDeviceIdAsync()];
      defaultResult = _slicedToArray.default(await all(items), 2);
      const first = defaultResult[0];
      const str = defaultResult[1];
      const obj = { deviceId: str.toLowerCase(), development: first, deviceToken: closure_2_1.data, appId: module_652.applicationId, type: getTypeOfToken(closure_2_1) };
      try {
        const _fetch = fetch;
        const obj2 = { method: "POST", headers: obj3, body: JSON.stringify(obj), signal };
        obj3 = { "content-type": "application/json" };
        const _JSON = JSON;
        const tmp5 = await fetch(closure_5_6, obj2);
        if (!tmp5.ok) {
          console.debug("[expo-notifications] Error encountered while updating the device push token with the server:", await tmp5.text());
        }
        if (tmp5.ok) {
          const obj5 = { deviceToken: closure_2_1.data, appId: module_652.applicationId, development: first, type: getTypeOfToken(closure_2_1), registeredAt: Date.now() };
          const _Date = Date;
          await closure_5_11(obj5);
        }
        if (!tmp5.ok) {
          arg0();
        }
      } catch (tmp16) {
        if (typeof tmp16 === "object") {
          let name;
          if (tmp16 != null) {
            name = tmp17.name;
          }
        }
        const _console = console;
        console.warn("[expo-notifications] Error thrown while updating the device push token with the server:", tmp16);
        arg0();
      }
    });
    return function doUpdateDevicePushTokenAsync(arg0) {
      return closure_0(...arguments);
    };
  })();
  let closure_3 = ok.computeNextBackoffInterval(500, 0, { maxBackoff: 120000 });
  const tmp2 = c2;
  if (tmp2) {
    const tmp3 = globalThis;
    let num2 = 0;
    if (!arg0.aborted) {
      c2 = false;
      let tmp5 = yield tmp(retry);
      while (true) {
        let tmp7 = num2;
        if (c2) {
          tmp7 = num2;
          if (!arg0.aborted) {
            break;
          }
        }
        let tmp8 = c2;
        if (tmp8) {
          num2 = tmp7;
        }
      }
    }
  }
}
function getDeviceIdAsync() {
  return _getDeviceIdAsync(...arguments);
}
async function _getDeviceIdAsync() {
  let defaultResult;
  try {
    if (module_657.default.getInstallationIdAsync) {
      const _default = module_657.default;
      return yield _default.getInstallationIdAsync();
    } else {
      const UnavailabilityError = module_523.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("ExpoServerRegistrationModule", "getInstallationIdAsync");
      throw unavailabilityError;
    }
  } catch (tmp6) {
    const CodedError = module_523.CodedError;
    const _HermesInternal = HermesInternal;
    const prototype2 = CodedError.prototype;
    const self3 = this;
    const self4 = this;
    const codedError = new CodedError("ERR_NOTIFICATIONS_DEVICE_ID", "Could not fetch the installation ID of the application: " + tmp6 + ".");
    throw codedError;
  }
}
function getTypeOfToken(type) {
  type = type.type;
  if ("ios" === type) {
    return "apns";
  } else if ("android" === type) {
    return "fcm";
  } else {
    return type.type;
  }
}
function shouldUseDevelopmentNotificationService() {
  return _shouldUseDevelopmentNotificationService(...arguments);
}
async function _shouldUseDevelopmentNotificationService() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    return false;
  }
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_652 = _interopNamespace(_mod652);
const module_657 = _interopDefault(_mod657);
let c6 = "https://exp.host/--/api/v2/push/updateDeviceToken";
const lastRegisteredDeviceToken = "lastRegisteredDeviceToken";
let c8 = 604800000;

export function hasDeviceTokenChangedAsync(arg0) {
  return _hasDeviceTokenChangedAsync(...arguments);
}
export function updateDevicePushTokenAsync(signal, arg1) {
  return _updateDevicePushTokenAsync(...arguments);
}
