// Module ID: 845
// Function ID: 9324
// Name: Svg
// Dependencies: [76, 8, 9, 14, 19, 114, 74, 804, 820, 784, 815, 846, 847, 797, 800, 288, 848]

// Module 845 (Svg)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod797 from "module_797" /* 797 */;
import react_native from "react-native" /* 804 */;
import G from "G" /* 815 */;
import _mod820 from "module_820" /* 820 */;
import RNSVGSvgViewAndroid2 from "RNSVGSvgViewAndroid" /* 846 */;
import RNSVGSvgView2 from "RNSVGSvgView" /* 847 */;
import react from "react" /* 114 */;
import "react-native";
import transformsArrayToProps from "transformsArrayToProps" /* 800 */;
import Fragment from "Fragment" /* 288 */;

let closure_2 = ["style", "opacity", "viewBox", "children", "onLayout", "preserveAspectRatio"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const react_native2 = _interopDefault(react_native);
const module_820 = _interopDefault(_mod820);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
let closure_11 = _interopDefault(G);
const RNSVGSvgViewAndroid = _interopDefault(RNSVGSvgViewAndroid2);
const RNSVGSvgView = _interopDefault(RNSVGSvgView2);
const module_797 = _interopDefault(_mod797);
let StyleSheet = react_native2.StyleSheet;
const svg = StyleSheet.create({ svg: { backgroundColor: "transparent", borderWidth: 0 } }).svg;
const tmp7 = ((multiplyMatrices) => {
  class Svg {
    constructor() {
      let defaultResult1;
      let num;
      _classCallCheck.default(this, defaultResult1);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1.measureInWindow = (arg0) => {
        const root = defaultResult1.root;
        if (root) {
          root.measureInWindow(arg0);
        }
      };
      defaultResult1.measure = (arg0) => {
        const root = defaultResult1.root;
        if (root) {
          root.measure(arg0);
        }
      };
      defaultResult1.measureLayout = (arg0, arg1, arg2) => {
        const root = defaultResult1.root;
        if (root) {
          root.measureLayout(arg0, arg1, arg2);
        }
      };
      defaultResult1.setNativeProps = (arg0) => {
        const root = defaultResult1.root;
        if (root) {
          root.setNativeProps(arg0);
        }
      };
      defaultResult1.toDataURL = (arg0, arg1) => {
        const tmp = arg0;
        if (tmp) {
          const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
          const _default = Svg(dependencyMap[16]).default;
          _default.toDataURL(findNodeHandleResult, arg1, arg0);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(Svg, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let _NaN;
      let children;
      let fill;
      let fillOpacity;
      let fillRule;
      let focusable;
      let font;
      let height;
      let onLayout;
      let opacity;
      let preserveAspectRatio;
      let stroke;
      let strokeDasharray;
      let strokeDashoffset;
      let strokeLinecap;
      let strokeLinejoin;
      let strokeMiterlimit;
      let strokeOpacity;
      let strokeWidth;
      let style;
      let transform;
      let viewBox;
      let width;
      const self = this;
      const props = this.props;
      ({ style, opacity, onLayout } = props);
      ({ viewBox, children, preserveAspectRatio } = props);
      const defaultResult = _objectWithoutProperties.default(props, closure_1_2);
      const obj = {};
      let applyResult = style;
      if (Array.isArray(style)) {
        const _Object = Object;
        const items = [{}];
        HermesBuiltin.arraySpread(items, style, 1);
        const _Object2 = Object;
        applyResult = HermesBuiltin.apply(assign, items, Object);
      }
      const merged = Object.assign(applyResult);
      const merged1 = Object.assign(defaultResult);
      ({ width, height, focusable } = obj);
      let str = width;
      let str2 = height;
      ({ transform, font, fill, fillOpacity, fillRule, stroke, strokeWidth, strokeOpacity, strokeDasharray, strokeDashoffset, strokeLinecap, strokeLinejoin, strokeMiterlimit } = obj);
      if (width === undefined) {
        str = width;
        str2 = height;
        if (height === undefined) {
          str = "100%";
          str2 = "100%";
        }
      }
      defaultResult.focusable = Boolean(focusable) && focusable !== "false";
      let items1 = [svg];
      const BooleanResult = Boolean(focusable) && focusable !== "false";
      if (style) {
        items1.push(style);
      }
      const obj2 = {};
      if (opacity != null) {
        _NaN = module_797.default(opacity);
      } else {
        _NaN = NaN;
      }
      let flag = false;
      if (!isNaN(_NaN)) {
        obj2.opacity = _NaN;
        flag = true;
      }
      let flag2 = flag;
      if (str) {
        flag2 = flag;
        if (str2) {
          const _parseInt = parseInt;
          let parsed = parseInt(str, 10);
          const _parseInt2 = parseInt;
          let parsed1 = parseInt(str2, 10);
          const _isNaN = isNaN;
          const _isNaN2 = isNaN;
          const isNaNResult = isNaN(parsed) || str[str.length - 1] === "%";
          const isNaNResult1 = isNaN(parsed1) || str2[str2.length - 1] === "%";
          if (isNaNResult) {
            parsed = str;
          }
          obj2.width = parsed;
          if (isNaNResult1) {
            parsed1 = str2;
          }
          obj2.height = parsed1;
          obj2.flex = 0;
          flag2 = true;
        }
      }
      if (flag2) {
        items1.push(obj2);
      }
      if (items1.length <= 1) {
        items1 = svg;
      }
      defaultResult.style = items1;
      if (str != null) {
        defaultResult.bbWidth = str;
      }
      if (str2 != null) {
        defaultResult.bbHeight = str2;
      }
      closure_1_9.default(defaultResult, defaultResult, this);
      if (onLayout != null) {
        defaultResult.onLayout = onLayout;
      }
      const StyleSheet = closure_1_8.StyleSheet;
      const merged2 = Object.assign({}, StyleSheet.flatten(style));
      if (transform) {
        if (merged2.transform) {
          defaultResult.transform = merged2.transform;
          merged2.transform = undefined;
        }
        defaultResult.transform = transformsArrayToProps.extractTransformSvgView(defaultResult);
      }
      const obj3 = {};
      const jsx = React.jsx;
      const merged3 = Object.assign(defaultResult);
      obj3["ref"] = function ref(arg0) {
        return self.refMethod(arg0);
      };
      const merged4 = Object.assign(module_820.default({ viewBox, preserveAspectRatio }));
      obj3["children"] = <closure_1_11.default style={merged2} font={font} fill={fill} fillOpacity={fillOpacity} fillRule={fillRule} stroke={stroke} strokeWidth={strokeWidth} strokeOpacity={strokeOpacity} strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} strokeMiterlimit={strokeMiterlimit}>{children}</closure_1_11.default>;
      return <_default />;
    }
  };
  let items = [entry];
  return _createClass.default(Svg, items);
})(multiplyMatrices.default);
let closure_17 = tmp7;
tmp7.displayName = "Svg";
tmp7.defaultProps = { preserveAspectRatio: "xMidYMid meet" };

export default closure_17;
