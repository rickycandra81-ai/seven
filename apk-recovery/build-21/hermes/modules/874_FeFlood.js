// Module ID: 874
// Function ID: 9517
// Name: FeFlood
// Dependencies: [8, 9, 14, 19, 114, 875, 860, 862, 288]

// Module 874 (FeFlood)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import RNSVGFeFlood2 from "RNSVGFeFlood" /* 875 */;
import react from "react" /* 114 */;
import module_860 from "module_860" /* 860 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGFeFlood = _interopDefault(RNSVGFeFlood2);
let closure_6 = _interopDefault(module_860);
const module_862 = _interopDefault(_mod862);
const tmp6 = ((module_862) => {
  class FeFlood {
    constructor() {
      FeFlood.default(this, FeFlood);
      return _callSuper.default(this, FeFlood, arguments);
    }
  }
  _inherits.default(FeFlood, module_862);
  const entry = {
    key: "render",
    value: function render() {
      const self = this;
      const jsx = React.jsx;
      const merged = Object.assign(module_860.extractFilter(this.props));
      const merged1 = Object.assign(closure_1_6.default(this.props));
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(FeFlood, items);
})(module_862.default);
let closure_8 = tmp6;
tmp6.displayName = "FeFlood";
const obj2 = {};
let merged = Object.assign(tmp6.defaultPrimitiveProps);
obj2["floodColor"] = "black";
obj2["floodOpacity"] = 1;
tmp6.defaultProps = obj2;

export default closure_8;
