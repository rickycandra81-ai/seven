// Module ID: 684
// Function ID: 8182
// Name: sign
// Dependencies: [685]

// Module 684 (sign)
import module_685 from "module_685" /* 685 */;


export default function sign(arg0) {
  if (!module_685(arg0)) {
    if (arg0 !== 0) {
      let num2 = 1;
      if (arg0 < 0) {
        num2 = -1;
      }
      return num2;
    }
  }
  return arg0;
};
