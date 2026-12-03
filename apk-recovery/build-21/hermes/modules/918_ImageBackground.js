// Module ID: 918
// Function ID: 10028
// Name: ImageBackground
// Dependencies: [76, 114, 74, 911, 288]
// Exports: ImageBackground

// Module 918 (ImageBackground)
import _objectWithoutProperties_mod from "_objectWithoutProperties" /* 76 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_911 from "module_911" /* 911 */;
import Fragment from "Fragment" /* 288 */;

let tmp3;
let closure_0 = ["style", "imageStyle", "children"];
let _objectWithoutProperties = _objectWithoutProperties_mod;
if (!_objectWithoutProperties) {
  tmp3 = { default: _objectWithoutProperties };
  const obj = { default: _objectWithoutProperties };
} else {
  tmp3 = _objectWithoutProperties;
}
_objectWithoutProperties = tmp3;

export function ImageBackground(arg0) {
  let children;
  let imageStyle;
  let style;
  ({ style, imageStyle, children } = arg0);
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const jsx = Fragment.jsx;
  const Image = module_911.Image;
  const obj2 = {};
  const merged = Object.assign(_objectWithoutProperties.default(arg0, closure_0));
  const items = [react_native.StyleSheet.absoluteFill, imageStyle];
  obj2["style"] = items;
  const items1 = [<Image />, children];
  return <View style={style}>{items1}</View>;
}
