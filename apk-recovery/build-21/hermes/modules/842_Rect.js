// Module ID: 842
// Function ID: 9306
// Name: Rect
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 843, 288]

// Module 842 (Rect)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGRect2 from "RNSVGRect" /* 843 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGRect = _interopDefault(RNSVGRect2);
const tmp5 = ((multiplyMatrices) => {
  class Rect {
    constructor() {
      Rect.default(this, Rect);
      return _callSuper.default(this, Rect, arguments);
    }
  }
  _inherits.default(Rect, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const props = this.props;
      const size = { x: props.x, y: props.y, width: props.width, height: props.height, rx: props.rx, ry: props.ry };
      const jsx = React.jsx;
      const merged = Object.assign(propsAndStyles.withoutXY(this, props));
      const merged1 = Object.assign(size);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(Rect, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Rect";
tmp5.defaultProps = { x: 0, y: 0, width: 0, height: 0 };

export default closure_7;
