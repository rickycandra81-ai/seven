// Module ID: 511
// Function ID: 6627
// Name: ToastAndroid
// Dependencies: [512]

// Module 511 (ToastAndroid)
import ToastAndroid_mod from "module_512" /* 512 */;

let tmp4;
let ToastAndroid = ToastAndroid_mod;
if (!ToastAndroid) {
  tmp4 = { default: ToastAndroid };
  const obj2 = { default: ToastAndroid };
} else {
  tmp4 = ToastAndroid;
}
ToastAndroid = tmp4;
let _default = tmp4.default;
const constants = _default.getConstants();
let closure_1 = {
  SHORT: constants.SHORT,
  LONG: constants.LONG,
  TOP: constants.TOP,
  BOTTOM: constants.BOTTOM,
  CENTER: constants.CENTER,
  show(arg0, arg1) {
    const _default = ToastAndroid.default;
    _default.show(arg0, arg1);
  },
  showWithGravity(arg0, arg1, arg2) {
    const _default = ToastAndroid.default;
    _default.showWithGravity(arg0, arg1, arg2);
  },
  showWithGravityAndOffset(arg0, arg1, arg2, arg3, arg4) {
    const _default = ToastAndroid.default;
    const result = _default.showWithGravityAndOffset(arg0, arg1, arg2, arg3, arg4);
  }
};

export default closure_1;
