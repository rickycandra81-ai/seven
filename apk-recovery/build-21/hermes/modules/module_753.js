// Module ID: 753
// Function ID: 8501
// Dependencies: [67, 523]

// Module 753
import _mod523 from "module_523" /* 523 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;

let tmp4;
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  tmp4 = { default: _asyncToGenerator };
  const obj2 = { default: _asyncToGenerator };
} else {
  tmp4 = _asyncToGenerator;
}
_asyncToGenerator = tmp4;
const obj3 = {};
const requireNativeModuleResult = _mod523.requireNativeModule("ExpoBadgeModule");
const merged = Object.assign(requireNativeModuleResult);
obj3["setBadgeCountAsync"] = (() => {
  let badgeCountAsync;
  let closure_0;
  _asyncToGenerator = _asyncToGenerator.default(async (arg0, arg1) => await closure_2_1.setBadgeCountAsync(arg0));
  return function setBadgeCountAsync(arg0, arg1) {
    return closure_0(...arguments);
  };
})();

export default obj3;
