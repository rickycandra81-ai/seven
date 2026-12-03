// Module ID: 853
// Function ID: 9368
// Dependencies: [8, 9, 14, 19, 114, 816, 795, 800, 805, 784, 851, 854, 288]

// Module 853
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import extractFont2 from "extractFont" /* 816 */;
import RNSVGText2 from "RNSVGText" /* 854 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import warnOnce from "warnOnce" /* 805 */;
import TSpan from "TSpan" /* 851 */;
import Fragment from "Fragment" /* 288 */;

let array, closure_0, defaultResult1, length;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const extractFont = _interopDefault(extractFont2);
let closure_6 = _interopDefault(propsAndStyles);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGText = _interopDefault(RNSVGText2);
const tmp7 = ((multiplyMatrices) => {
  class Text {
    constructor() {
      defaultResult = Text.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.setNativeProps = (matrix) => {
        const defaultResult = matrix && !matrix.matrix && transformsArrayToProps.default(matrix);
        if (defaultResult) {
          matrix.matrix = defaultResult;
        }
        const propsAndStylesResult = propsAndStyles.propsAndStyles(matrix);
        const merged = Object.assign(propsAndStylesResult, warnOnce.pickNotNil(extractFont.default(propsAndStylesResult, true)));
        if (defaultResult1.root) {
          const root = defaultResult1.root;
          root.setNativeProps(propsAndStylesResult);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(Text, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const propsAndStylesResult = propsAndStyles.propsAndStyles(this.props);
      const obj = {};
      const _default = closure_1_6.default;
      const merged = Object.assign(propsAndStylesResult);
      obj["x"] = null;
      obj["y"] = null;
      const _defaultResult = _default(obj, this);
      const merged1 = Object.assign(_defaultResult, extractFont.default(propsAndStylesResult, true));
      _defaultResult.ref = this.refMethod;
      const jsx = React.jsx;
      const merged2 = Object.assign(_defaultResult);
      return <_default2 />;
    }
  };
  let items = [entry];
  return _createClass.default(Text, items);
})(multiplyMatrices.default);
let closure_11 = tmp7;
tmp7.displayName = "Text";

export default closure_11;
