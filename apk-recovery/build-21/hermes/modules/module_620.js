// Module ID: 620
// Function ID: 7435
// Dependencies: [621, 625]

// Module 620
import module_621_mod from "module_621" /* 621 */;
import module_625 from "module_625" /* 625 */;

let tmp5;
let module_621 = module_621_mod;
if (!module_621) {
  tmp5 = { default: module_621 };
  const obj3 = { default: module_621 };
} else {
  tmp5 = module_621;
}
module_621 = tmp5.default;

export const useAsyncStorage = module_625.useAsyncStorage;
export default module_621;
