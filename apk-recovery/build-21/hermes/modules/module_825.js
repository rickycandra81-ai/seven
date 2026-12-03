// Module ID: 825
// Function ID: 9215
// Dependencies: [114, 74, 797, 800, 826]

// Module 825
import _mod797 from "module_797" /* 797 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import _mod826 from "module_826" /* 826 */;
import react_mod from "react" /* 114 */;
import react_native from "react-native" /* 74 */;

function percentToFloat(__getAnimatedValue) {
  if (typeof __getAnimatedValue === "number") {
    return __getAnimatedValue;
  } else {
    if (typeof __getAnimatedValue === "object") {
      if (typeof __getAnimatedValue.__getAnimatedValue === "function") {
        return __getAnimatedValue.__getAnimatedValue();
      }
    }
    const match = tmp === "string" && __getAnimatedValue.match(closure_6);
    if (match) {
      let result;
      if (match[2]) {
        result = tmp6 / 100;
      } else {
        result = tmp6;
      }
      return result;
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("\"" + __getAnimatedValue + "\" is not a valid number or percentage string.");
      return 0;
    }
  }
}
function extractGradient(error, parent) {
  let _default;
  let children;
  let gradientTransform;
  let gradientUnits;
  let id;
  let num9;
  let offset;
  let style;
  react = parent;
  ({ id, children, gradientTransform, gradientUnits } = error);
  if (id) {
    let mapped;
    let num8;
    const items = [];
    if (children) {
      const Children = react.Children;
      mapped = Children.map(children, (arg0) => {
        const obj = { parent };
        return closure_1_1.cloneElement(arg0, obj);
      });
    } else {
      mapped = [];
    }
    let num5 = 0;
    if (0 < mapped.length) {
      while (true) {
        let props = mapped[num5].props;
        ({ style, offset } = props);
        if (offset === undefined) {
          let tmp6 = style && style.offset;
          offset = tmp6;
        }
        let stopColor = props.stopColor;
        if (stopColor === undefined) {
          let tmp7 = style && style.stopColor || "#000";
          stopColor = tmp7;
        }
        let stopOpacity = props.stopOpacity;
        if (stopOpacity === undefined) {
          let tmp8 = style && style.stopOpacity;
          stopOpacity = tmp8;
        }
        let num6 = offset;
        let tmp9 = percentToFloat;
        if (!offset) {
          num6 = 0;
        }
        let tmp9Result = tmp9(num6);
        let processColorResult = stopColor;
        if (processColorResult) {
          processColorResult = react_native.processColor(stopColor);
        }
        if (typeof processColorResult === "number") {
          let _isNaN = isNaN;
          if (!isNaN(tmp9Result)) {
            let _Math = Math;
            let items1 = [tmp9Result, processColorResult & 16777215 | Math.round(module_797.default(stopOpacity) * 255) << 24];
            let arr = items.push(items1);
          }
          num5 = num5 + 1;
          if (num5 >= length) {
            break;
          }
        }
        let _console = console;
        let _HermesInternal = HermesInternal;
        let str6 = "\"";
        let str7 = "\" is not a valid color or \"";
        let str8 = "\" is not a valid offset";
        let warnResult = console.warn("\"" + stopColor + "\" is not a valid color or \"" + offset + "\" is not a valid offset");
      }
    }
    const sorted = items.sort(offsetComparator);
    const items2 = [];
    const length2 = items.length;
    for (let num8 = 0; num8 < length2; num8 = num8 + 1) {
      let tmp20 = items[num8];
      let arr2 = items2.push(tmp20[0], tmp20[1]);
    }
    let obj = { name: id, gradient: items2, children: mapped, gradientUnits: num9, gradientTransform: _default(gradientTransform) };
    _default = transformsArrayToProps.default;
    num9 = gradientUnits && module_826.default[gradientUnits] || 0;
    if (!gradientTransform) {
      gradientTransform = tmp;
    }
    if (!gradientTransform) {
      gradientTransform = error;
    }
    return obj;
  } else {
    return null;
  }
}
let react = react_mod;
let closure_1 = _interopNamespace(react);
const module_797 = _interopDefault(_mod797);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const module_826 = _interopDefault(_mod826);
const re6 = /^([+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)(%?)$/;
function offsetComparator(arg0, arg1) {
  return arg0[0] - arg1[0];
}

export default extractGradient;
