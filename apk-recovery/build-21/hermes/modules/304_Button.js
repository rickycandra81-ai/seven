// Module ID: 304
// Function ID: 4399
// Name: Button
// Dependencies: [76, 78, 305, 89, 317, 318, 112, 51, 114, 288]

// Module 304 (Button)
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import View2 from "View" /* 112 */;
import Text2 from "Text" /* 305 */;
import TouchableNativeFeedback2 from "TouchableNativeFeedback" /* 317 */;
import TouchableOpacity2 from "TouchableOpacity" /* 318 */;
import get_Version from "get Version" /* 89 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let obj3;
let closure_0 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_78 = _interopDefault(_mod78);
const Text = _interopDefault(Text2);
let TouchableNativeFeedback = _interopDefault(TouchableNativeFeedback2);
const TouchableOpacity = _interopDefault(TouchableOpacity2);
const View = _interopDefault(View2);
const invariant = _interopDefault(invariant2);
TouchableNativeFeedback = TouchableNativeFeedback.default;
class Button {
  constructor(ref) {
    let accessibilityActions;
    let accessibilityHint;
    let accessibilityLabel;
    let accessibilityLanguage;
    let accessibilityState;
    let accessible;
    let color;
    let disabled;
    let hasTVPreferredFocus;
    let importantForAccessibility;
    let nextFocusDown;
    let nextFocusForward;
    let nextFocusLeft;
    let nextFocusRight;
    let nextFocusUp;
    let onAccessibilityAction;
    let onPress;
    let testID;
    let title;
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    let touchSoundDisabled;
    ref = ref.ref;
    const defaultResult = _objectWithoutProperties.default(ref, closure_0);
    ({ accessibilityState, "aria-busy": tmp2, "aria-checked": tmp3, "aria-disabled": tmp4, "aria-expanded": tmp5, "aria-label": tmp6, "aria-selected": tmp7, importantForAccessibility, color, title } = defaultResult);
    const items = [closure_7.button];
    const items1 = [closure_7.text];
    ({ accessibilityLabel, onPress, touchSoundDisabled, hasTVPreferredFocus, nextFocusDown, nextFocusForward, nextFocusLeft, nextFocusRight, nextFocusUp, testID, accessible, accessibilityActions, accessibilityHint, accessibilityLanguage, onAccessibilityAction } = defaultResult);
    if (color) {
      const obj = { backgroundColor: color };
      items.push(obj);
    }
    const obj2 = { busy: tmp2, checked: tmp3, disabled: tmp4, expanded: tmp5, selected: tmp7 };
    if (tmp2 == null) {
      let busy;
      if (accessibilityState != null) {
        busy = accessibilityState.busy;
      }
    }
    if (tmp3 == null) {
      let checked;
      if (accessibilityState != null) {
        checked = accessibilityState.checked;
      }
    }
    if (tmp4 == null) {
      let disabled1;
      if (accessibilityState != null) {
        disabled1 = accessibilityState.disabled;
      }
    }
    if (tmp5 == null) {
      let expanded;
      if (accessibilityState != null) {
        expanded = accessibilityState.expanded;
      }
    }
    if (tmp7 == null) {
      let selected;
      if (accessibilityState != null) {
        selected = accessibilityState.selected;
      }
    }
    if (defaultResult.disabled != null) {
      disabled = defaultResult.disabled;
    } else if (obj2 != null) {
      disabled = obj2.disabled;
    }
    let disabled2;
    if (obj2 != null) {
      disabled2 = obj2.disabled;
    }
    let tmp15 = obj2;
    if (disabled !== disabled2) {
      const obj3 = {};
      const merged = Object.assign(obj2);
      obj3["disabled"] = disabled;
      tmp15 = obj3;
    }
    if (disabled) {
      items.push(closure_7.buttonDisabled);
      items1.push(closure_7.textDisabled);
    }
    invariant.default(typeof title === "string", "The title prop of a Button must be a string");
    let str2 = "no-hide-descendants";
    const formatted = title.toUpperCase();
    if (importantForAccessibility !== "no") {
      str2 = importantForAccessibility;
    }
    const jsx = Fragment.jsx;
    return <tmp25 accessible={accessible} accessibilityActions={accessibilityActions} onAccessibilityAction={onAccessibilityAction} accessibilityLabel={tmp6} accessibilityHint={accessibilityHint} accessibilityLanguage={accessibilityLanguage} accessibilityRole="button" accessibilityState={tmp15} importantForAccessibility={str2} hasTVPreferredFocus={hasTVPreferredFocus} nextFocusDown={nextFocusDown} nextFocusForward={nextFocusForward} nextFocusLeft={nextFocusLeft} nextFocusRight={nextFocusRight} nextFocusUp={nextFocusUp} testID={testID} disabled={disabled} onPress={onPress} touchSoundDisabled={touchSoundDisabled} ref={ref}><View.default style={items}><Text.default style={items1} disabled={disabled}>{formatted}</Text.default></View.default></tmp25>;
  }
}
Button.displayName = "Button";
let obj2 = { button: { elevation: 4, backgroundColor: "#2196F3", borderRadius: 2 }, text: obj3, buttonDisabled: { elevation: 0, backgroundColor: "#dfdfdf" }, textDisabled: { color: "#a1a1a1" } };
obj3 = { textAlign: "center", margin: 8 };
const create = module_78.default.create;
let merged = Object.assign({ color: "white", fontWeight: "500" });
const React5 = create(obj2);

export default Button;
