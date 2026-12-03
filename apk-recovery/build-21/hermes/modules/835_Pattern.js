// Module ID: 835
// Function ID: 9267
// Name: Pattern
// Dependencies: [8, 9, 14, 19, 114, 800, 820, 826, 784, 836, 288]

// Module 835 (Pattern)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import _mod820 from "module_820" /* 820 */;
import _mod826 from "module_826" /* 826 */;
import RNSVGPattern2 from "RNSVGPattern" /* 836 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const module_820 = _interopDefault(_mod820);
const module_826 = _interopDefault(_mod826);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGPattern = _interopDefault(RNSVGPattern2);
const tmp5 = ((multiplyMatrices) => {
  class Pattern {
    constructor() {
      Pattern.default(this, Pattern);
      return _callSuper.default(this, Pattern, arguments);
    }
  }
  _inherits.default(Pattern, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let children;
      let height;
      let id;
      let num;
      let num2;
      let patternContentUnits;
      let patternTransform;
      let patternUnits;
      let preserveAspectRatio;
      let viewBox;
      let width;
      let x;
      let y;
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      ({ patternTransform, patternUnits, patternContentUnits } = props);
      ({ id, x, y, width, height, children, viewBox, preserveAspectRatio } = props);
      const _default = transformsArrayToProps.default;
      if (!patternTransform) {
        patternTransform = props.transform;
      }
      if (!patternTransform) {
        patternTransform = props;
      }
      const _defaultResult = _default(patternTransform);
      const size = { x, y, width, height, name: id, matrix: _defaultResult, patternTransform: _defaultResult, patternUnits: num, patternContentUnits: num2 };
      num2 = 1;
      num = patternUnits && module_826.default[patternUnits] || 0;
      if (patternContentUnits) {
        num2 = module_826.default[patternContentUnits];
      }
      const jsx = React.jsx;
      const obj = { ref };
      const merged = Object.assign(size);
      const merged1 = Object.assign(module_820.default({ viewBox, preserveAspectRatio }));
      obj["children"] = children;
      return <_default2 ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Pattern, items);
})(multiplyMatrices.default);
let closure_9 = tmp5;
tmp5.displayName = "Pattern";
tmp5.defaultProps = { x: "0%", y: "0%", width: "100%", height: "100%" };

export default closure_9;
