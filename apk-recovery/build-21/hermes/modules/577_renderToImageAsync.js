// Module ID: 577
// Function ID: 6985
// Name: renderToImageAsync
// Dependencies: [67, 523, 74, 578]
// Exports: renderToImageAsync

// Module 577 (renderToImageAsync)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod578 from "module_578" /* 578 */;
import module_523 from "module_523" /* 523 */;
import react_native from "react-native" /* 74 */;

async function _renderToImageAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (module_578.default) {
    const obj = {};
    const renderToImageAsync = module_578.default.renderToImageAsync;
    const _default = module_578.default;
    const merged = Object.assign(arg1);
    let color;
    if (arg1 != null) {
      color = arg1.color;
    }
    let processColorResult;
    if (color) {
      processColorResult = closure_2_2.processColor(arg1.color);
    }
    obj["color"] = processColorResult;
    return yield renderToImageAsync(arg0, obj);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-font", "ExpoFontUtils.renderToImageAsync");
    throw unavailabilityError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_578 = _interopDefault(_mod578);

export function renderToImageAsync(arg0, arg1) {
  return _renderToImageAsync(...arguments);
}
