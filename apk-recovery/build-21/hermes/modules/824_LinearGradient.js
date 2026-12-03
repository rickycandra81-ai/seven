// Module ID: 824
// Function ID: 9208
// Name: LinearGradient
// Dependencies: [8, 9, 14, 19, 114, 825, 784, 827, 288]

// Module 824 (LinearGradient)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod825 from "module_825" /* 825 */;
import RNSVGLinearGradient2 from "RNSVGLinearGradient" /* 827 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_825 = _interopDefault(_mod825);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGLinearGradient = _interopDefault(RNSVGLinearGradient2);
const tmp5 = ((multiplyMatrices) => {
  class LinearGradient {
    constructor() {
      LinearGradient.default(this, LinearGradient);
      return _callSuper.default(this, LinearGradient, arguments);
    }
  }
  _inherits.default(LinearGradient, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const props = this.props;
      const jsx = React.jsx;
      const obj = { x1: props.x1, y1: props.y1, x2: props.x2, y2: props.y2 };
      const merged = Object.assign(obj);
      const merged1 = Object.assign(module_825.default(props, this));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(LinearGradient, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "LinearGradient";
tmp5.defaultProps = { x1: "0%", y1: "0%", x2: "100%", y2: "0%" };

export default closure_7;
