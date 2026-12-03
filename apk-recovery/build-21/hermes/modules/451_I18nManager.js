// Module ID: 451
// Function ID: 6182
// Name: I18nManager
// Dependencies: [452]

// Module 451 (I18nManager)
import I18nManager_mod from "module_452" /* 452 */;

let obj9;
let tmp4;
let I18nManager = I18nManager_mod;
if (!I18nManager) {
  tmp4 = { default: I18nManager };
  const obj2 = { default: I18nManager };
} else {
  tmp4 = I18nManager;
}
I18nManager = tmp4;
if (tmp4.default) {
  let _default = tmp4.default;
  const constants = _default.getConstants();
  const obj3 = {};
  ({ isRTL: obj4.isRTL, doLeftAndRightSwapInRTL: obj4.doLeftAndRightSwapInRTL, localeIdentifier: obj4.localeIdentifier } = constants);
  obj9 = obj3;
} else {
  obj9 = { isRTL: false, doLeftAndRightSwapInRTL: true };
}
const obj10 = {
  getConstants() {
    return obj9;
  },
  allowRTL(arg0) {
    if (I18nManager.default) {
      const _default = I18nManager.default;
      _default.allowRTL(arg0);
    }
  },
  forceRTL(arg0) {
    if (I18nManager.default) {
      const _default = I18nManager.default;
      _default.forceRTL(arg0);
    }
  },
  swapLeftAndRightInRTL(arg0) {
    if (I18nManager.default) {
      const _default = I18nManager.default;
      const result = _default.swapLeftAndRightInRTL(arg0);
    }
  }
};
({ isRTL: obj5.isRTL, doLeftAndRightSwapInRTL: obj5.doLeftAndRightSwapInRTL } = obj9);

export default obj10;
