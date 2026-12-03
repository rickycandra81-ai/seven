// Module ID: 0
// Function ID: 594
// Dependencies: [1, 569]

// Module 0
import module_1 from "module_1" /* 1 */;
import module_569 from "module_569" /* 569 */;

let tmp2;
if (!module_569) {
  tmp2 = { default: module_569 };
  const obj = { default: module_569 };
} else {
  tmp2 = module_569;
}
const result = module_1.registerRootComponent(tmp2.default);
