// Module ID: 721
// Function ID: 8320
// Name: assign
// Dependencies: [722, 667, 668, 670]

// Module 721 (assign)
import hasSymbols from "hasSymbols" /* 667 */;
import keys2 from "keys2" /* 722 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;
import module_670 from "module_670" /* 670 */;

let tmp = hasSymbols();
let closure_1 = tmp;
let closure_3 = callBoundIntrinsic("Array.prototype.push");
let closure_4 = callBoundIntrinsic("Object.prototype.propertyIsEnumerable");
let prop = null;
if (tmp) {
  prop = module_670.getOwnPropertySymbols;
}

export default function assign(defaultResult, prototype) {
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  if (defaultResult == null) {
    const _TypeError = TypeError;
    prototype = TypeError.prototype;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("target must be an object");
    throw typeError;
  } else {
    const tmp28 = module_670(defaultResult);
    let num4 = 1;
    if (arguments.length === 1) {
      return tmp28;
    } else {
      while (num4 < arguments.length) {
        let tmp2 = module_670(arguments[num4]);
        let arr = keys2(tmp2);
        let tmp4 = closure_1;
        let tmp6 = tmp21;
        let num = tmp22;
        let tmp8 = tmp20;
        if (closure_1) {
          let tmp10 = module_670.getOwnPropertySymbols || prop;
          tmp4 = tmp10;
        }
        let tmp11 = tmp23;
        if (tmp4) {
          let tmp4Result = tmp4(tmp2);
          let num2 = 0;
          tmp6 = tmp4Result;
          num = 0;
          tmp11 = tmp23;
          if (0 < tmp4Result.length) {
            do {
              let tmp12 = tmp4Result[num2];
              if (closure_4(tmp2, tmp12)) {
                let tmp16 = closure_3(arr, tmp12);
              }
              num2 = num2 + 1;
              tmp6 = tmp4Result;
              tmp11 = tmp12;
              num = num2;
            } while (num2 < tmp4Result.length);
          }
        }
        let num3 = 0;
        if (0 < arr.length) {
          do {
            let tmp17 = arr[num3];
            if (closure_4(tmp2, tmp17)) {
              tmp28[tmp17] = tmp2[tmp17];
            }
            num3 = num3 + 1;
            tmp8 = tmp17;
          } while (num3 < arr.length);
        }
        num4 = num4 + 1;
        tmp20 = tmp8;
        tmp21 = tmp6;
        tmp22 = num;
        tmp23 = tmp11;
      }
      return tmp28;
    }
  }
};
