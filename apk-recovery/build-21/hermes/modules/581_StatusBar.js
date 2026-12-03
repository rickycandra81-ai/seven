// Module ID: 581
// Function ID: 7013
// Name: StatusBar
// Dependencies: [76, 114, 74, 288]
// Exports: StatusBar, setStatusBarBackgroundColor, setStatusBarHidden, setStatusBarNetworkActivityIndicatorVisible, setStatusBarStyle, setStatusBarTranslucent

// Module 581 (StatusBar)
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react2 from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import Fragment from "Fragment" /* 288 */;

function styleToBarStyle() {
  let str2;
  let str = "auto";
  if (arguments.length > 0) {
    str = "auto";
    if (arguments[0] !== undefined) {
      str = arguments[0];
    }
  }
  if (arguments.length > 1) {
    if (arguments[1] !== undefined) {
      str2 = arguments[1];
    }
    if (!str2) {
      str2 = "light";
    }
    if (str === "auto") {
      let str6 = "light";
      if (str2 === "light") {
        str6 = "dark";
      }
      str = str6;
    } else if (str === "inverted") {
      let str4 = "dark";
      if (str2 === "light") {
        str4 = "light";
      }
      str = str4;
    }
    let str7 = "dark-content";
    if (str === "light") {
      str7 = "light-content";
    }
    return str7;
  }
  const Appearance = react_native.Appearance;
  str2 = undefined;
  if (Appearance != null) {
    str2 = Appearance.getColorScheme();
  }
  if (str2 == null) {
    str2 = "light";
  }
}
let closure_0 = ["style", "hideTransitionAnimation", "translucent", "backgroundColor"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const react = _interopDefault(react2);

export function StatusBar(style) {
  let colorScheme;
  let hideTransitionAnimation;
  let translucent;
  style = style.style;
  ({ hideTransitionAnimation, translucent } = style);
  let flag = true;
  if (translucent !== undefined) {
    flag = translucent;
  }
  const backgroundColor = style.backgroundColor;
  const defaultResult = colorScheme.default(style, style);
  colorScheme = react_native.useColorScheme();
  const items = [, ];
  const _default = react.default;
  items[0] = style;
  items[1] = colorScheme;
  let tmp4 = backgroundColor;
  const memo = _default.useMemo(() => styleToBarStyle(style, colorScheme), items);
  if (flag) {
    tmp4 = backgroundColor || "transparent";
  }
  const obj = {};
  const jsx = Fragment.jsx;
  const StatusBar = react_native.StatusBar;
  const merged = Object.assign(defaultResult);
  obj["translucent"] = flag;
  obj["barStyle"] = memo;
  obj["backgroundColor"] = tmp4;
  let tmp6;
  if (hideTransitionAnimation !== "none") {
    tmp6 = hideTransitionAnimation;
  }
  obj["showHideTransition"] = tmp6;
  return <StatusBar />;
}
export function setStatusBarStyle(arg0, arg1) {
  const StatusBar = react_native.StatusBar;
  StatusBar.setBarStyle(styleToBarStyle(arg0), arg1);
}
export function setStatusBarHidden(arg0, arg1) {
  const StatusBar = react_native.StatusBar;
  StatusBar.setHidden(arg0, arg1);
}
export function setStatusBarBackgroundColor(value, arg1) {
  const StatusBar = react_native.StatusBar;
  StatusBar.setBackgroundColor(value, arg1);
}
export function setStatusBarNetworkActivityIndicatorVisible(arg0) {
  const StatusBar = react_native.StatusBar;
  const result = StatusBar.setNetworkActivityIndicatorVisible(arg0);
}
export function setStatusBarTranslucent(arg0) {
  const StatusBar = react_native.StatusBar;
  StatusBar.setTranslucent(arg0);
}
