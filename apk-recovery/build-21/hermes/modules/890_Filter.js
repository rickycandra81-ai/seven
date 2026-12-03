// Module ID: 890
// Function ID: 9610
// Name: Filter
// Dependencies: [8, 9, 14, 19, 114, 891, 784, 288]

// Module 890 (Filter)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGFilter2 from "RNSVGFilter" /* 891 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGFilter = _interopDefault(RNSVGFilter2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const tmp5 = ((multiplyMatrices) => {
  class Filter {
    constructor() {
      Filter.default(this, Filter);
      return _callSuper.default(this, Filter, arguments);
    }
  }
  _inherits.default(Filter, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      const size = { name: props.id, x: props.x, y: props.y, width: props.width, height: props.height, filterUnits: props.filterUnits, primitiveUnits: props.primitiveUnits };
      const jsx = React.jsx;
      const obj = { ref };
      const merged = Object.assign(size);
      obj["children"] = this.props.children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Filter, items);
})(multiplyMatrices.default);
let closure_6 = tmp5;
tmp5.displayName = "Filter";
tmp5.defaultProps = { x: "-10%", y: "-10%", width: "120%", height: "120%", filterUnits: "objectBoundingBox", primitiveUnits: "userSpaceOnUse" };

export default closure_6;
