// Module ID: 712
// Function ID: 8257
// Name: setFunctionLength
// Dependencies: [669, 713, 714, 686, 676]

// Module 712 (setFunctionLength)
import hasPropertyDescriptors from "hasPropertyDescriptors" /* 714 */;
import GetIntrinsic from "GetIntrinsic" /* 669 */;
import defineDataProperty from "defineDataProperty" /* 713 */;
import module_686 from "module_686" /* 686 */;
import module_676 from "module_676" /* 676 */;

let closure_1 = hasPropertyDescriptors();
let closure_4 = GetIntrinsic("%Math.floor%");

export default function setFunctionLength(fn, num) {
  if (typeof fn !== "function") {
    const prototype2 = module_676.prototype;
    const self3 = this;
    const self4 = this;
    const tmp15 = new module_676("`fn` is not a function");
    throw tmp15;
  } else {
    if (typeof num === "number") {
      if (num >= 0) {
        if (num <= 4294967295) {
          if (closure_4(num) === num) {
            let flag = true;
            if ("length" in fn) {
              flag = true;
              if (module_686) {
                const tmp4 = module_686(fn, "length");
                let flag3 = true;
                if (tmp4) {
                  flag3 = true;
                  if (!tmp4.configurable) {
                    flag3 = false;
                  }
                }
                flag = flag3;
                if (tmp4) {
                  flag = flag3;
                  if (!tmp4.writable) {
                    flag = flag3;
                  }
                }
              }
            }
            if (!flag) {
              return fn;
            }
            if (closure_1) {
              defineDataProperty(fn, "length", num, true, true);
            } else {
              defineDataProperty(fn, "length", num);
            }
          }
        }
      }
    }
    const prototype = module_676.prototype;
    const self = this;
    const self2 = this;
    const tmp12 = new module_676("`length` must be a positive 32-bit integer");
    throw tmp12;
  }
};
