// Module ID: 812
// Function ID: 9137
// Name: Ellipse
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 813, 288]

// Module 812 (Ellipse)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGEllipse2 from "RNSVGEllipse" /* 813 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGEllipse = _interopDefault(RNSVGEllipse2);
const tmp5 = ((multiplyMatrices) => {
  class Ellipse {
    constructor() {
      Ellipse.default(this, Ellipse);
      return _callSuper.default(this, Ellipse, arguments);
    }
  }
  _inherits.default(Ellipse, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let cx;
      let cy;
      let rx;
      let ry;
      const self = this;
      const props = this.props;
      const obj = {};
      ({ cx, cy, rx, ry } = props);
      const merged = Object.assign(propsAndStyles.extract(this, props));
      obj["cx"] = cx;
      obj["cy"] = cy;
      obj["rx"] = rx;
      obj["ry"] = ry;
      const jsx = React.jsx;
      const merged1 = Object.assign(obj);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(Ellipse, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Ellipse";
tmp5.defaultProps = { cx: 0, cy: 0, rx: 0, ry: 0 };

export default closure_7;
