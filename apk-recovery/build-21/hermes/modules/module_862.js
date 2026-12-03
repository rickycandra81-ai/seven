// Module ID: 862
// Function ID: 9434
// Dependencies: [9, 8, 14, 19, 114]

// Module 862
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import react from "react" /* 114 */;

let array, closure_0, defaultResult, defaultResult1, items, length;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((Component) => {
  class FilterPrimitive {
    constructor() {
      defaultResult = closure_1_1.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.root = null;
      defaultResult1.refMethod = function refMethod() { /* body not rendered: F9439 */ };
      defaultResult1.setNativeProps = function setNativeProps() { /* body not rendered: F9440 */ };
      return defaultResult1;
    }
  }
  _inherits.default(FilterPrimitive, Component);
  return FilterPrimitive.default(FilterPrimitive);
})(react.Component);
let closure_4 = tmp3;
tmp3.defaultPrimitiveProps = {};

export default closure_4;
