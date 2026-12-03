// Module ID: 75
// Function ID: 1338
// Name: ActivityIndicator
// Dependencies: [76, 78, 89, 112, 114, 288, 298]

// Module 75 (ActivityIndicator)
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import View2 from "View" /* 112 */;
import _mod298 from "module_298" /* 298 */;
import get_Version from "get Version" /* 89 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let closure_0 = ["ref", "animating", "color", "hidesWhenStopped", "onLayout", "size", "style"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_78 = _interopDefault(_mod78);
const View = _interopDefault(View2);
let closure_5 = _mod298.default;
class ActivityIndicator {
  constructor(animating) {
    let sizeSmall;
    let str3;
    animating = animating.animating;
    let flag = true;
    const ref = animating.ref;
    if (animating !== undefined) {
      flag = animating;
    }
    const color = animating.color;
    let tmp = null;
    if (color !== undefined) {
      tmp = color;
    }
    const hidesWhenStopped = animating.hidesWhenStopped;
    let flag2 = true;
    if (hidesWhenStopped !== undefined) {
      flag2 = hidesWhenStopped;
    }
    const size = animating.size;
    let str = "small";
    const onLayout = animating.onLayout;
    if (size !== undefined) {
      str = size;
    }
    const style = animating.style;
    const defaultResult = _objectWithoutProperties.default(animating, closure_0);
    if ("small" === str) {
      sizeSmall = closure_6.sizeSmall;
      str3 = "small";
    } else if ("large" === str) {
      sizeSmall = closure_6.sizeLarge;
      str3 = "large";
    } else {
      sizeSmall = { height: str, width: str };
    }
    const obj = { animating: flag, color: tmp, hidesWhenStopped: flag2 };
    const merged = Object.assign(defaultResult);
    obj["ref"] = ref;
    obj["style"] = sizeSmall;
    obj["size"] = str3;
    const jsx = Fragment.jsx;
    const jsx2 = Fragment.jsx;
    const _default2 = module_78.default;
    const obj3 = {};
    const merged1 = Object.assign(obj);
    const merged2 = Object.assign({ styleAttr: "Normal", indeterminate: true });
    return <_default onLayout={onLayout} style={_default2.compose(closure_6.container, style)}>{jsx2(closure_5, obj3)}</_default>;
  }
}
ActivityIndicator.displayName = "ActivityIndicator";
const _default = module_78.default;
const React4 = _default.create({ container: { alignItems: "center", justifyContent: "center" }, sizeSmall: { width: 20, height: 20 }, sizeLarge: { width: 36, height: 36 } });

export default ActivityIndicator;
