// Module ID: 652
// Function ID: 7867
// Dependencies: [67, 523, 653, 654]
// Exports: getAndroidId, getInstallReferrerAsync, getInstallationTimeAsync, getIosApplicationReleaseTypeAsync, getIosIdForVendorAsync, getIosPushNotificationServiceEnvironmentAsync, getLastUpdateTimeAsync

// Module 652
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod654 from "module_654" /* 654 */;
import module_523 from "module_523" /* 523 */;
import module_653 from "module_653" /* 653 */;

async function _getInstallReferrerAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getInstallReferrerAsync) {
    const _default = module_654.default;
    return yield _default.getInstallReferrerAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getInstallReferrerAsync");
    throw unavailabilityError;
  }
}
async function _getIosIdForVendorAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getIosIdForVendorAsync) {
    const _default = module_654.default;
    return yield _default.getIosIdForVendorAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getIosIdForVendorAsync");
    throw unavailabilityError;
  }
}
async function _getIosApplicationReleaseTypeAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getApplicationReleaseTypeAsync) {
    const _default = module_654.default;
    return yield _default.getApplicationReleaseTypeAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getApplicationReleaseTypeAsync");
    throw unavailabilityError;
  }
}
async function _getIosPushNotificationServiceEnvironmentAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getPushNotificationServiceEnvironmentAsync) {
    const _default = module_654.default;
    return yield _default.getPushNotificationServiceEnvironmentAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getPushNotificationServiceEnvironmentAsync");
    throw unavailabilityError;
  }
}
async function _getInstallationTimeAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getInstallationTimeAsync) {
    const _default = module_654.default;
    const tmp5 = yield _default.getInstallationTimeAsync();
    const _Date = Date;
    const prototype2 = Date.prototype;
    const self3 = this;
    const self4 = this;
    const date = new Date(tmp5);
    return date;
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getInstallationTimeAsync");
    throw unavailabilityError;
  }
}
async function _getLastUpdateTimeAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_654.default.getLastUpdateTimeAsync) {
    const _default = module_654.default;
    const tmp5 = yield _default.getLastUpdateTimeAsync();
    const _Date = Date;
    const prototype2 = Date.prototype;
    const self3 = this;
    const self4 = this;
    const date = new Date(tmp5);
    return date;
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-application", "getLastUpdateTimeAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_654 = _interopDefault(_mod654);
let tmp8 = null;
if (module_654.default) {
  tmp8 = module_654.default.nativeApplicationVersion || null;
  const tmp9 = module_654.default.nativeApplicationVersion || null;
}
let closure_4 = tmp8;
let tmp10 = null;
if (module_654.default) {
  tmp10 = module_654.default.nativeBuildVersion || null;
}
let closure_5 = tmp10;
let tmp12 = null;
if (module_654.default) {
  tmp12 = module_654.default.applicationName || null;
}
let closure_6 = tmp12;
let tmp14 = null;
if (module_654.default) {
  tmp14 = module_654.default.applicationId || null;
}
let closure_7 = tmp14;

export const nativeApplicationVersion = closure_4;
export const nativeBuildVersion = closure_5;
export const applicationName = closure_6;
export const applicationId = closure_7;
export function getAndroidId() {
  return module_654.default.androidId;
}
export function getInstallReferrerAsync() {
  return _getInstallReferrerAsync(...arguments);
}
export function getIosIdForVendorAsync() {
  return _getIosIdForVendorAsync(...arguments);
}
export function getIosApplicationReleaseTypeAsync() {
  return _getIosApplicationReleaseTypeAsync(...arguments);
}
export function getIosPushNotificationServiceEnvironmentAsync() {
  return _getIosPushNotificationServiceEnvironmentAsync(...arguments);
}
export function getInstallationTimeAsync() {
  return _getInstallationTimeAsync(...arguments);
}
export function getLastUpdateTimeAsync() {
  return _getLastUpdateTimeAsync(...arguments);
}
export const ApplicationReleaseType = module_653.ApplicationReleaseType;
