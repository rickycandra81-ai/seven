// Module ID: 548
// Function ID: 6812
// Name: _asyncToGenerator
// Dependencies: [67]
// Exports: reloadAppAsync

// Module 548 (_asyncToGenerator)
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;

let tmp3;
async function _reloadAppAsync() {
  let defaultResult;
  let reloadAppAsyncResult;
  let str = "Reloaded from JS call";
  if (arguments.length > 0) {
    str = "Reloaded from JS call";
    if (arguments[0] !== undefined) {
      str = arguments[0];
    }
  }
  if (expo != null) {
    reloadAppAsyncResult = expo.reloadAppAsync(str);
  }
  yield reloadAppAsyncResult;
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  tmp3 = { default: _asyncToGenerator };
  const obj = { default: _asyncToGenerator };
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;

export function reloadAppAsync() {
  return _reloadAppAsync(...arguments);
}
