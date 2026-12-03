// Module ID: 730
// Function ID: 8380
// Name: defineProperties
// Dependencies: [722, 713, 714]

// Module 730 (defineProperties)
import hasPropertyDescriptors from "hasPropertyDescriptors" /* 714 */;
import keys2 from "keys2" /* 722 */;
import defineDataProperty from "defineDataProperty" /* 713 */;

let tmp = typeof Symbol === "function";
if (tmp) {
  const _Symbol = Symbol;
  tmp = typeof Symbol("foo") === "symbol";
}
let closure_1 = tmp;
function isFunction(fn) {
  const tmp = typeof fn === "function" && toString.call(fn) === "[object Function]";
  return tmp;
}
let tmp2 = hasPropertyDescriptors();
let closure_6 = tmp2;
function defineProperty(exports, __esModule, ownPropertyDescriptor, fn) {
  if (closure_6) {
    defineDataProperty(exports, __esModule, ownPropertyDescriptor, true);
  } else {
    defineDataProperty(exports, __esModule, ownPropertyDescriptor);
  }
}
function defineProperties(prototype, ownPropertyDescriptors) {
  let length;
  const tmp = arguments.length > 2 ? arguments[2] : {};
  const tmp2 = keys2(ownPropertyDescriptors);
  let callResult = tmp2;
  if (closure_1) {
    const _Object = Object;
    callResult = concat.call(tmp2, Object.getOwnPropertySymbols(ownPropertyDescriptors));
  }
  let num = 0;
  if (0 < callResult.length) {
    do {
      let tmp7 = defineProperty(prototype, callResult[num], ownPropertyDescriptors[callResult[num]], tmp[callResult[num]]);
      num = num + 1;
      length = callResult.length;
    } while (num < length);
  }
}
defineProperties.supportsDescriptors = tmp2;

export default defineProperties;
