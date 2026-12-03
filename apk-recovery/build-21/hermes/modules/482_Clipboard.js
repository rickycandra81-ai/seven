// Module ID: 482
// Function ID: 6415
// Name: Clipboard
// Dependencies: [483]

// Module 482 (Clipboard)
import Clipboard_mod from "module_483" /* 483 */;

let tmp4;
let Clipboard = Clipboard_mod;
if (!Clipboard) {
  tmp4 = { default: Clipboard };
  const obj2 = { default: Clipboard };
} else {
  tmp4 = Clipboard;
}
Clipboard = tmp4;
let closure_1 = {
  getString() {
    const _default = Clipboard.default;
    return _default.getString();
  },
  setString(arg0) {
    const _default = Clipboard.default;
    _default.setString(arg0);
  }
};

export default closure_1;
