// Module ID: 704
// Function ID: 8219
// Dependencies: [668, 666, 701, 686]

// Module 704
import hasToStringTagShams from "hasToStringTagShams" /* 666 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;
import bind from "bind" /* 701 */;
import module_686 from "module_686" /* 686 */;

let isRegex;
const tmp2 = hasToStringTagShams();
if (tmp2) {
  let closure_2 = callBoundIntrinsic("RegExp.prototype.exec");
  let closure_3 = {};
  function throwRegexMarker() {
    throw closure_3;
  }
  const obj = { toString: throwRegexMarker, valueOf: throwRegexMarker };
  const _Symbol = Symbol;
  if (typeof Symbol.toPrimitive === "symbol") {
    const _Symbol2 = Symbol;
    obj[Symbol.toPrimitive] = throwRegexMarker;
  }
  isRegex = function isRegex(obj) {
    const tmp = obj;
    if (tmp) {
      if (typeof obj === "object") {
        const tmp5 = module_686(obj, "lastIndex");
        const tmp6 = tmp5 && bind(tmp5, "value");
        if (tmp6) {
          try {
            closure_2(obj, obj);
          } catch (tmp12) {
            return tmp12 === closure_3;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  };
} else {
  let closure_5 = callBoundIntrinsic("Object.prototype.toString");
  let c6 = "[object RegExp]";
  isRegex = function isRegex(arg0) {
    const tmp = arg0;
    if (tmp) {
      return closure_5(arg0) === c6;
    }
    return false;
  };
}

export default isRegex;
