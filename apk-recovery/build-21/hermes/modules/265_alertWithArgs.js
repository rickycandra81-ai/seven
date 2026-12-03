// Module ID: 265
// Function ID: 3732
// Name: alertWithArgs
// Dependencies: [266]
// Exports: alertWithArgs

// Module 265 (alertWithArgs)
import DialogManagerAndroid_mod from "DialogManagerAndroid" /* 266 */;

let tmp3;
function emptyCallback() {

}
let DialogManagerAndroid = DialogManagerAndroid_mod;
if (!DialogManagerAndroid) {
  tmp3 = { default: DialogManagerAndroid };
  const obj = { default: DialogManagerAndroid };
} else {
  tmp3 = DialogManagerAndroid;
}
DialogManagerAndroid = tmp3;

export function alertWithArgs(arg0, arg1) {
  let tmp = arg1;
  if (DialogManagerAndroid.default) {
    const showAlert = DialogManagerAndroid.default.showAlert;
    const tmp3 = emptyCallback;
    if (!tmp) {
      tmp = emptyCallback;
    }
    showAlert(arg0, tmp3, tmp);
  }
}
