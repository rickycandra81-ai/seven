// Module ID: 68
// Function ID: 1221
// Dependencies: [67, 69, 70]
// Exports: loadBundleAsync

// Module 68
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;
import module_69 from "module_69" /* 69 */;
import module_70 from "module_70" /* 70 */;

let tmp3;
async function _loadBundleAsync(arg0) {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    return module_70.fetchThenEvalAsync(module_69.buildUrlForBundle(arg0));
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

export function loadBundleAsync(arg0) {
  return _loadBundleAsync(...arguments);
}
