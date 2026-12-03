// Module ID: 863
// Function ID: 9441
// Name: FeColorMatrix
// Dependencies: [8, 9, 14, 19, 114, 864, 860, 862, 288]

// Module 863 (FeColorMatrix)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import RNSVGFeColorMatrix2 from "RNSVGFeColorMatrix" /* 864 */;
import react from "react" /* 114 */;
import module_860 from "module_860" /* 860 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGFeColorMatrix = _interopDefault(RNSVGFeColorMatrix2);
const module_862 = _interopDefault(_mod862);
const tmp5 = ((module_862) => {
  class FeColorMatrix {
    constructor() {
      FeColorMatrix.default(this, FeColorMatrix);
      return _callSuper.default(this, FeColorMatrix, arguments);
    }
  }
  _inherits.default(FeColorMatrix, module_862);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const jsx = React.jsx;
      const merged = Object.assign(module_860.extractFilter(this.props));
      const merged1 = Object.assign(module_860.extractIn(this.props));
      const merged2 = Object.assign(module_860.extractFeColorMatrix(this.props));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(FeColorMatrix, items);
})(module_862.default);
let closure_7 = tmp5;
tmp5.displayName = "FeColorMatrix";
const obj2 = {};
let merged = Object.assign(tmp5.defaultPrimitiveProps);
obj2["type"] = "matrix";
obj2["values"] = "";
tmp5.defaultProps = obj2;

export default closure_7;
