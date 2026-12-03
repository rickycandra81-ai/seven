// Module ID: 305
// Function ID: 4403
// Name: Text
// Dependencies: [38, 76, 306, 308, 81, 88, 89, 113, 316, 114, 288]

// Module 305 (Text)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod81 from "module_81" /* 81 */;
import _mod88 from "module_88" /* 88 */;
import react2 from "react" /* 113 */;
import PressabilityDebugView2 from "PressabilityDebugView" /* 306 */;
import _mod308 from "module_308" /* 308 */;
import get_Version from "get Version" /* 89 */;
import module_316 from "module_316" /* 316 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function useTextPressability(textPressabilityProps) {
  const onLongPress = textPressabilityProps.onLongPress;
  const onPress = textPressabilityProps.onPress;
  const onPressIn = textPressabilityProps.onPressIn;
  const onPressOut = textPressabilityProps.onPressOut;
  const onResponderGrant = textPressabilityProps.onResponderGrant;
  const onResponderMove = textPressabilityProps.onResponderMove;
  const onResponderRelease = textPressabilityProps.onResponderRelease;
  const onResponderTerminate = textPressabilityProps.onResponderTerminate;
  let onResponderTerminationRequest = textPressabilityProps.onResponderTerminationRequest;
  let onStartShouldSetResponder = textPressabilityProps.onStartShouldSetResponder;
  const pressRetentionOffset = textPressabilityProps.pressRetentionOffset;
  const suppressHighlighting = textPressabilityProps.suppressHighlighting;
  const first = onPress.default(onResponderTerminationRequest.useState(false), 2)[0];
  let items = [pressRetentionOffset, onLongPress, onPress, onPressIn, onPressOut, suppressHighlighting];
  onPress.default(onResponderTerminationRequest.useState(false), 2);
  const defaultResult1 = onPressOut.default(onResponderTerminationRequest.useMemo(() => ({ disabled: false, pressRectOffset: pressRetentionOffset, onLongPress, onPress, onPressIn, onPressOut }), items));
  const items1 = [defaultResult1, onResponderGrant, onResponderMove, onResponderRelease, onResponderTerminate, onResponderTerminationRequest, onStartShouldSetResponder];
  const memo = onResponderTerminationRequest.useMemo(() => {
    let tmp = null;
    if (defaultResult1 != null) {
      const obj = {
        onResponderGrant(arg0) {
            defaultResult1.onResponderGrant(arg0);
            if (onResponderGrant != null) {
              onResponderGrant(arg0);
            }
          },
        onResponderMove(arg0) {
            defaultResult1.onResponderMove(arg0);
            if (onResponderMove != null) {
              onResponderMove(arg0);
            }
          },
        onResponderRelease(arg0) {
            defaultResult1.onResponderRelease(arg0);
            if (onResponderRelease != null) {
              onResponderRelease(arg0);
            }
          },
        onResponderTerminate(arg0) {
            defaultResult1.onResponderTerminate(arg0);
            if (onResponderTerminate != null) {
              onResponderTerminate(arg0);
            }
          },
        onClick: defaultResult1.onClick,
        onResponderTerminationRequest,
        onStartShouldSetResponder
      };
      if (onResponderTerminationRequest == null) {
        onResponderTerminationRequest = defaultResult1.onResponderTerminationRequest;
      }
      if (onStartShouldSetResponder == null) {
        onStartShouldSetResponder = defaultResult1.onStartShouldSetResponder;
      }
      tmp = obj;
    }
    return tmp;
  }, items1);
  const items2 = [first, memo];
  return onResponderTerminationRequest.useMemo(() => {
    const items = [first, memo];
    return items;
  }, items2);
}
let closure_0 = ["ref", "accessible", "accessibilityLabel", "accessibilityState", "allowFontScaling", "aria-busy", "aria-checked", "aria-disabled", "aria-expanded", "aria-label", "aria-selected", "children", "ellipsizeMode", "disabled", "id", "nativeID", "numberOfLines", "onLongPress", "onPress", "onPressIn", "onPressOut", "onResponderGrant", "onResponderMove", "onResponderRelease", "onResponderTerminate", "onResponderTerminationRequest", "onStartShouldSetResponder", "pressRetentionOffset", "selectable", "selectionColor", "suppressHighlighting", "style"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const PressabilityDebugView = _interopNamespace(PressabilityDebugView2);
const module_308 = _interopDefault(_mod308);
const module_81 = _interopDefault(_mod81);
const module_88 = _interopDefault(_mod88);
_interopDefault(react2);
class TextImpl {
  constructor(arg0) {
    let accessibilityLabel;
    let accessibilityState;
    let accessible;
    let allowFontScaling;
    let busy;
    let checked;
    let children;
    let disabled;
    let disabled2;
    let ellipsizeMode;
    let expanded;
    let id;
    let nativeID;
    let numberOfLines;
    let obj5;
    let obj6;
    let onLongPress;
    let onPress;
    let onPressIn;
    let onPressOut;
    let onResponderGrant;
    let onResponderMove;
    let onResponderRelease;
    let onResponderTerminate;
    let onResponderTerminationRequest;
    let onStartShouldSetResponder;
    let pressRetentionOffset;
    let ref;
    let selectable;
    let selected;
    let selectionColor;
    let str;
    let style;
    let suppressHighlighting;
    let tmp;
    let tmp3;
    ({ ref, accessible, accessibilityState, allowFontScaling, "aria-busy": busy, "aria-checked": checked, "aria-disabled": disabled, "aria-expanded": expanded, "aria-label": tmp, "aria-selected": selected, children, ellipsizeMode, disabled: disabled2, id, numberOfLines, onLongPress, onPress, onPressIn, onPressOut, onResponderGrant, onResponderMove, onResponderRelease, onResponderTerminate, onResponderTerminationRequest, onStartShouldSetResponder, pressRetentionOffset, selectable, selectionColor, suppressHighlighting, style } = arg0);
    ({ accessibilityLabel, nativeID } = arg0);
    const defaultResult = _objectWithoutProperties.default(arg0, closure_0);
    if (busy == null) {
      if (checked == null) {
        if (disabled == null) {
          let disabled3;
          let defaultResult1;
          if (expanded == null) {
            tmp3 = accessibilityState;
          }
          if (tmp3 != null) {
            disabled3 = tmp3.disabled;
          }
          let tmp4 = disabled2;
          if (disabled2 == null) {
            tmp4 = disabled3;
          }
          if (selectionColor != null) {
            defaultResult1 = module_88.default(selectionColor);
          }
          let num = numberOfLines;
          if (numberOfLines != null) {
            num = numberOfLines;
            if (numberOfLines < 0) {
              num = 0;
            }
          }
          const defaultResult2 = module_81.default(style);
          let tmp10 = style;
          let tmp11 = selectable;
          if (defaultResult2 != null) {
            let tmp12 = null;
            if (typeof defaultResult2.fontWeight === "number") {
              const obj2 = { fontWeight: str.toString() };
              tmp12 = obj2;
              str = defaultResult2.fontWeight;
            }
            let tmp13 = tmp12;
            if (defaultResult2.userSelect != null) {
              let obj3 = tmp12;
              const tmp15 = closure_12[defaultResult2.userSelect];
              if (!tmp12) {
                obj3 = {};
              }
              obj3.userSelect = undefined;
              tmp13 = obj3;
              selectable = tmp15;
            }
            let tmp16 = tmp13;
            if (defaultResult2.verticalAlign != null) {
              const tmp17 = tmp13 || {};
              tmp17.textAlignVertical = closure_13[defaultResult2.verticalAlign];
              tmp17.verticalAlign = undefined;
              tmp16 = tmp17;
            }
            tmp10 = style;
            tmp11 = selectable;
            if (tmp16 != null) {
              const items = [style, tmp16];
              tmp10 = items;
              tmp11 = selectable;
            }
          }
          if (id == null) {
            id = nativeID;
          }
          if (react.useContext(react.default)) {
            const jsx2 = Fragment.jsx;
            if ((onPress != null || onLongPress != null || onStartShouldSetResponder != null) && tmp4 !== true) {
              const obj4 = { ref, textProps: obj5, textPressabilityProps: obj6 };
              obj5 = {};
              const merged = Object.assign(defaultResult);
              obj5["accessibilityLabel"] = tmp;
              obj5["accessibilityState"] = tmp3;
              obj5["nativeID"] = id;
              obj5["numberOfLines"] = num;
              obj5["selectable"] = tmp11;
              obj5["selectionColor"] = defaultResult1;
              obj5["style"] = tmp10;
              obj5["disabled"] = disabled2;
              obj5["children"] = children;
              obj6 = { onLongPress, onPress, onPressIn, onPressOut, onResponderGrant, onResponderMove, onResponderRelease, onResponderTerminate, onResponderTerminationRequest, onStartShouldSetResponder, pressRetentionOffset, suppressHighlighting };
              return jsx2(NativePressableVirtualText, obj4);
            } else {
              const obj7 = {};
              const NativeVirtualText = module_316.NativeVirtualText;
              const merged1 = Object.assign(defaultResult);
              obj7["accessibilityLabel"] = tmp;
              obj7["accessibilityState"] = tmp3;
              obj7["nativeID"] = id;
              obj7["numberOfLines"] = num;
              obj7["ref"] = ref;
              obj7["selectable"] = tmp11;
              obj7["selectionColor"] = defaultResult1;
              obj7["style"] = tmp10;
              obj7["disabled"] = disabled2;
              obj7["children"] = children;
              return jsx2(NativeVirtualText, obj7);
            }
          } else {
            let jsxResult;
            let tmp21 = tmp3;
            if (tmp4 !== disabled3) {
              if (tmp4 == null) {
                tmp21 = tmp3;
                if (disabled3 != null) {
                  tmp21 = tmp3;
                }
              }
              const obj8 = {};
              const merged2 = Object.assign(tmp3);
              obj8["disabled"] = tmp4;
              tmp21 = obj8;
            }
            if (accessible == null) {
              accessible = onPress != null || onLongPress != null;
            }
            const jsx = Fragment.jsx;
            if ((onPress != null || onLongPress != null || onStartShouldSetResponder != null) && tmp4 !== true) {
              const obj10 = {};
              const merged3 = Object.assign(defaultResult);
              obj10["accessibilityLabel"] = tmp;
              obj10["accessibilityState"] = tmp21;
              obj10["accessible"] = accessible;
              obj10["allowFontScaling"] = allowFontScaling !== false;
              obj10["disabled"] = tmp4;
              if (ellipsizeMode == null) {
                ellipsizeMode = "tail";
              }
              obj10["ellipsizeMode"] = ellipsizeMode;
              obj10["nativeID"] = id;
              obj10["numberOfLines"] = num;
              obj10["selectable"] = tmp11;
              obj10["selectionColor"] = defaultResult1;
              obj10["style"] = tmp10;
              obj10["children"] = children;
              jsxResult = <tmp32 ref={ref} textProps={obj10} textPressabilityProps={{ onLongPress, onPress, onPressIn, onPressOut, onResponderGrant, onResponderMove, onResponderRelease, onResponderTerminate, onResponderTerminationRequest, onStartShouldSetResponder, pressRetentionOffset, suppressHighlighting }} />;
              const obj11 = { onLongPress, onPress, onPressIn, onPressOut, onResponderGrant, onResponderMove, onResponderRelease, onResponderTerminate, onResponderTerminationRequest, onStartShouldSetResponder, pressRetentionOffset, suppressHighlighting };
            } else {
              const obj12 = {};
              const NativeText = module_316.NativeText;
              const merged4 = Object.assign(defaultResult);
              obj12["accessibilityLabel"] = tmp;
              obj12["accessibilityState"] = tmp21;
              obj12["accessible"] = accessible;
              obj12["allowFontScaling"] = allowFontScaling !== false;
              obj12["disabled"] = tmp4;
              let str8 = ellipsizeMode;
              if (ellipsizeMode == null) {
                str8 = "tail";
              }
              obj12["ellipsizeMode"] = str8;
              obj12["nativeID"] = id;
              obj12["numberOfLines"] = num;
              obj12["ref"] = ref;
              obj12["selectable"] = tmp11;
              obj12["selectionColor"] = defaultResult1;
              obj12["style"] = tmp10;
              obj12["children"] = children;
              jsxResult = <NativeText />;
            }
            if (children == null) {
              return jsxResult;
            } else {
              const _Array = Array;
              if (Array.isArray(children)) {
                if (children.length <= 3) {
                  let flag6 = false;
                  const iter = children[Symbol.iterator]();
                  const nextResult = iter.next();
                  while (iter !== undefined) {
                    if (nextResult != null) {
                      if (typeof tmp39 === "object") {
                        flag6 = true;
                        iter.return();
                        break;
                      }
                      if (!flag6) {
                        return jsxResult;
                      }
                    }
                    continue;
                  }
                }
                return <react.default value>{jsxResult}</react.default>;
              }
              if (typeof children !== "object") {
                return jsxResult;
              }
            }
          }
        }
      }
    }
    if (accessibilityState != null) {
      const obj14 = { busy, checked, disabled, expanded, selected };
      if (busy == null) {
        busy = accessibilityState.busy;
      }
      if (checked == null) {
        checked = accessibilityState.checked;
      }
      if (disabled == null) {
        disabled = accessibilityState.disabled;
      }
      if (expanded == null) {
        expanded = accessibilityState.expanded;
      }
      if (selected == null) {
        selected = accessibilityState.selected;
      }
      tmp3 = obj14;
    } else {
      tmp3 = { busy, checked, disabled, expanded, selected };
      const obj = { busy, checked, disabled, expanded, selected };
    }
  }
}
TextImpl.displayName = "Text";
function NativePressableVirtualText(textProps) {
  textProps = textProps.textProps;
  const ref = textProps.ref;
  const defaultResult = _slicedToArray.default(useTextPressability(textProps.textPressabilityProps), 2);
  const obj = {};
  const first = defaultResult[0];
  const jsx = Fragment.jsx;
  const NativeVirtualText = module_316.NativeVirtualText;
  const tmp3 = defaultResult[1];
  const merged = Object.assign(textProps);
  const merged1 = Object.assign(tmp3);
  obj["isHighlighted"] = first;
  obj["isPressable"] = true;
  obj["ref"] = ref;
  return <NativeVirtualText />;
}
function NativePressableText(textProps) {
  textProps = textProps.textProps;
  const ref = textProps.ref;
  const defaultResult = _slicedToArray.default(useTextPressability(textProps.textPressabilityProps), 2);
  const obj = {};
  const first = defaultResult[0];
  const jsx = Fragment.jsx;
  const NativeText = module_316.NativeText;
  const tmp3 = defaultResult[1];
  const merged = Object.assign(textProps);
  const merged1 = Object.assign(tmp3);
  obj["isHighlighted"] = first;
  obj["isPressable"] = true;
  obj["ref"] = ref;
  return <NativeText />;
}
const React8 = { auto: true, text: true, none: false, contain: true, all: true };
const React9 = { auto: "auto", top: "top", bottom: "bottom", middle: "center" };

export default TextImpl;
