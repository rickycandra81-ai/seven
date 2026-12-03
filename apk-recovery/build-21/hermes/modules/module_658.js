// Module ID: 658
// Function ID: 7928
// Dependencies: [523, 648, 649]
// Exports: addPushTokenListener

// Module 658
import module_523 from "module_523" /* 523 */;
import module_648_mod from "module_648" /* 648 */;
import module_649 from "module_649" /* 649 */;

let tmp4;
let module_648 = module_648_mod;
if (!module_648) {
  let obj = { default: module_648 };
  tmp4 = obj;
} else {
  tmp4 = module_648;
}
module_648 = tmp4;
const onDevicePushToken = "onDevicePushToken";

export function addPushTokenListener(arg0) {
  let closure_0;
  module_648 = arg0;
  const result = module_649.warnOfExpoGoPushUsage();
  const _default = module_648.default;
  return _default.addListener(onDevicePushToken, (data) => {
    const obj = { data: data.devicePushToken, type: "android" };
    return closure_0(obj);
  });
}
