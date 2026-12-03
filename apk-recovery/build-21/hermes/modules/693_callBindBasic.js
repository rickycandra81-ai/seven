// Module ID: 693
// Function ID: 8197
// Name: callBindBasic
// Dependencies: [694, 686]

// Module 693 (callBindBasic)
import callBindBasic from "callBindBasic" /* 694 */;
import module_686 from "module_686" /* 686 */;

try {
  let getDunder;
  const _Array = Array;
  let tmp = [].__proto__ === Array.prototype;
  let _module1Result = tmp && module_686;
  const tmp9 = tmp && module_686;
  if (_module1Result) {
    const _Object = Object;
    _module1Result = module_686(Object.prototype, "__proto__");
  }
  const _Object2 = Object;
  const tmp15 = getPrototypeOf;
  if (_module1Result) {
    if (typeof tmp13.get === "function") {
      const items = [_module1Result.get];
      getDunder = callBindBasic(items);
    }
    module.exports = getDunder;
  }
  getDunder = false;
  if (typeof tmp15 === "function") {
    getDunder = function getDunder(arg0) {
      let tmp2 = arg0;
      const tmp = getPrototypeOf;
      if (arg0 != null) {
        tmp2 = Object(arg0);
      }
      return tmp(tmp2);
    };
  }
} catch (tmp5) {
  throw tmp5;
}
