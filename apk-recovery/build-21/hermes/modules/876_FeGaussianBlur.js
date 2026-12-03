// Module ID: 876
// Function ID: 9528
// Name: FeGaussianBlur
// Dependencies: [8, 9, 14, 19, 114, 877, 860, 862, 288]

// Module 876 (FeGaussianBlur)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import RNSVGFeGaussianBlur2 from "RNSVGFeGaussianBlur" /* 877 */;
import react from "react" /* 114 */;
import module_860 from "module_860" /* 860 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGFeGaussianBlur = _interopDefault(RNSVGFeGaussianBlur2);
const module_862 = _interopDefault(_mod862);
const tmp5 = ((module_862) => {
  class FeGaussianBlur {
    constructor() {
      FeGaussianBlur.default(this, FeGaussianBlur);
      return _callSuper.default(this, FeGaussianBlur, arguments);
    }
  }
  _inherits.default(FeGaussianBlur, module_862);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const jsx = React.jsx;
      const merged = Object.assign(module_860.extractFilter(this.props));
      const merged1 = Object.assign(module_860.extractIn(this.props));
      const merged2 = Object.assign(module_860.extractFeGaussianBlur(this.props));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(FeGaussianBlur, items);
})(module_862.default);
let closure_7 = tmp5;
tmp5.displayName = "FeGaussianBlur";
const obj2 = {};
let merged = Object.assign(tmp5.defaultPrimitiveProps);
obj2["stdDeviation"] = 0;
obj2["edgeMode"] = "none";
tmp5.defaultProps = obj2;

export default closure_7;
