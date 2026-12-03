// Module ID: 694
// Function ID: 8199
// Name: callBindBasic
// Dependencies: [695, 676, 697, 698]

// Module 694 (callBindBasic)
import bind from "bind" /* 695 */;
import module_676 from "module_676" /* 676 */;
import module_697 from "module_697" /* 697 */;
import module_698 from "module_698" /* 698 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      return module_698(bind, module_697, items);
    }
  }
  const tmp4 = new module_676("a function is required");
  throw tmp4;
};
