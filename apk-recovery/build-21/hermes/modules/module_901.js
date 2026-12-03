// Module ID: 901
// Function ID: 9848
// Dependencies: [523, 902]

// Module 901
import module_523 from "module_523" /* 523 */;
import module_902 from "module_902" /* 902 */;

let tmp4;
if (!module_902) {
  tmp4 = { default: module_902 };
  const obj2 = { default: module_902 };
} else {
  tmp4 = module_902;
}
let _default = module_523.requireOptionalNativeModule("ExponentFileSystem");
if (_default == null) {
  _default = tmp4.default;
}

export default _default;
