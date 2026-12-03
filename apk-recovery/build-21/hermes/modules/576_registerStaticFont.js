// Module ID: 576
// Function ID: 6981
// Name: registerStaticFont
// Dependencies: [523, 572, 574]
// Exports: getServerResources, registerStaticFont, resetServerContext

// Module 576 (registerStaticFont)
import module_523 from "module_523" /* 523 */;
import module_572_mod from "module_572" /* 572 */;
import module_574 from "module_574" /* 574 */;

let tmp3;
let module_572 = module_572_mod;
if (!module_572) {
  tmp3 = { default: module_572 };
  const obj = { default: module_572 };
} else {
  tmp3 = module_572;
}
module_572 = tmp3;

export function getServerResources() {
  if (module_572.default.getServerResources) {
    const _default = module_572.default;
    return _default.getServerResources();
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-font", "getServerResources");
    throw unavailabilityError;
  }
}
export function resetServerContext() {
  if (module_572.default.resetServerContext) {
    const _default = module_572.default;
    return _default.resetServerContext();
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-font", "resetServerContext");
    throw unavailabilityError;
  }
}
export function registerStaticFont(c5, arr) {
  const tmp = arr;
  if (tmp) {
    const singleFontAsync = module_574.loadSingleFontAsync(c5, module_574.getAssetForSource(arr));
  } else {
    const CodedError = module_523.CodedError;
    const _HermesInternal = HermesInternal;
    const prototype = CodedError.prototype;
    const self = this;
    const self2 = this;
    const codedError = new CodedError("ERR_FONT_SOURCE", "Cannot load null or undefined font source: { \"" + c5 + "\": " + arr + " }. Expected asset of type `FontSource` for fontFamily of name: \"" + c5 + "\"");
    throw codedError;
  }
}
