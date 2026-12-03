// Module ID: 325
// Function ID: 4708
// Dependencies: [326, 50]

// Module 325
import get2 from "get" /* 50 */;
import module_326 from "module_326" /* 326 */;

let obj2;
if (!module_326) {
  obj2 = { default: module_326 };
  const obj3 = { default: module_326 };
} else {
  obj2 = module_326;
}
const get = _interopNamespace(get2);
let value = null;
if (!obj2.default()) {
  value = get.get("NativeAnimatedModule");
}

export default closure_0;
