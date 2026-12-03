// Module ID: 703
// Function ID: 8216
// Name: regexTester
// Dependencies: [668, 704, 676]

// Module 703 (regexTester)
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;
import module_704_mod from "module_704" /* 704 */;
import module_676 from "module_676" /* 676 */;

let module_704 = module_704_mod;
let closure_1 = callBoundIntrinsic("RegExp.prototype.exec");

export default function regexTester(arg0) {
  let closure_0;
  module_704 = arg0;
  if (module_704(arg0)) {
    return function test(formatted) {
      return closure_1_1(closure_0, formatted) !== null;
    };
  } else {
    const prototype = module_676.prototype;
    const self = this;
    const self2 = this;
    const tmp2 = new module_676("`regex` must be a RegExp");
    throw tmp2;
  }
};
