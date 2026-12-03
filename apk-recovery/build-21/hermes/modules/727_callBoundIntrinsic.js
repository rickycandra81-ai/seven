// Module ID: 727
// Function ID: 8339
// Name: callBoundIntrinsic
// Dependencies: [669, 711]

// Module 727 (callBoundIntrinsic)
import GetIntrinsic from "GetIntrinsic" /* 669 */;
import callBind from "callBind" /* 711 */;

let closure_2 = callBind(GetIntrinsic("String.prototype.indexOf"));

export default function callBoundIntrinsic(arg0, flag) {
  const tmp = GetIntrinsic(arg0, flag);
  if (typeof tmp === "function") {
    if (closure_2(arg0, ".prototype.") > -1) {
      return callBind(tmp);
    }
  }
  return tmp;
};
