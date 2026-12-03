// Module ID: 291
// Function ID: 3867
// Dependencies: [292, 103]

// Module 291
import _mod103 from "module_103" /* 103 */;
import DeviceEventManager2 from "DeviceEventManager" /* 292 */;

const DeviceEventManager = _interopDefault(DeviceEventManager2);
let closure_1 = [];
let _default = _mod103;
_default.addListener("hardwareBackPress", () => {
  let diff = closure_1.length - 1;
  if (diff >= 0) {
    while (true) {
      let tmp2 = closure_1[diff];
      let tmp2Result;
      if (tmp2 != null) {
        tmp2Result = tmp2();
      }
      if (tmp2Result) {
        break;
      } else {
        diff = diff - 1;
      }
    }
  }
  obj2.exitApp();
});
const obj2 = {
  exitApp() {
    if (DeviceEventManager.default) {
      const _default = DeviceEventManager.default;
      const result = _default.invokeDefaultBackPressHandler();
    }
  },
  addEventListener(arg0, arg1) {
    let closure_0 = arg1;
    if (closure_1.indexOf(arg1) === -1) {
      closure_1.push(arg1);
    }
    return {
      remove() {
        const index = closure_1_1.indexOf(closure_0);
        if (index !== -1) {
          closure_1_1.splice(index, 1);
        }
      }
    };
  }
};

export default obj2;
