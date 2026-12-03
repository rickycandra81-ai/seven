// Module ID: 155
// Function ID: 1971
// Dependencies: [156]

// Module 155
import module_156_mod from "module_156" /* 156 */;

let tmp4;
let module_156 = module_156_mod;
if (!module_156) {
  tmp4 = { default: module_156 };
  const obj2 = { default: module_156 };
} else {
  tmp4 = module_156;
}
module_156 = tmp4;
let closure_1 = {
  register(arg0) {
    module_156.default("RCTEventEmitter", arg0);
  }
};

export default closure_1;
