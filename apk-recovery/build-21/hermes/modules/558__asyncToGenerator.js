// Module ID: 558
// Function ID: 6875
// Name: _asyncToGenerator
// Dependencies: [67, 523]
// Exports: downloadAsync

// Module 558 (_asyncToGenerator)
import _mod523 from "module_523" /* 523 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;

let tmp3;
async function _downloadAsync(arg0, arg1, arg2) {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    return React.downloadAsync(arg0, arg1, arg2);
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  const obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;
let closure_1 = _mod523.requireNativeModule("ExpoAsset");

export function downloadAsync(arg0, arg1, arg2) {
  return _downloadAsync(...arguments);
}
