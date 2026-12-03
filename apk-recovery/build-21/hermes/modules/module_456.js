// Module ID: 456
// Function ID: 6214
// Dependencies: [38, 76, 78, 89, 356, 457, 459, 114, 288]

// Module 456
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod356 from "module_356" /* 356 */;
import RCTSwitch2 from "RCTSwitch" /* 459 */;
import get_Version from "get Version" /* 89 */;
import AndroidSwitch from "AndroidSwitch" /* 457 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let Commands;

let closure_0 = ["ref"];
let closure_1 = ["disabled", "ios_backgroundColor", "onChange", "onValueChange", "style", "thumbColor", "trackColor", "value"];
let closure_2 = ["onTintColor", "tintColor"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_78 = _interopDefault(_mod78);
let module_356 = _interopDefault(_mod356);
let closure_7 = _interopDefault(AndroidSwitch);
const RCTSwitch = _interopDefault(RCTSwitch2);
function returnsFalse() {
  return false;
}
function returnsTrue() {
  return true;
}
function Switch(ref) {
  let closure_5;
  let disabled;
  let first;
  let ios_backgroundColor;
  let onTintColor;
  let style;
  let thumbColor;
  let tintColor;
  let trackColor;
  let value;
  ref = ref.ref;
  const defaultResult = first.default(ref, closure_0);
  ({ disabled, ios_backgroundColor, onChange: closure_0, onValueChange: closure_1, trackColor, value } = defaultResult);
  ({ style, thumbColor } = defaultResult);
  const defaultResult1 = first.default(defaultResult, closure_1);
  let _false;
  if (trackColor != null) {
    _false = trackColor.false;
  }
  let _true;
  if (trackColor != null) {
    _true = trackColor.true;
  }
  const ref1 = react.useRef(null);
  const defaultResult2 = module_356.default(ref1, ref);
  const defaultResult3 = ref1.default(react.useState({ value: null }), 2);
  first = defaultResult3[0];
  module_356 = defaultResult3[1];
  const items = [value, first];
  const layoutEffect = react.useLayoutEffect(() => {
    const tmp2 = first.value != null && first.value !== tmp;
    if (tmp2) {
      const current = ref1.current;
      let setNativeProps;
      if (current != null) {
        setNativeProps = current.setNativeProps;
      }
      if (setNativeProps != null) {
        Commands = Commands.Commands;
        Commands.setNativeValue(ref1.current, closure_2 === true);
      }
    }
  }, items);
  ({ onTintColor, tintColor } = defaultResult1);
  const defaultResult4 = first.default(defaultResult1, value);
  const accessibilityState = defaultResult4.accessibilityState;
  if (disabled == null) {
    let disabled1;
    if (accessibilityState != null) {
      disabled1 = accessibilityState.disabled;
    }
    disabled = disabled1;
  }
  let disabled2;
  if (accessibilityState != null) {
    disabled2 = accessibilityState.disabled;
  }
  let tmp13 = accessibilityState;
  if (disabled !== disabled2) {
    let obj = {};
    const merged = Object.assign(accessibilityState);
    obj["disabled"] = disabled;
    tmp13 = obj;
  }
  const obj2 = { accessibilityState: tmp13, enabled: disabled !== true, on: value === true, style, thumbTintColor: thumbColor, trackColorForFalse: _false, trackColorForTrue: _true, trackTintColor: _false };
  if (value === true) {
    _false = _true;
  }
  const obj3 = {};
  const jsx = Fragment.jsx;
  const merged1 = Object.assign(defaultResult4);
  const merged2 = Object.assign(obj2);
  let str2 = defaultResult.accessibilityRole;
  if (str2 == null) {
    str2 = "switch";
  }
  obj3["accessibilityRole"] = str2;
  obj3["onChange"] = function handleChange(nativeEvent) {
    if (closure_0 != null) {
      tmp(nativeEvent);
    }
    if (closure_1 != null) {
      tmp3(nativeEvent.nativeEvent.value);
    }
    const obj = { value: nativeEvent.nativeEvent.value };
    closure_5(obj);
  };
  obj3["onResponderTerminationRequest"] = returnsFalse;
  obj3["onStartShouldSetResponder"] = returnsTrue;
  obj3["ref"] = defaultResult2;
  return <_default />;
}

export default Switch;
