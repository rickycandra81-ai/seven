// Module ID: 665
// Function ID: 8149
// Name: isArguments
// Dependencies: [666, 668]

// Module 665 (isArguments)
import hasToStringTagShams from "hasToStringTagShams" /* 666 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;

let closure_0 = hasToStringTagShams();
let closure_1 = callBoundIntrinsic("Object.prototype.toString");
function isArguments(obj) {
  const tmp = closure_0;
  if (tmp) {
    if (obj) {
      if (typeof obj === "object") {
        const _Symbol = Symbol;
        if (Symbol.toStringTag in obj) {
          return false;
        }
      }
    }
  }
  return closure_1(obj) === "[object Arguments]";
}
let isArguments2 = function isArguments(callee) {
  if (isArguments(callee)) {
    return true;
  } else {
    const tmp2 = callee !== null && typeof callee === "object" && "length" in callee && typeof callee.length === "number" && callee.length >= 0 && closure_1(callee) !== "[object Array]" && "callee" in callee && closure_1(callee.callee) === "[object Function]";
    return tmp2;
  }
};
isArguments.isLegacyArguments = isArguments2;
if ((function() {
  return isArguments(arguments);
})()) {
  isArguments2 = isArguments;
}

export default isArguments2;
