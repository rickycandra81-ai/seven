// Module ID: 711
// Function ID: 8255
// Name: callBind
// Dependencies: [712, 688, 694, 715]

// Module 711 (callBind)
import setFunctionLength from "setFunctionLength" /* 712 */;
import flag from "flag" /* 688 */;
import callBindBasic from "callBindBasic" /* 694 */;
import applyBind from "applyBind" /* 715 */;

const _exports = module.exports;
if (flag) {
  const obj = { value: applyBind };
  flag(_exports, "apply", obj);
} else {
  _exports.apply = applyBind;
}

export default function callBind(intrinsic) {
  const diff = 1 + intrinsic.length - (arguments.length - 1);
  let num = 0;
  const tmp = callBindBasic(arguments);
  const tmp3 = setFunctionLength;
  if (diff > 0) {
    num = diff;
  }
  return tmp3(tmp, num, true);
};
