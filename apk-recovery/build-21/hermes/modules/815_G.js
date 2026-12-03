// Module ID: 815
// Function ID: 9155
// Name: G
// Dependencies: [8, 9, 14, 19, 114, 795, 816, 800, 784, 817, 288]

// Module 815 (G)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import RNSVGGroup2 from "RNSVGGroup" /* 817 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import extractFont from "extractFont" /* 816 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_5 = _interopDefault(propsAndStyles);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGGroup = _interopDefault(RNSVGGroup2);
const tmp6 = ((multiplyMatrices) => {
  class G {
    constructor() {
      let defaultResult1;
      let num;
      let defaultResult = G.default(this, defaultResult1);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1.setNativeProps = (matrix) => {
        const defaultResult = !matrix.matrix && transformsArrayToProps.default(matrix);
        if (defaultResult) {
          matrix.matrix = defaultResult;
        }
        const root = defaultResult1.root;
        if (root != null) {
          root.setNativeProps(matrix);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(G, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      const propsAndStylesResult = propsAndStyles.propsAndStyles(props);
      const defaultResult = closure_1_5.default(propsAndStylesResult, this);
      const extractFontResult = extractFont.extractFont(propsAndStylesResult);
      if (hasProps(extractFontResult)) {
        defaultResult.font = extractFontResult;
      }
      const jsx = React.jsx;
      const obj = { ref };
      const merged = Object.assign(defaultResult);
      obj["children"] = props.children;
      return <_default ref={ref} />;
    }
  };
  let items = [entry];
  return _createClass.default(G, items);
})(multiplyMatrices.default);
let closure_10 = tmp6;
tmp6.displayName = "G";
function hasProps(arg0) {
  const keys = Object.keys();
  if (keys !== undefined) {
    if (keys[tmp] !== undefined) {
      return true;
    }
  }
  return false;
}

export default closure_10;
