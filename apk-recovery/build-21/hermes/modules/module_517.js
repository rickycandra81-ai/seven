// Module ID: 517
// Function ID: 6651
// Dependencies: [518, 89]

// Module 517
import get_Version from "get Version" /* 89 */;
import Vibration_mod from "Vibration" /* 518 */;

let tmp4;
function vibrateScheduler(arg0, arg1, arg2, c3) {
  let closure_0;
  let num = c3;
  Vibration = arg0;
  c1 = arg1;
  let closure_2 = arg2;
  const tmp = c1;
  if (tmp) {
    if (arg0 === closure_2) {
      const _default = Vibration.default;
      _default.vibrate(c3);
      if (num >= arg1.length) {
        if (arg2) {
          c3 = 0;
          num = 0;
        } else {
          c1 = false;
        }
      }
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        vibrateScheduler(closure_0, c1, closure_2, c3 + 1);
      }, arg1[num]);
    }
  }
}
let Vibration = Vibration_mod;
if (!Vibration) {
  tmp4 = { default: Vibration };
  const obj2 = { default: Vibration };
} else {
  tmp4 = Vibration;
}
Vibration = tmp4;
let _default = get_Version.default;
let c1 = false;
let c2 = 0;
let c3 = 400;
let closure_4 = {
  vibrate() {
    if (arguments.length > 0) {
      let first;
      if (arguments[0] !== undefined) {
        first = arguments[0];
      }
      let flag = false;
      if (arguments.length > 1) {
        flag = false;
        if (arguments[1] !== undefined) {
          flag = arguments[1];
        }
      }
      if (typeof first === "number") {
        const _default2 = Vibration.default;
        _default2.vibrate(first);
      } else {
        const _Array = Array;
        if (Array.isArray(first)) {
          let num2 = -1;
          const vibrateByPattern = Vibration.default.vibrateByPattern;
          if (flag) {
            num2 = 0;
          }
          vibrateByPattern(first, num2);
        } else {
          const _Error = Error;
          const self = this;
          const self2 = this;
          const error = new Error("Vibration pattern should be a number or array");
          throw error;
        }
      }
    }
    first = c3;
  },
  cancel() {
    const _default = Vibration.default;
    _default.cancel();
  }
};

export default closure_4;
