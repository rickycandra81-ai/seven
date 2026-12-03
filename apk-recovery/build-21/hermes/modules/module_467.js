// Module ID: 467
// Function ID: 6337
// Dependencies: [76, 112, 306, 308, 114, 288]

// Module 467
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import View2 from "View" /* 112 */;
import _mod308 from "module_308" /* 308 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function TouchableWithoutFeedback(disabled) {
  let onBlur2;
  let onFocus2;
  let prop1;
  let prop2;
  let prop3;
  let prop4;
  let prop5;
  disabled = disabled.disabled;
  const rejectResponderTermination = disabled.rejectResponderTermination;
  const prop = disabled["aria-disabled"];
  const accessibilityState = disabled.accessibilityState;
  const hitSlop = disabled.hitSlop;
  const delayLongPress = disabled.delayLongPress;
  const delayPressIn = disabled.delayPressIn;
  const delayPressOut = disabled.delayPressOut;
  const pressRetentionOffset = disabled.pressRetentionOffset;
  const touchSoundDisabled = disabled.touchSoundDisabled;
  const onBlur = disabled.onBlur;
  const onFocus = disabled.onFocus;
  const onLongPress = disabled.onLongPress;
  const onPress = disabled.onPress;
  const onPressIn = disabled.onPressIn;
  const onPressOut = disabled.onPressOut;
  const items = [rejectResponderTermination, disabled, prop, , , , , , , , , , , , , ];
  let disabled1;
  const useMemo = accessibilityState.useMemo;
  if (accessibilityState != null) {
    disabled1 = accessibilityState.disabled;
  }
  items[3] = disabled1;
  items[4] = hitSlop;
  items[5] = delayLongPress;
  items[6] = delayPressIn;
  items[7] = delayPressOut;
  items[8] = pressRetentionOffset;
  items[9] = touchSoundDisabled;
  items[10] = onBlur;
  items[11] = onFocus;
  items[12] = onLongPress;
  items[13] = onPress;
  items[14] = onPressIn;
  items[15] = onPressOut;
  const defaultResult = prop.default(useMemo(() => {
    let tmp;
    const obj = { cancelable: !rejectResponderTermination, disabled: tmp, hitSlop, delayLongPress, delayPressIn, delayPressOut, minPressDuration: 0, pressRectOffset: pressRetentionOffset, android_disableSound: touchSoundDisabled, onBlur, onFocus, onLongPress, onPress, onPressIn, onPressOut };
    if (disabled !== null) {
      tmp = disabled;
    } else {
      tmp = prop;
      if (prop == null) {
        disabled = undefined;
        if (accessibilityState != null) {
          disabled = accessibilityState.disabled;
        }
        tmp = disabled;
      }
    }
    return obj;
  }, items));
  const Children = hitSlop.Children;
  const items1 = [Children.only(disabled.children).props.children];
  let accessibilityLiveRegion = disabled["aria-live"];
  let obj = { busy: prop1, checked: prop2, disabled: prop3, expanded: prop4, selected: prop5 };
  prop1 = disabled["aria-busy"];
  Children.only(disabled.children);
  if (prop1 == null) {
    const accessibilityState2 = disabled.accessibilityState;
    let busy;
    if (accessibilityState2 != null) {
      busy = accessibilityState2.busy;
    }
    prop1 = busy;
  }
  prop2 = disabled["aria-checked"];
  if (prop2 == null) {
    const accessibilityState3 = disabled.accessibilityState;
    let checked;
    if (accessibilityState3 != null) {
      checked = accessibilityState3.checked;
    }
    prop2 = checked;
  }
  prop3 = disabled["aria-disabled"];
  if (prop3 == null) {
    const accessibilityState4 = disabled.accessibilityState;
    let disabled2;
    if (accessibilityState4 != null) {
      disabled2 = accessibilityState4.disabled;
    }
    prop3 = disabled2;
  }
  prop4 = disabled["aria-expanded"];
  if (prop4 == null) {
    const accessibilityState5 = disabled.accessibilityState;
    let expanded;
    if (accessibilityState5 != null) {
      expanded = accessibilityState5.expanded;
    }
    prop4 = expanded;
  }
  prop5 = disabled["aria-selected"];
  if (prop5 == null) {
    const accessibilityState6 = disabled.accessibilityState;
    let selected;
    if (accessibilityState6 != null) {
      selected = accessibilityState6.selected;
    }
    prop5 = selected;
  }
  ({ onBlur: onBlur2, onFocus: onFocus2 } = defaultResult);
  const obj2 = {};
  const merged = Object.assign(rejectResponderTermination.default(defaultResult, disabled));
  obj2["accessible"] = disabled.accessible !== false;
  let tmp21 = obj;
  if (disabled.disabled != null) {
    const obj3 = {};
    const merged1 = Object.assign(obj);
    obj3["disabled"] = disabled.disabled;
    tmp21 = obj3;
  }
  obj2["accessibilityState"] = tmp21;
  const tmp26 = disabled.focusable !== false && disabled.onPress !== undefined && !disabled.disabled;
  obj2["focusable"] = tmp26;
  let accessibilityElementsHidden = disabled["aria-hidden"];
  if (accessibilityElementsHidden == null) {
    accessibilityElementsHidden = disabled.accessibilityElementsHidden;
  }
  obj2["accessibilityElementsHidden"] = accessibilityElementsHidden;
  let str2 = "no-hide-descendants";
  if (disabled["aria-hidden"] !== true) {
    str2 = disabled.importantForAccessibility;
  }
  obj2["importantForAccessibility"] = str2;
  let str3 = "none";
  if (accessibilityLiveRegion !== "off") {
    if (accessibilityLiveRegion == null) {
      accessibilityLiveRegion = disabled.accessibilityLiveRegion;
    }
    str3 = accessibilityLiveRegion;
  }
  obj2["accessibilityLiveRegion"] = str3;
  let nativeID = disabled.id;
  if (nativeID == null) {
    nativeID = disabled.nativeID;
  }
  obj2["nativeID"] = nativeID;
  for (const item10126 of delayLongPress) {
    let tmp34 = item10126;
    if (disabled[item10126] !== undefined) {
      tmp33[tmp34] = disabled[tmp34];
    }
    continue;
  }
  return accessibilityState.cloneElement(obj2, ...items1);
}
let closure_0 = ["onBlur", "onFocus"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const View = _interopDefault(View2);
const module_308 = _interopDefault(_mod308);
let closure_4 = _interopNamespace(react);
let closure_5 = ["accessibilityActions", "accessibilityElementsHidden", "accessibilityHint", "accessibilityLanguage", "accessibilityIgnoresInvertColors", "accessibilityLabel", "accessibilityLiveRegion", "accessibilityRole", "accessibilityValue", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "accessibilityViewIsModal", "aria-modal", "hitSlop", "importantForAccessibility", "nativeID", "onAccessibilityAction", "onBlur", "onFocus", "onLayout", "testID"];

export default TouchableWithoutFeedback;
