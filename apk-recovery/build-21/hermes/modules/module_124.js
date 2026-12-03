// Module ID: 124
// Function ID: 1753
// Dependencies: [88]

// Module 124
import module_88_mod from "module_88" /* 88 */;

let tmp4;
function processColorElement(arg0) {
  const defaultResult = module_88.default(arg0);
  if (defaultResult == null) {
    const _console = console;
    console.error("Invalid value in color array:", arg0);
    return c1;
  } else {
    return defaultResult;
  }
}
let module_88 = module_88_mod;
if (!module_88) {
  tmp4 = { default: module_88 };
  const obj2 = { default: module_88 };
} else {
  tmp4 = module_88;
}
module_88 = tmp4;
let c1 = 0;
function processColorArray(arr) {
  let mapped = null;
  if (arr != null) {
    mapped = arr.map(processColorElement);
  }
  return mapped;
}

export default processColorArray;
