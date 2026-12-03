// Module ID: 553
// Function ID: 6841
// Dependencies: [554, 523, 557]
// Exports: getLocalAssets, getManifest2

// Module 553
import module_554_mod from "module_554" /* 554 */;
import module_523 from "module_523" /* 523 */;
import module_557 from "module_557" /* 557 */;

let localAssets;

let requireNativeModuleResult;
let tmp5;
let module_554 = module_554_mod;
if (!module_554) {
  tmp5 = { default: module_554 };
  const obj3 = { default: module_554 };
} else {
  tmp5 = module_554;
}
module_554 = tmp5;
const result = module_523.requireOptionalNativeModule("ExpoUpdates");
try {
  let isUsingEmbeddedAssets;
  requireNativeModuleResult = module_523.requireNativeModule("ExpoGo");
  let isEnabled;
  if (result != null) {
    isEnabled = result.isEnabled;
  }
  let tmp12 = !tmp11;
  if (result != null) {
    isUsingEmbeddedAssets = result.isUsingEmbeddedAssets;
  }
  if (isEnabled) {
    tmp12 = !isUsingEmbeddedAssets;
  }
  let closure_2 = requireNativeModuleResult != null || tmp12;
  let manifestBaseUrl = null;
  const tmp13 = requireNativeModuleResult != null || tmp12;
  if (tmp5.default.experienceUrl) {
    manifestBaseUrl = module_557.getManifestBaseUrl(tmp5.default.experienceUrl);
  }
} catch (err) {
  requireNativeModuleResult = null;
}

export const IS_ENV_WITH_LOCAL_ASSETS = closure_2;
export function getLocalAssets() {
  localAssets = undefined;
  if (localAssets != null) {
    localAssets = localAssets.localAssets;
  }
  if (localAssets == null) {
    localAssets = {};
  }
  return localAssets;
}
export function getManifest2() {
  return module_554.default.__unsafeNoWarnManifest2;
}
export { manifestBaseUrl };
