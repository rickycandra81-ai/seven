// Module ID: 808
// Function ID: 9117
// Name: ClipPath
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 809, 288]

// Module 808 (ClipPath)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGClipPath2 from "RNSVGClipPath" /* 809 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGClipPath = _interopDefault(RNSVGClipPath2);
const tmp5 = ((multiplyMatrices) => {
  class ClipPath {
    constructor() {
      ClipPath.default(this, ClipPath);
      return _callSuper.default(this, ClipPath, arguments);
    }
  }
  _inherits.default(ClipPath, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const props = this.props;
      const jsx = React.jsx;
      const obj = { ref: this.refMethod };
      const merged = Object.assign(propsAndStyles.extract(this, props));
      obj["children"] = props.children;
      return <_default ref={this.refMethod} />;
    }
  };
  const items = [entry];
  return _createClass.default(ClipPath, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "ClipPath";

export default closure_7;
