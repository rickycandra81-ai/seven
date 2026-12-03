// Module ID: 461
// Function ID: 6242
// Name: TextInput
// Dependencies: [76, 38, 308, 81, 78, 305, 113, 89, 356, 157, 51, 130, 114, 288, 158]

// Module 461 (TextInput)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod81 from "module_81" /* 81 */;
import get_Version from "get Version" /* 89 */;
import react2 from "react" /* 113 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod157 from "module_157" /* 157 */;
import AndroidTextInput from "AndroidTextInput" /* 158 */;
import Text2 from "Text" /* 305 */;
import _mod308 from "module_308" /* 308 */;
import _mod356 from "module_356" /* 356 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function useTextInputStateSynchronization(props) {
  const iter = props.props;
  const mostRecentEventCount = props.mostRecentEventCount;
  const selection = props.selection;
  const inputRef = props.inputRef;
  const text = props.text;
  _slicedToArray = text;
  const viewCommands = props.viewCommands;
  const defaultResult = _slicedToArray.default(react.useState(iter.value), 2);
  const first = defaultResult[0];
  const setLastNativeText = defaultResult[1];
  const defaultResult1 = _slicedToArray.default(react.useState({ selection: { start: -1, end: -1 }, mostRecentEventCount }), 2);
  const setLastNativeSelection = defaultResult1[1];
  const selection2 = defaultResult1[0].selection;
  const items = [mostRecentEventCount, inputRef, , , , , , , ];
  ({ value: arr[2], defaultValue: arr[3] } = iter);
  items[4] = first;
  items[5] = selection;
  items[6] = selection2;
  items[7] = text;
  items[8] = viewCommands;
  const layoutEffect = react.useLayoutEffect(() => {
    const obj = {};
    if (first !== iter.value) {
      if (typeof iter.value === "string") {
        obj.text = iter.value;
        setLastNativeText(iter.value);
      }
    }
    const tmp5 = selection;
    if (tmp5) {
      const tmp6 = selection2;
      if (tmp6) {
        if (selection2.start !== selection.start) {
          obj.selection = selection;
          const obj2 = { selection, mostRecentEventCount };
          setLastNativeSelection(obj2);
        }
      }
    }
    if (Object.keys(obj).length !== 0) {
      if (inputRef.current != null) {
        const current = inputRef.current;
        let num;
        const setTextAndSelection = viewCommands.setTextAndSelection;
        if (selection != null) {
          num = selection.start;
        }
        if (num == null) {
          num = -1;
        }
        let num2;
        if (selection != null) {
          num2 = selection.end;
        }
        if (num2 == null) {
          num2 = -1;
        }
        setTextAndSelection(current, mostRecentEventCount, closure_4, num, num2);
      }
    }
  }, items);
  return { setLastNativeText, setLastNativeSelection };
}
function InternalTextInput(props) {
  let accessibilityState;
  let accessible;
  let caretHidden;
  let closure_4;
  let cursorColor;
  let defaultValue;
  let end;
  let id;
  let mostRecentEventCount;
  let obj8;
  let onBlur;
  let onFocus;
  let onPressIn;
  let selection;
  let selectionColor;
  let selectionHandleColor;
  let str;
  let str4;
  let tabIndex;
  let tmp;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  ({ "aria-busy": tmp, "aria-checked": tmp2, "aria-disabled": tmp3, "aria-expanded": tmp4, "aria-selected": tmp5, accessibilityState, id, tabIndex, selection, selectionColor, selectionHandleColor, cursorColor } = props);
  let defaultResult = mostRecentEventCount.default(props, props);
  const ref = react.useRef(null);
  let tmp8 = null;
  if (selection != null) {
    let obj = { end };
    ({ start: obj.start, end } = selection);
    if (end == null) {
      end = selection.start;
    }
    tmp8 = obj;
  }
  if (typeof props.value === "string") {
    defaultValue = props.value;
  } else if (typeof props.defaultValue === "string") {
    defaultValue = props.defaultValue;
  }
  if (!Commands) {
    const multiline = props.multiline;
  }
  closure_2 = tmp9;
  const defaultResult1 = _slicedToArray.default(react.useState(0), 2);
  mostRecentEventCount = defaultResult1[0];
  _slicedToArray = defaultResult1[1];
  const obj2 = { props, inputRef: ref, mostRecentEventCount, selection: tmp8, text: defaultValue, viewCommands: Commands };
  ({ setLastNativeText: module_308, setLastNativeSelection: module_81 } = useTextInputStateSynchronization(obj2));
  useTextInputStateSynchronization(obj2);
  const layoutEffect = react.useLayoutEffect(() => {
    const current = ref.current;
    if (current != null) {
      let _default = onPressOut.default;
      _default.registerInput(current);
      return () => {
        const _default = onPressOut.default;
        _default.unregisterInput(current);
        const _default2 = onPressOut.default;
        if (_default2.currentlyFocusedInput() === current) {
          const defaultResult = nullthrows.default(current);
          defaultResult.blur();
        }
      };
    }
  }, []);
  const items = [mostRecentEventCount, Commands];
  let flag = props.multiline;
  const defaultResult2 = onPressIn.default(react.useCallback((current) => {
    ref.current = current;
    if (current != null) {
      const _Object = Object;
      const obj = {
        clear() {
            if (ref.current != null) {
              closure_1_2.setTextAndSelection(ref.current, mostRecentEventCount, "", 0, 0);
            }
          },
        isFocused() {
            const _default = onPressOut.default;
            return _default.currentlyFocusedInput() === ref.current;
          },
        getNativeRef() {
            return ref.current;
          },
        setSelection(arg0, arg1) {
            if (ref.current != null) {
              closure_1_2.setTextAndSelection(ref.current, mostRecentEventCount, null, arg0, arg1);
            }
          }
      };
      const merged = Object.assign(current, obj);
    }
  }, items), props.forwardedRef);
  if (flag == null) {
    flag = false;
  }
  if (props.submitBehavior != null) {
    if (flag) {
      str = props.submitBehavior;
    } else {
      str = "blurAndSubmit";
    }
  } else {
    const blurOnSubmit = props.blurOnSubmit;
    if (flag) {
      str = "blurAndSubmit";
      if (blurOnSubmit !== true) {
        str = "newline";
      }
    } else {
      str = "blurAndSubmit";
      if (blurOnSubmit === false) {
        str = "submit";
      }
    }
  }
  let tmp15 = props.focusable !== false;
  const editable = props.editable;
  const hitSlop = props.hitSlop;
  const onPress = props.onPress;
  onPressIn = props.onPressIn;
  const onPressOut = props.onPressOut;
  const items1 = [editable, hitSlop, onPress, onPressIn, onPressOut, ];
  ({ rejectResponderTermination: arr2[5], accessible, caretHidden } = props);
  const memo = react.useMemo(() => ({
    hitSlop,
    onPress(arg0) {
      if (onPress != null) {
        tmp(arg0);
      }
      if (editable !== false) {
        if (ref.current != null) {
          const current = ref.current;
          current.focus();
        }
      }
    },
    onPressIn,
    onPressOut,
    cancelable: null
  }), items1);
  if (onPress.default.isTesting) {
    caretHidden = true;
  }
  const defaultResult3 = module_308.default(memo);
  ({ onBlur, onFocus } = defaultResult3);
  let prop;
  const defaultResult4 = mostRecentEventCount.default(defaultResult3, ref);
  if (props != null) {
    prop = props["aria-label"];
  }
  if (prop == null) {
    let accessibilityLabel;
    if (props != null) {
      accessibilityLabel = props.accessibilityLabel;
    }
    prop = accessibilityLabel;
  }
  if (accessibilityState == null) {
    if (tmp == null) {
      if (tmp2 == null) {
        if (tmp3 == null) {
          const style = props.style;
          const defaultResult5 = module_81.default(props.style);
          let tmp29 = style;
          if (defaultResult5 != null) {
            let fontWeight;
            if (defaultResult5 != null) {
              fontWeight = defaultResult5.fontWeight;
            }
            let tmp31 = null;
            if (typeof fontWeight === "number") {
              const obj3 = { fontWeight: str4.toString() };
              tmp31 = obj3;
              str4 = defaultResult5.fontWeight;
            }
            let tmp32 = tmp31;
            if (defaultResult5.verticalAlign != null) {
              const tmp33 = tmp31 || {};
              tmp33.textAlignVertical = closure_22[defaultResult5.verticalAlign];
              tmp33.verticalAlign = undefined;
              tmp32 = tmp33;
            }
            tmp29 = style;
            if (tmp32 != null) {
              const items2 = [style, tmp32];
              tmp29 = items2;
            }
          }
          let prop1;
          const tmp35 = props.autoCapitalize || "sentences";
          if (props != null) {
            prop1 = props["aria-labelledby"];
          }
          if (prop1 == null) {
            let prop2;
            if (props != null) {
              prop2 = props.accessibilityLabelledBy;
            }
            prop1 = prop2;
          }
          let str5 = props.placeholder;
          if (str5 == null) {
            str5 = "";
          }
          const children = props.children;
          const Children = React.Children;
          const countResult = Children.count(children);
          let tmp41 = props.value != null;
          let _default = invariant.default;
          if (tmp41) {
            tmp41 = countResult;
          }
          _default(!tmp41, "Cannot specify both value and children.");
          let jsxResult = children;
          if (countResult > 1) {
            jsxResult = <editable.default>{children}</editable.default>;
          }
          const obj5 = { selectionColor, selectionHandleColor, cursorColor };
          if (selectionHandleColor === undefined) {
            selectionHandleColor = selectionColor;
          }
          if (cursorColor === undefined) {
            cursorColor = selectionColor;
          }
          const obj6 = { ref: defaultResult2 };
          const jsx = Fragment.jsx;
          let merged = Object.assign(defaultResult);
          const merged1 = Object.assign(obj5);
          const merged2 = Object.assign(defaultResult4);
          obj6["accessibilityLabel"] = prop;
          obj6["accessibilityLabelledBy"] = prop1;
          obj6["accessibilityState"] = obj8;
          obj6["accessible"] = accessible !== false;
          obj6["acceptDragAndDropTypes"] = props.experimental_acceptDragAndDropTypes;
          obj6["autoCapitalize"] = tmp35;
          obj6["submitBehavior"] = str;
          obj6["caretHidden"] = caretHidden;
          obj6["children"] = jsxResult;
          obj6["disableFullscreenUI"] = props.disableFullscreenUI;
          if (tabIndex !== undefined) {
            tmp15 = !tabIndex;
          }
          obj6["focusable"] = tmp15;
          obj6["mostRecentEventCount"] = mostRecentEventCount;
          if (id == null) {
            id = props.nativeID;
          }
          obj6["nativeID"] = id;
          let numberOfLines = props.rows;
          if (numberOfLines == null) {
            numberOfLines = props.numberOfLines;
          }
          obj6["numberOfLines"] = numberOfLines;
          obj6["onBlur"] = function _onBlur(arg0) {
            const _default = onPressOut.default;
            _default.blurInput(ref.current);
            if (props.onBlur) {
              props.onBlur(arg0);
            }
          };
          obj6["onChange"] = function _onChange(nativeEvent) {
            const text = nativeEvent.nativeEvent.text;
            if (props.onChange) {
              props.onChange(nativeEvent);
            }
            if (props.onChangeText) {
              props.onChangeText(text);
            }
            if (ref.current != null) {
              closure_5(text);
              closure_4(nativeEvent.nativeEvent.eventCount);
            }
          };
          obj6["onFocus"] = function _onFocus(arg0) {
            const _default = onPressOut.default;
            _default.focusInput(ref.current);
            if (props.onFocus) {
              props.onFocus(arg0);
            }
          };
          obj6["onScroll"] = function _onScroll(nativeEvent) {
            if (props.onScroll) {
              props.onScroll(nativeEvent);
            }
          };
          obj6["onSelectionChange"] = function _onSelectionChange(nativeEvent) {
            if (props.onSelectionChange) {
              props.onSelectionChange(nativeEvent);
            }
            if (ref.current != null) {
              const obj = { selection: nativeEvent.nativeEvent.selection, mostRecentEventCount };
              closure_6(obj);
            }
          };
          obj6["placeholder"] = str5;
          obj6["style"] = tmp29;
          obj6["text"] = defaultValue;
          obj6["textBreakStrategy"] = props.textBreakStrategy;
          return <hitSlop.default value><tmp47 ref={defaultResult2} /></hitSlop.default>;
        }
      }
    }
  }
  obj8 = { busy: tmp, checked: tmp2, disabled: tmp3, expanded: tmp4, selected: tmp5 };
  if (tmp == null) {
    let busy;
    if (accessibilityState != null) {
      busy = accessibilityState.busy;
    }
    tmp = busy;
  }
  if (tmp2 == null) {
    let checked;
    if (accessibilityState != null) {
      checked = accessibilityState.checked;
    }
  }
  if (tmp3 == null) {
    let disabled;
    if (accessibilityState != null) {
      disabled = accessibilityState.disabled;
    }
  }
  if (tmp4 == null) {
    let expanded;
    if (accessibilityState != null) {
      expanded = accessibilityState.expanded;
    }
  }
  if (tmp5 == null) {
    let selected;
    if (accessibilityState != null) {
      selected = accessibilityState.selected;
    }
  }
}
let closure_0 = ["aria-busy", "aria-checked", "aria-disabled", "aria-expanded", "aria-selected", "accessibilityState", "id", "tabIndex", "selection", "selectionColor", "selectionHandleColor", "cursorColor"];
let closure_1 = ["onBlur", "onFocus"];
let closure_2 = ["ref", "allowFontScaling", "rejectResponderTermination", "underlineColorAndroid", "autoComplete", "textContentType", "readOnly", "editable", "enterKeyHint", "returnKeyType", "inputMode", "showSoftInputOnFocus", "keyboardType"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
let _slicedToArray = _interopDefault(_slicedToArray2);
const module_308 = _interopDefault(_mod308);
const module_81 = _interopDefault(_mod81);
const module_78 = _interopDefault(_mod78);
const Text = _interopDefault(Text2);
_interopDefault(react2);
const get_Version2 = _interopDefault(get_Version);
const module_356 = _interopDefault(_mod356);
const module_157 = _interopDefault(_mod157);
const invariant = _interopDefault(invariant2);
const nullthrows = _interopDefault(nullthrows2);
const React = _interopNamespace(react);
let closure_17 = AndroidTextInput.default;
const Commands = AndroidTextInput.Commands;
let closure_19 = { enter: "default", done: "done", go: "go", next: "next", previous: "previous", search: "search", send: "send" };
let closure_20 = { none: "default", text: "default", decimal: "decimal-pad", numeric: "number-pad", tel: "phone-pad", search: "default", email: "email-address", url: "url" };
let closure_21 = { "address-line1": "postal-address-region", "address-line2": "postal-address-locality", bday: "birthdate-full", "bday-day": "birthdate-day", "bday-month": "birthdate-month", "bday-year": "birthdate-year", "cc-csc": "cc-csc", "cc-exp": "cc-exp", "cc-exp-month": "cc-exp-month", "cc-exp-year": "cc-exp-year", "cc-number": "cc-number", country: "postal-address-country", "current-password": "password", email: "email", "honorific-prefix": "name-prefix", "honorific-suffix": "name-suffix", name: "name", "additional-name": "name-middle", "family-name": "name-family", "given-name": "name-given", "new-password": "password-new", off: "off", "one-time-code": "sms-otp", "postal-code": "postal-code", sex: "gender", "street-address": "street-address", tel: "tel", "tel-country-code": "tel-country-code", "tel-national": "tel-national", username: "username" };
class TextInput {
  constructor(allowFontScaling) {
    let autoComplete;
    let editable;
    let enterKeyHint;
    let inputMode;
    let keyboardType;
    let readOnly;
    let returnKeyType;
    let showSoftInputOnFocus;
    let textContentType;
    let tmp5;
    allowFontScaling = allowFontScaling.allowFontScaling;
    let flag = true;
    const ref = allowFontScaling.ref;
    if (allowFontScaling !== undefined) {
      flag = allowFontScaling;
    }
    const rejectResponderTermination = allowFontScaling.rejectResponderTermination;
    let flag2 = true;
    if (rejectResponderTermination !== undefined) {
      flag2 = rejectResponderTermination;
    }
    const underlineColorAndroid = allowFontScaling.underlineColorAndroid;
    let str = "transparent";
    if (underlineColorAndroid !== undefined) {
      str = underlineColorAndroid;
    }
    ({ autoComplete, textContentType, readOnly, editable, enterKeyHint, returnKeyType, inputMode, showSoftInputOnFocus, keyboardType } = allowFontScaling);
    const jsx = Fragment.jsx;
    const obj = { allowFontScaling: flag, rejectResponderTermination: flag2, underlineColorAndroid: str, editable, returnKeyType, keyboardType, showSoftInputOnFocus, autoComplete: tmp5, textContentType };
    const defaultResult = _objectWithoutProperties.default(allowFontScaling, closure_2);
    if (readOnly !== undefined) {
      editable = !readOnly;
    }
    if (enterKeyHint) {
      returnKeyType = closure_19[enterKeyHint];
    }
    if (inputMode) {
      keyboardType = closure_20[inputMode];
    }
    if (inputMode != null) {
      showSoftInputOnFocus = inputMode !== "none";
    }
    tmp5 = closure_21[autoComplete];
    if (tmp5 == null) {
      tmp5 = autoComplete;
    }
    const merged = Object.assign(defaultResult);
    obj["forwardedRef"] = ref;
    return <tmp2 allowFontScaling={flag} rejectResponderTermination={flag2} underlineColorAndroid={str} editable={editable} returnKeyType={returnKeyType} keyboardType={keyboardType} showSoftInputOnFocus={showSoftInputOnFocus} autoComplete={tmp5} textContentType={textContentType} />;
  }
}
TextInput.displayName = "TextInput";
TextInput.State = { currentlyFocusedInput: module_157.default.currentlyFocusedInput, currentlyFocusedField: module_157.default.currentlyFocusedField, focusTextInput: module_157.default.focusTextInput, blurTextInput: module_157.default.blurTextInput };
let _default = module_78.default;
let obj2 = _default.create({ multilineDefault: { paddingTop: 5 } });
let closure_22 = { auto: "auto", top: "top", bottom: "bottom", middle: "center" };

export default TextInput;
