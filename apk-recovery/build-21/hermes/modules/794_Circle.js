// Module ID: 794
// Function ID: 8940
// Name: Circle
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 807, 288]

// Module 794 (Circle)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGCircle2 from "RNSVGCircle" /* 807 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGCircle = _interopDefault(RNSVGCircle2);
const tmp5 = ((multiplyMatrices) => {
  class Circle {
    constructor() {
      Circle.default(this, Circle);
      return _callSuper.default(this, Circle, arguments);
    }
  }
  _inherits.default(Circle, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let cx;
      let cy;
      let r;
      const self = this;
      const props = this.props;
      const obj = {};
      ({ cx, cy, r } = props);
      const merged = Object.assign(propsAndStyles.extract(this, props));
      obj["cx"] = cx;
      obj["cy"] = cy;
      obj["r"] = r;
      const jsx = React.jsx;
      const merged1 = Object.assign(obj);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(Circle, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Circle";
tmp5.defaultProps = { cx: 0, cy: 0, r: 0 };

export default closure_7;
