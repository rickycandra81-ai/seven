// Module ID: 785
// Function ID: 8789
// Dependencies: [74]

// Module 785
import react_native from "react-native" /* 74 */;

let closure_1;
let closure_2;
let closure_3;
let closure_4;
let closure_5;
let closure_6;
let closure_7;
let closure_0 = { top: 20, left: 20, right: 20, bottom: 30 };
const Mixin = react_native.Touchable.Mixin;
({ touchableHandleStartShouldSetResponder: closure_1, touchableHandleResponderTerminationRequest: closure_2, touchableHandleResponderGrant: closure_3, touchableHandleResponderMove: closure_4, touchableHandleResponderRelease: closure_5, touchableHandleResponderTerminate: closure_6, touchableGetInitialState: closure_7 } = Mixin);
const obj2 = {};
const merged = Object.assign(Mixin);
obj2["touchableHandleStartShouldSetResponder"] = function touchableHandleStartShouldSetResponder(baseState) {
  const onStartShouldSetResponder = this.props.onStartShouldSetResponder;
  if (onStartShouldSetResponder) {
    return onStartShouldSetResponder(baseState);
  } else {
    return closure_1.call(tmp, baseState);
  }
};
obj2["touchableHandleResponderTerminationRequest"] = function touchableHandleResponderTerminationRequest(baseState) {
  const onResponderTerminationRequest = this.props.onResponderTerminationRequest;
  if (onResponderTerminationRequest) {
    return onResponderTerminationRequest(baseState);
  } else {
    return closure_2.call(tmp, baseState);
  }
};
obj2["touchableHandleResponderGrant"] = function touchableHandleResponderGrant(baseState) {
  const onResponderGrant = this.props.onResponderGrant;
  if (onResponderGrant) {
    return onResponderGrant(baseState);
  } else {
    return closure_3.call(tmp, baseState);
  }
};
obj2["touchableHandleResponderMove"] = function touchableHandleResponderMove(baseState) {
  const onResponderMove = this.props.onResponderMove;
  if (onResponderMove) {
    return onResponderMove(baseState);
  } else {
    return closure_4.call(tmp, baseState);
  }
};
obj2["touchableHandleResponderRelease"] = function touchableHandleResponderRelease(baseState) {
  const onResponderRelease = this.props.onResponderRelease;
  if (onResponderRelease) {
    return onResponderRelease(baseState);
  } else {
    return closure_5.call(tmp, baseState);
  }
};
obj2["touchableHandleResponderTerminate"] = function touchableHandleResponderTerminate(baseState) {
  const onResponderTerminate = this.props.onResponderTerminate;
  if (onResponderTerminate) {
    return onResponderTerminate(baseState);
  } else {
    return closure_6.call(tmp, baseState);
  }
};
obj2["touchableHandlePress"] = function touchableHandlePress(nativeEvent) {
  const onPress = this.props.onPress;
  if (onPress) {
    onPress(nativeEvent);
  }
};
obj2["touchableHandleActivePressIn"] = function touchableHandleActivePressIn(nativeEvent) {
  const onPressIn = this.props.onPressIn;
  if (onPressIn) {
    onPressIn(nativeEvent);
  }
};
obj2["touchableHandleActivePressOut"] = function touchableHandleActivePressOut(nativeEvent) {
  const onPressOut = this.props.onPressOut;
  if (onPressOut) {
    onPressOut(nativeEvent);
  }
};
obj2["touchableHandleLongPress"] = function touchableHandleLongPress(nativeEvent) {
  const onLongPress = this.props.onLongPress;
  if (onLongPress) {
    onLongPress(nativeEvent);
  }
};
obj2["touchableGetPressRectOffset"] = function touchableGetPressRectOffset() {
  return this.props.pressRetentionOffset || closure_0;
};
obj2["touchableGetHitSlop"] = function touchableGetHitSlop() {
  return this.props.hitSlop;
};
obj2["touchableGetHighlightDelayMS"] = function touchableGetHighlightDelayMS() {
  return this.props.delayPressIn || 0;
};
obj2["touchableGetLongPressDelayMS"] = function touchableGetLongPressDelayMS() {
  let num = this.props.delayLongPress;
  let num2 = 0;
  if (num !== 0) {
    if (!num) {
      num = 500;
    }
    num2 = num;
  }
  return num2;
};
obj2["touchableGetPressOutDelayMS"] = function touchableGetPressOutDelayMS() {
  return this.props.delayPressOut || 0;
};
const keys = Object.keys(obj2);
let closure_10 = keys.map((item) => obj2[item]);
const length = keys.length;
function _default(error) {
  let num = 0;
  if (0 < length) {
    do {
      let tmp2 = keys[num];
      let obj = closure_10[num];
      if (typeof obj === "function") {
        error[tmp2] = obj.bind(error);
      } else {
        error[tmp2] = obj;
      }
      num = num + 1;
    } while (num < length);
  }
  error.state = closure_7();
}

export default _default;
