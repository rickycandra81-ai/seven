// Module ID: 810
// Function ID: 9127
// Name: Defs
// Dependencies: [8, 9, 14, 19, 114, 811, 288]

// Module 810 (Defs)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import RNSVGDefs2 from "RNSVGDefs" /* 811 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const RNSVGDefs = _interopDefault(RNSVGDefs2);
const tmp4 = ((Component) => {
  class Defs {
    constructor() {
      Defs.default(this, Defs);
      return _callSuper.default(this, Defs, arguments);
    }
  }
  _inherits.default(Defs, Component);
  const entry = {
    key: "render",
    value: function render() {
      return <RNSVGDefs.default>{this.props.children}</RNSVGDefs.default>;
    }
  };
  const items = [entry];
  return _createClass.default(Defs, items);
})(react.Component);
let closure_6 = tmp4;
tmp4.displayName = "Defs";

export default closure_6;
