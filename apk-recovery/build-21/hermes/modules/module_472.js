// Module ID: 472
// Function ID: 6363
// Dependencies: [76, 473, 88, 51]

// Module 472
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod88 from "module_88" /* 88 */;
import ActionSheetManager2 from "ActionSheetManager" /* 473 */;
import invariant from "invariant" /* 51 */;

let closure_0 = ["tintColor", "cancelButtonTintColor", "disabledButtonTintColor", "destructiveButtonIndex"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const ActionSheetManager = _interopDefault(ActionSheetManager2);
let closure_3 = _mod88.default;
let closure_5 = {
  showActionSheetWithOptions(destructiveButtonIndex, fn) {
    let cancelButtonTintColor;
    let disabledButtonTintColor;
    let tintColor;
    let tmp2 = typeof destructiveButtonIndex === "object";
    const tmp = invariant;
    if (tmp2) {
      tmp2 = destructiveButtonIndex !== null;
    }
    tmp(tmp2, "Options must be a valid object");
    invariant(typeof fn === "function", "Must provide a valid callback");
    invariant(ActionSheetManager.default, "ActionSheetManager doesn't exist");
    destructiveButtonIndex = destructiveButtonIndex.destructiveButtonIndex;
    ({ tintColor, cancelButtonTintColor, disabledButtonTintColor } = destructiveButtonIndex);
    let tmp8 = destructiveButtonIndex;
    const defaultResult = _objectWithoutProperties.default(destructiveButtonIndex, closure_0);
    if (!Array.isArray(destructiveButtonIndex)) {
      tmp8 = null;
      if (typeof destructiveButtonIndex === "number") {
        const items = [destructiveButtonIndex];
        tmp8 = items;
      }
    }
    const tmp9 = closure_3(tintColor);
    const tmp10 = closure_3(cancelButtonTintColor);
    const tmp11 = closure_3(disabledButtonTintColor);
    let tmp13 = tmp9 == null;
    const tmp12 = invariant;
    if (!tmp13) {
      tmp13 = typeof tmp9 === "number";
    }
    tmp12(tmp13, "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions tintColor");
    let tmp16 = tmp10 == null;
    const tmp15 = invariant;
    if (!tmp16) {
      tmp16 = typeof tmp10 === "number";
    }
    tmp15(tmp16, "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions cancelButtonTintColor");
    let tmp19 = tmp11 == null;
    const tmp18 = invariant;
    if (!tmp19) {
      tmp19 = typeof tmp11 === "number";
    }
    tmp18(tmp19, "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions disabledButtonTintColor");
    const obj = {};
    const showActionSheetWithOptions = ActionSheetManager.default.showActionSheetWithOptions;
    const merged = Object.assign(defaultResult);
    obj["tintColor"] = tmp9;
    obj["cancelButtonTintColor"] = tmp10;
    obj["disabledButtonTintColor"] = tmp11;
    obj["destructiveButtonIndices"] = tmp8;
    const result = showActionSheetWithOptions(obj, fn);
  },
  showShareActionSheetWithOptions(tintColor, fn, fn2) {
    let tmp2 = typeof tintColor === "object";
    const tmp = invariant;
    if (tmp2) {
      tmp2 = tintColor !== null;
    }
    tmp(tmp2, "Options must be a valid object");
    invariant(typeof fn === "function", "Must provide a valid failureCallback");
    invariant(typeof fn2 === "function", "Must provide a valid successCallback");
    invariant(ActionSheetManager.default, "ActionSheetManager doesn't exist");
    const obj = {};
    const showShareActionSheetWithOptions = ActionSheetManager.default.showShareActionSheetWithOptions;
    const merged = Object.assign(tintColor);
    obj["tintColor"] = closure_3(tintColor.tintColor);
    const result = showShareActionSheetWithOptions(obj, fn, fn2);
  },
  dismissActionSheet() {
    invariant(ActionSheetManager.default, "ActionSheetManager doesn't exist");
    if (typeof ActionSheetManager.default.dismissActionSheet === "function") {
      const _default = ActionSheetManager.default;
      _default.dismissActionSheet();
    }
  }
};

export default closure_5;
