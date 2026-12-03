// Module ID: 651
// Function ID: 7841
// Dependencies: [67, 652, 554, 523, 655, 657, 647]

// Module 651
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod554 from "module_554" /* 554 */;
import _mod647 from "module_647" /* 647 */;
import _mod652 from "module_652" /* 652 */;
import _mod657 from "module_657" /* 657 */;
import module_523 from "module_523" /* 523 */;
import module_655 from "__handlePersistedRegistrationInfoAsync" /* 655 */;

function getExpoPushTokenAsync() {
  return _getExpoPushTokenAsync(...arguments);
}
async function _getExpoPushTokenAsync() {
  let applicationId;
  let autoServerRegistrationEnabledAsync;
  let defaultResult;
  let obj3;
  if (arguments.length > 0) {
    let first;
    if (arguments[0] !== undefined) {
      first = arguments[0];
    }
    const devicePushToken = first.devicePushToken;
    if (devicePushToken) {
      if (first.deviceId) {
        let projectId = tmp.projectId;
        if (!projectId) {
          const easConfig = module_554.default.easConfig;
          let projectId1;
          if (easConfig != null) {
            projectId1 = easConfig.projectId;
          }
          projectId = projectId1;
        }
        if (!projectId) {
          const expoConfig = module_554.default.expoConfig;
          let projectId2;
          if (expoConfig != null) {
            const extra = expoConfig.extra;
            if (extra != null) {
              const eas = extra.eas;
              if (eas != null) {
                projectId2 = eas.projectId;
              }
            }
          }
          projectId = projectId2;
        }
        if (projectId) {
          applicationId = tmp.applicationId || applicationId.applicationId;
          if (applicationId) {
            const type = tmp.type || getTypeOfToken(devicePushToken);
            const development = tmp.development;
            if (development) {
              let baseUrl = tmp.baseUrl;
              if (baseUrl == null) {
                baseUrl = React5;
              }
              let url = tmp.url;
              if (url == null) {
                const _HermesInternal = HermesInternal;
                url = "" + baseUrl + "push/getExpoPushToken";
              }
              const obj = { type, deviceId: first.deviceId.toLowerCase(), development, appId: applicationId, deviceToken: getDeviceToken(devicePushToken), projectId };
              const _fetch = fetch;
              const obj2 = { method: "POST", headers: obj3, body: JSON.stringify(obj) };
              obj3 = { "content-type": "application/json" };
              const _JSON = JSON;
              const response = fetch(url, obj2);
              const tmp36 = yield response.catch((error) => {
                const codedError = new module_523.CodedError("ERR_NOTIFICATIONS_NETWORK_ERROR", "Error encountered while fetching Expo token: " + error + ".");
                throw codedError;
              });
              if (tmp36.ok) {
                try {
                  if (!first.url) {
                    if (!first.baseUrl) {
                      return yield closure_2_4.setAutoServerRegistrationEnabledAsync(true);
                    }
                  }
                  const _console = console;
                  console.debug("[expo-notifications] Since the URL endpoint to register in has been customized in the options, expo-notifications won't try to auto-update the device push token on the server.");
                  const obj4 = { type: "expo", data: tmp49 };
                  return obj4;
                } catch (tmp53) {
                  const _console2 = console;
                  console.warn("[expo-notifications] Could not enable automatically registering new device tokens with the Expo notification service", tmp53);
                }
              } else {
                const status = obj5.statusText || obj5.status;
                try {
                  const tmp40 = yield tmp36.text();
                  const CodedError3 = module_523.CodedError;
                  const _HermesInternal2 = HermesInternal;
                  const prototype3 = CodedError3.prototype;
                  const self5 = this;
                  const self6 = this;
                  const codedError3 = new CodedError3("ERR_NOTIFICATIONS_SERVER_ERROR", "Error encountered while fetching Expo token, expected an OK response, received: " + tmp39 + " (body: \"" + tmp40 + "\").");
                  throw codedError3;
                } catch (err) {
                }
              }
            } else {
              const tmp28 = yield closure_2_16();
              return tmp28;
            }
          } else {
            const CodedError2 = module_523.CodedError;
            const prototype2 = CodedError2.prototype;
            const self3 = this;
            const self4 = this;
            const codedError2 = new CodedError2("ERR_NOTIFICATIONS_NO_APPLICATION_ID", "No \"applicationId\" found. If it can't be inferred from native configuration by expo-application, you have to pass it in yourself.");
            throw codedError2;
          }
        } else {
          const CodedError = module_523.CodedError;
          const prototype = CodedError.prototype;
          const self = this;
          const self2 = this;
          let codedError = new CodedError("ERR_NOTIFICATIONS_NO_EXPERIENCE_ID", "No \"projectId\" found. If \"projectId\" can't be inferred from the manifest (for instance, in bare workflow), you have to pass it in yourself.");
          throw codedError;
        }
      } else {
        const tmp7 = yield closure_2_13();
        return tmp7;
      }
    } else {
      const tmp3 = yield closure_2_6.default();
      return tmp3;
    }
  }
  first = {};
}
function parseResponse(arg0) {
  return _parseResponse(...arguments);
}
async function _parseResponse(arg0) {
  let defaultResult;
  try {
    return yield arg0.json();
  } catch (err) {
    try {
      const CodedError = module_523.CodedError;
      const _HermesInternal = HermesInternal;
      const prototype = CodedError.prototype;
      const self = this;
      const self2 = this;
      const codedError = new CodedError("ERR_NOTIFICATIONS_SERVER_ERROR", "Expected a JSON response from server when fetching Expo token, received body: " + JSON.stringify(yield arg0.text()) + ".");
      throw codedError;
    } catch (err) {
      const CodedError2 = module_523.CodedError;
      const _JSON = JSON;
      const _HermesInternal2 = HermesInternal;
      const prototype2 = CodedError2.prototype;
      const self3 = this;
      const self4 = this;
      const codedError2 = new CodedError2("ERR_NOTIFICATIONS_SERVER_ERROR", "Expected a JSON response from server when fetching Expo token, received response: " + JSON.stringify(arg0) + ".");
      throw codedError2;
    }
  }
}
function getExpoPushToken(data) {
  const tmp = data;
  if (tmp) {
    if (typeof data === "object") {
      if (data.data) {
        if (typeof data.data === "object") {
          if (data.data.expoPushToken) {
            if (typeof data.data.expoPushToken === "string") {
              return data.data.expoPushToken;
            }
          }
        }
      }
    }
  }
  const codedError = new module_523.CodedError("ERR_NOTIFICATIONS_SERVER_ERROR", "Malformed response from server, expected \"{ data: { expoPushToken: string } }\", received: " + JSON.stringify(data, null, 2) + ".");
  throw codedError;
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
    const codedError = new CodedError("ERR_NOTIF_DEVICE_ID", "Could not have fetched installation ID of the application: " + tmp6 + ".");
    throw codedError;
  }
}
function getDeviceToken(data) {
  if (typeof data.data === "string") {
    return data.data;
  } else {
    const _JSON = JSON;
    return JSON.stringify(data.data);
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
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_652 = _interopNamespace(_mod652);
const module_554 = _interopDefault(_mod554);
const module_657 = _interopDefault(_mod657);
const module_647 = _interopDefault(_mod647);
let c7 = "https://exp.host/--/api/v2/";

export default getExpoPushTokenAsync;
