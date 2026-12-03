// Module ID: 104
// Function ID: 1578
// Name: _superPropGet
// Dependencies: [105, 15]

// Module 104 (_superPropGet)
import _superPropBase from "_superPropBase" /* 105 */;
import _getPrototypeOf from "_getPrototypeOf" /* 15 */;

let closure_1;


export default function _superPropGet(arg0, arg1, arg2, arg3) {
  let closure_0 = arg2;
  let prototype = arg0;
  const tmp = closure_0;
  const tmp2 = closure_1;
  if (1 & arg3) {
    prototype = arg0.prototype;
  }
  const tmpResult = tmp(tmp2(prototype), arg1, arg2);
  closure_1 = tmpResult;
  let fn = tmpResult;
  if (2 & arg3) {
    fn = tmpResult;
    if ("function" === typeof tmpResult) {
      fn = (arg0) => closure_1.apply(closure_0, arg0);
    }
  }
  return fn;
};
