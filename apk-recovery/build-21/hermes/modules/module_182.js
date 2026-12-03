// Module ID: 182
// Function ID: 2262
// Dependencies: [183, 179]
// Exports: getElementSibling

// Module 182
import _mod179 from "module_179" /* 179 */;
import module_183 from "module_183" /* 183 */;

let closure_3;


export function getElementSibling(parentNode, next) {
  parentNode = parentNode.parentNode;
  if (parentNode == null) {
    return null;
  } else {
    const childNodes = module_183.getChildNodes(parentNode);
    const index = childNodes.indexOf(parentNode);
    let num = -1;
    if (index === -1) {
      return null;
    } else {
      if (next === "next") {
        num = 1;
      }
      const sum = index + num;
      if (closure_3 == null) {
        closure_3 = _mod179.default;
      }
      let tmp5 = sum;
      if (childNodes[sum] != null) {
        let tmp7 = sum;
        tmp5 = sum;
        if (!(childNodes[sum] instanceof closure_3)) {
          const sum1 = tmp7 + num;
          tmp5 = sum1;
          while (childNodes[sum1] != null) {
            tmp7 = sum1;
            tmp5 = sum1;
            if (childNodes[sum1] instanceof closure_3) {
              break;
            }
          }
        }
      }
      let tmp10 = childNodes[tmp5];
      if (tmp10 == null) {
        tmp10 = null;
      }
      return tmp10;
    }
  }
}
