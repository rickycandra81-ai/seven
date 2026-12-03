// Module ID: 690
// Function ID: 8191
// Dependencies: [691, 692, 693]

// Module 690
import module_691 from "module_691" /* 691 */;
import module_692 from "module_692" /* 692 */;
import callBindBasic from "callBindBasic" /* 693 */;

let getProto;
if (module_691) {
  getProto = function getProto(arg0) {
    return module_691(arg0);
  };
} else if (module_692) {
  getProto = function getProto(arg0) {
    const tmp = arg0;
    if (tmp) {
      return module_692(arg0);
    }
    const typeError = new TypeError("getProto: not an object");
    throw typeError;
  };
} else {
  getProto = null;
  if (callBindBasic) {
    getProto = function getProto(items) {
      return callBindBasic(items);
    };
  }
}

export default getProto;
