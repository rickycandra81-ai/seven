// Module ID: 851
// Function ID: 9357
// Name: TSpan
// Dependencies: [8, 9, 14, 19, 114, 795, 800, 816, 805, 784, 852, 288]

// Module 851 (TSpan)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import RNSVGTSpan2 from "RNSVGTSpan" /* 852 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import extractFont from "extractFont" /* 816 */;
import warnOnce from "warnOnce" /* 805 */;
import Fragment from "Fragment" /* 288 */;

let array, closure_0, defaultResult1, length;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_5 = _interopDefault(propsAndStyles);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
let closure_7 = _interopDefault(extractFont);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGTSpan = _interopDefault(RNSVGTSpan2);
const tmp6 = ((multiplyMatrices) => {
  class TSpan {
    constructor() {
      defaultResult = TSpan.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.setNativeProps = (matrix) => {
        const defaultResult = !matrix.matrix && transformsArrayToProps.default(matrix);
        if (defaultResult) {
          matrix.matrix = defaultResult;
        }
        const propsAndStylesResult = propsAndStyles.propsAndStyles(matrix);
        const merged = Object.assign(propsAndStylesResult, warnOnce.pickNotNil(closure_2_7.default(propsAndStylesResult, false)));
        if (defaultResult1.root) {
          const root = defaultResult1.root;
          root.setNativeProps(propsAndStylesResult);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(TSpan, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const propsAndStylesResult = propsAndStyles.propsAndStyles(this.props);
      const obj = {};
      const _default = closure_1_5.default;
      const merged = Object.assign(propsAndStylesResult);
      obj["x"] = null;
      obj["y"] = null;
      const _defaultResult = _default(obj, this);
      const merged1 = Object.assign(_defaultResult, closure_1_7.default(propsAndStylesResult, false));
      _defaultResult.ref = this.refMethod;
      const jsx = React.jsx;
      const merged2 = Object.assign(_defaultResult);
      return <_default2 />;
    }
  };
  let items = [entry];
  return _createClass.default(TSpan, items);
})(multiplyMatrices.default);
let closure_11 = tmp6;
tmp6.displayName = "TSpan";
extractFont.setTSpan(tmp6);

export default closure_11;
