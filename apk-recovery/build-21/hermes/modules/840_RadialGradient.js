// Module ID: 840
// Function ID: 9295
// Name: RadialGradient
// Dependencies: [8, 9, 14, 19, 114, 825, 784, 841, 288]

// Module 840 (RadialGradient)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod825 from "module_825" /* 825 */;
import RNSVGRadialGradient2 from "RNSVGRadialGradient" /* 841 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_825 = _interopDefault(_mod825);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGRadialGradient = _interopDefault(RNSVGRadialGradient2);
const tmp5 = ((multiplyMatrices) => {
  class RadialGradient {
    constructor() {
      RadialGradient.default(this, RadialGradient);
      return _callSuper.default(this, RadialGradient, arguments);
    }
  }
  _inherits.default(RadialGradient, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let cx;
      let cy;
      let fx;
      let r;
      let rx;
      let ry;
      const self = this;
      const props = this.props;
      ({ rx, ry, r, cx, cy, fx } = props);
      if (fx === undefined) {
        fx = cx;
      }
      let fy = props.fy;
      if (fy === undefined) {
        fy = cy;
      }
      const obj = { fx, fy, rx, ry, cx, cy };
      if (!rx) {
        rx = r;
      }
      if (!ry) {
        ry = r;
      }
      const jsx = React.jsx;
      const merged = Object.assign(obj);
      const merged1 = Object.assign(module_825.default(props, this));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(RadialGradient, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "RadialGradient";
tmp5.defaultProps = { cx: "50%", cy: "50%", r: "50%" };

export default closure_7;
