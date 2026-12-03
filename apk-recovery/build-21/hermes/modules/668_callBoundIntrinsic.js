// Module ID: 668
// Function ID: 8157
// Name: callBoundIntrinsic
// Dependencies: [669, 694]

// Module 668 (callBoundIntrinsic)
import GetIntrinsic from "GetIntrinsic" /* 669 */;
import callBindBasic from "callBindBasic" /* 694 */;

let items = [GetIntrinsic("%String.prototype.indexOf%")];
let closure_2 = callBindBasic(items);

export default function callBoundIntrinsic(arg0, flag) {
  const tmp = GetIntrinsic(arg0, flag);
  if (typeof tmp === "function") {
    if (closure_2(arg0, ".prototype.") > -1) {
      const items = [tmp];
      return callBindBasic(items);
    }
  }
  return tmp;
};
