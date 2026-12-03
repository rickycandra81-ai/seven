// Module ID: 9
// Function ID: 662
// Name: _createClass
// Dependencies: [10]

// Module 9 (_createClass)
import toPropertyKey from "toPropertyKey" /* 10 */;

function _defineProperties(exports, ownPropertyDescriptor) {
  let num;
  for (let num = 0; num < ownPropertyDescriptor.length; num = num + 1) {
    let tmp = ownPropertyDescriptor[num];
    let flag = tmp.enumerable;
    if (!flag) {
      flag = false;
    }
    tmp.enumerable = flag;
    tmp.configurable = true;
    if ("value" in tmp) {
      tmp.writable = true;
    }
    let _Object = Object;
    let definePropertyResult = Object.defineProperty(exports, toPropertyKey(tmp.key), tmp);
  }
}

export default function _createClass(exports, arg1, arg2) {
  if (arg1) {
    _defineProperties(exports.prototype, arg1);
  }
  if (arg2) {
    _defineProperties(exports, arg2);
  }
  Object.defineProperty(exports, "prototype", { writable: false });
  return exports;
};
