// Module ID: 822
// Function ID: 9197
// Name: Line
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 823, 288]

// Module 822 (Line)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGLine2 from "RNSVGLine" /* 823 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGLine = _interopDefault(RNSVGLine2);
const tmp5 = ((multiplyMatrices) => {
  class Line {
    constructor() {
      Line.default(this, Line);
      return _callSuper.default(this, Line, arguments);
    }
  }
  _inherits.default(Line, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let x1;
      let x2;
      let y1;
      let y2;
      const self = this;
      const props = this.props;
      const obj = {};
      ({ x1, y1, x2, y2 } = props);
      const merged = Object.assign(propsAndStyles.extract(this, props));
      obj["x1"] = x1;
      obj["y1"] = y1;
      obj["x2"] = x2;
      obj["y2"] = y2;
      const jsx = React.jsx;
      const merged1 = Object.assign(obj);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(Line, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Line";
tmp5.defaultProps = { x1: 0, y1: 0, x2: 0, y2: 0 };

export default closure_7;
