// Module ID: 454
// Function ID: 6197
// Name: Pressable
// Dependencies: [38, 76, 306, 308, 356, 112, 455, 114, 288]

// Module 454 (Pressable)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import View2 from "View" /* 112 */;
import _mod308 from "module_308" /* 308 */;
import _mod356 from "module_356" /* 356 */;
import _mod455 from "module_455" /* 455 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function Pressable(ref) {
  let accessibilityLabel;
  let accessibilityLiveRegion;
  let accessibilityState;
  let accessible;
  let android_disableSound;
  let android_ripple;
  let cancelable;
  let children;
  let delayHoverIn;
  let delayHoverOut;
  let focusable;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let style;
  let testOnly_pressed;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let unstable_pressDelay;
  ref = ref.ref;
  const defaultResult = delayHoverOut.default(ref, android_disableSound);
  ({ accessibilityState, "aria-live": accessibilityLiveRegion, android_disableSound } = defaultResult);
  ({ "aria-busy": tmp2, "aria-checked": tmp3, "aria-disabled": tmp4, "aria-expanded": tmp5, "aria-label": accessibilityLabel, "aria-selected": tmp6, cancelable } = defaultResult);
  ({ children, delayHoverIn } = defaultResult);
  delayHoverOut = defaultResult.delayHoverOut;
  const delayLongPress = defaultResult.delayLongPress;
  const disabled = defaultResult.disabled;
  const hitSlop = defaultResult.hitSlop;
  const onBlur = defaultResult.onBlur;
  const onFocus = defaultResult.onFocus;
  const onHoverIn = defaultResult.onHoverIn;
  const onHoverOut = defaultResult.onHoverOut;
  const onLongPress = defaultResult.onLongPress;
  const onPress = defaultResult.onPress;
  const onPressIn = defaultResult.onPressIn;
  const onPressMove = defaultResult.onPressMove;
  const onPressOut = defaultResult.onPressOut;
  const pressRetentionOffset = defaultResult.pressRetentionOffset;
  ({ style, unstable_pressDelay } = defaultResult);
  ({ accessible, android_ripple, focusable, testOnly_pressed } = defaultResult);
  const defaultResult1 = delayHoverOut.default(defaultResult, cancelable);
  const ref1 = onFocus.useRef(null);
  const defaultResult2 = disabled.default(ref, ref1);
  const defaultResult3 = onBlur.default(android_ripple, ref1);
  const defaultResult4 = delayHoverIn.default(onLongPress(testOnly_pressed === true), 2);
  const first = defaultResult4[0];
  let closure_19 = tmp13;
  let closure_20 = tmp15;
  let obj = { busy: tmp2, checked: tmp3, disabled: tmp4, expanded: tmp5, selected: tmp6 };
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
    tmp3 = checked;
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
  if (tmp6 == null) {
    let selected;
    if (accessibilityState != null) {
      selected = accessibilityState.selected;
    }
  }
  let tmp21 = obj;
  if (disabled != null) {
    const obj2 = {};
    const merged = Object.assign(obj);
    obj2["disabled"] = disabled;
    tmp21 = obj2;
  }
  const obj3 = { max: prop, min: prop1, now: prop2, text: prop3 };
  prop = defaultResult["aria-valuemax"];
  if (prop == null) {
    const accessibilityValue = defaultResult.accessibilityValue;
    let max;
    if (accessibilityValue != null) {
      max = accessibilityValue.max;
    }
    prop = max;
  }
  prop1 = defaultResult["aria-valuemin"];
  if (prop1 == null) {
    const accessibilityValue2 = defaultResult.accessibilityValue;
    let min;
    if (accessibilityValue2 != null) {
      min = accessibilityValue2.min;
    }
    prop1 = min;
  }
  prop2 = defaultResult["aria-valuenow"];
  if (prop2 == null) {
    const accessibilityValue3 = defaultResult.accessibilityValue;
    let now;
    if (accessibilityValue3 != null) {
      now = accessibilityValue3.now;
    }
    prop2 = now;
  }
  prop3 = defaultResult["aria-valuetext"];
  if (prop3 == null) {
    const accessibilityValue4 = defaultResult.accessibilityValue;
    let text;
    if (accessibilityValue4 != null) {
      text = accessibilityValue4.text;
    }
    prop3 = text;
  }
  let str2 = "none";
  if (accessibilityLiveRegion !== "off") {
    if (accessibilityLiveRegion == null) {
      accessibilityLiveRegion = defaultResult.accessibilityLiveRegion;
    }
    str2 = accessibilityLiveRegion;
  }
  if (accessibilityLabel == null) {
    accessibilityLabel = defaultResult.accessibilityLabel;
  }
  const obj4 = {};
  const merged1 = Object.assign(defaultResult1);
  let viewProps;
  if (defaultResult3 != null) {
    viewProps = defaultResult3.viewProps;
  }
  const merged2 = Object.assign(viewProps);
  obj4["accessible"] = accessible !== false;
  let accessibilityViewIsModal = defaultResult1["aria-modal"];
  if (accessibilityViewIsModal == null) {
    accessibilityViewIsModal = defaultResult1.accessibilityViewIsModal;
  }
  obj4["accessibilityViewIsModal"] = accessibilityViewIsModal;
  obj4["accessibilityLiveRegion"] = str2;
  obj4["accessibilityLabel"] = accessibilityLabel;
  obj4["accessibilityState"] = tmp21;
  obj4["focusable"] = focusable !== false;
  obj4["accessibilityValue"] = obj3;
  obj4["hitSlop"] = hitSlop;
  const items = [android_disableSound, defaultResult3, cancelable, delayHoverIn, delayHoverOut, delayLongPress, disabled, hitSlop, onBlur, onFocus, onHoverIn, onHoverOut, onLongPress, onPress, onPressIn, onPressMove, onPressOut, pressRetentionOffset, defaultResult4[1], typeof children === "function" || typeof style === "function", unstable_pressDelay];
  const obj5 = {};
  const jsxs = onHoverIn.jsxs;
  const defaultResult5 = delayLongPress.default(onFocus.useMemo(() => {
    let obj = {
      cancelable,
      disabled,
      hitSlop,
      pressRectOffset: pressRetentionOffset,
      android_disableSound,
      delayHoverIn,
      delayHoverOut,
      delayLongPress,
      delayPressIn: unstable_pressDelay,
      onBlur,
      onFocus,
      onHoverIn,
      onHoverOut,
      onLongPress,
      onPress,
      onPressIn(arg0) {
        if (defaultResult3 != null) {
          defaultResult3.onPressIn(arg0);
        }
        const tmp3 = closure_1_20;
        if (tmp3) {
          closure_1_19(true);
        }
        if (onPressIn != null) {
          onPressIn(arg0);
        }
      },
      onPressMove(arg0) {
        const obj = defaultResult3;
        if (defaultResult3 != null) {
          obj.onPressMove(arg0);
        }
        if (onPressMove != null) {
          onPressMove(arg0);
        }
      },
      onPressOut(arg0) {
        if (defaultResult3 != null) {
          defaultResult3.onPressOut(arg0);
        }
        const tmp3 = closure_1_20;
        if (tmp3) {
          closure_1_19(false);
        }
        if (onPressOut != null) {
          onPressOut(arg0);
        }
      }
    };
    return obj;
  }, items));
  const merged3 = Object.assign(obj4);
  const merged4 = Object.assign(defaultResult5);
  obj5["ref"] = defaultResult2;
  let style1 = style;
  if (typeof style === "function") {
    const obj6 = { pressed: first };
    style1 = style(obj6);
  }
  obj5["style"] = style1;
  obj5["collapsable"] = false;
  let childrenResult = children;
  if (typeof children === "function") {
    const obj7 = { pressed: first };
    childrenResult = children(obj7);
  }
  const items1 = [childrenResult, null];
  obj5["children"] = items1;
  return <_default />;
}
function usePressState(arg0) {
  const defaultResult = _slicedToArray.default(react.useState(false), 2);
  let first = defaultResult[0];
  const tmp3 = defaultResult[1];
  if (!first) {
    first = arg0;
  }
  const items = [first, tmp3];
  return items;
}
let closure_0 = ["ref"];
let closure_1 = ["accessible", "accessibilityState", "aria-live", "android_disableSound", "android_ripple", "aria-busy", "aria-checked", "aria-disabled", "aria-expanded", "aria-label", "aria-selected", "cancelable", "children", "delayHoverIn", "delayHoverOut", "delayLongPress", "disabled", "focusable", "hitSlop", "onBlur", "onFocus", "onHoverIn", "onHoverOut", "onLongPress", "onPress", "onPressIn", "onPressMove", "onPressOut", "pressRetentionOffset", "style", "testOnly_pressed", "unstable_pressDelay"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_308 = _interopDefault(_mod308);
const module_356 = _interopDefault(_mod356);
const View = _interopDefault(View2);
const module_455 = _interopDefault(_mod455);
react.memo(Pressable).displayName = "Pressable";
const memoResult = react.memo(Pressable);

export default closure_10;
