// Module ID: 881
// Function ID: 9557
// Name: FeOffset
// Dependencies: [8, 9, 14, 19, 114, 882, 860, 862, 288]

// Module 881 (FeOffset)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import RNSVGFeOffset2 from "RNSVGFeOffset" /* 882 */;
import react from "react" /* 114 */;
import module_860 from "module_860" /* 860 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGFeOffset = _interopDefault(RNSVGFeOffset2);
const module_862 = _interopDefault(_mod862);
const tmp5 = ((module_862) => {
  class FeOffset {
    constructor() {
      FeOffset.default(this, FeOffset);
      return _callSuper.default(this, FeOffset, arguments);
    }
  }
  _inherits.default(FeOffset, module_862);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const jsx = React.jsx;
      const merged = Object.assign(this.props);
      const merged1 = Object.assign(module_860.extractFilter(this.props));
      const merged2 = Object.assign(module_860.extractIn(this.props));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(FeOffset, items);
})(module_862.default);
let closure_7 = tmp5;
tmp5.displayName = "FeOffset";
const obj2 = {};
let merged = Object.assign(tmp5.defaultPrimitiveProps);
obj2["dx"] = 0;
obj2["dy"] = 0;
tmp5.defaultProps = obj2;

export default closure_7;
