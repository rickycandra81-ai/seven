// Module ID: 833
// Function ID: 9256
// Name: Path
// Dependencies: [8, 9, 14, 19, 114, 795, 784, 834, 288]

// Module 833 (Path)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGPath2 from "RNSVGPath" /* 834 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGPath = _interopDefault(RNSVGPath2);
const tmp5 = ((multiplyMatrices) => {
  class Path {
    constructor() {
      Path.default(this, Path);
      return _callSuper.default(this, Path, arguments);
    }
  }
  _inherits.default(Path, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const props = this.props;
      const obj = {};
      const d = props.d;
      const merged = Object.assign(propsAndStyles.extract(this, props));
      obj["d"] = d;
      const jsx = React.jsx;
      const merged1 = Object.assign(obj);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(Path, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Path";

export default closure_7;
