// Module ID: 88
// Function ID: 1477
// Dependencies: [89, 92, 94]

// Module 88
import get_Version from "get Version" /* 89 */;
import _mod92 from "module_92" /* 92 */;
import _mod94 from "module_94" /* 94 */;

get_Version.default;
let closure_2 = _mod92.default;
function processColor(arg0) {
  if (arg0 !== undefined) {
    if (arg0 !== null) {
      const tmp3 = closure_2(arg0);
      if (tmp3 !== null) {
        if (tmp3 !== undefined) {
          if (typeof tmp3 === "object") {
            const processColorObjectResult = _mod94.processColorObject(tmp3);
            if (processColorObjectResult != null) {
              return processColorObjectResult;
            }
          }
          if (typeof tmp3 !== "number") {
            return null;
          } else {
            return (tmp3 << 24 | tmp3 >>> 8) >>> 0 | 0;
          }
        }
      }
    }
  }
  return arg0;
}

export default processColor;
