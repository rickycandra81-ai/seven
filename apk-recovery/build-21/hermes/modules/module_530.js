// Module ID: 530
// Function ID: 6745
// Dependencies: [74, 531]

// Module 530
import react_native from "react-native" /* 74 */;
import module_531 from "module_531" /* 531 */;

let select;
if (typeof window !== "undefined") {
  select = react_native.Platform.select;
} else {
  select = function select(android) {
    if (android.hasOwnProperty("android")) {
      return android.android;
    } else if (android.hasOwnProperty("native")) {
      return android.native;
    } else if (android.hasOwnProperty("default")) {
      return android.default;
    }
  };
}
const obj3 = { OS: "android", select };
({ isDOMAvailable: obj2.isDOMAvailable, canUseEventListeners: obj2.canUseEventListeners, canUseViewport: obj2.canUseViewport, isAsyncDebugging: obj2.isAsyncDebugging } = module_531);

export default obj3;
