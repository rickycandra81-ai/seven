// Module ID: 702
// Function ID: 8214
// Name: isGeneratorFunction
// Dependencies: [668, 703, 666, 690, 705]

// Module 702 (isGeneratorFunction)
import hasToStringTagShams from "hasToStringTagShams" /* 666 */;
import regexTester from "regexTester" /* 703 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;
import module_690 from "module_690" /* 690 */;
import module_705 from "module_705" /* 705 */;

let closure_0 = regexTester(/^\s*(?:function)?\*/);
let closure_1 = hasToStringTagShams();
let closure_3 = callBoundIntrinsic("Object.prototype.toString");
let closure_4 = callBoundIntrinsic("Function.prototype.toString");

export default function isGeneratorFunction(fn) {
  if (typeof fn !== "function") {
    return false;
  } else if (closure_0(closure_4(fn))) {
    return true;
  } else {
    const tmp3 = closure_1;
    if (tmp3) {
      const tmp5 = module_690;
      if (tmp5) {
        const tmp7 = module_705();
        const tmp8 = tmp7 && module_690(fn) === tmp7.prototype;
        return tmp8;
      } else {
        return false;
      }
    } else {
      return closure_3(fn) === "[object GeneratorFunction]";
    }
  }
};
