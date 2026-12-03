// Module ID: 844
// Function ID: 9317
// Name: Stop
// Dependencies: [8, 9, 14, 19, 114]

// Module 844 (Stop)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import react from "react" /* 114 */;

let array, closure_0, defaultResult, defaultResult1, length;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((Component) => {
  class Stop {
    constructor() {
      defaultResult = Stop.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.setNativeProps = () => {
        const parent = defaultResult1.props.parent;
        if (parent) {
          parent.forceUpdate();
        }
      };
      return defaultResult1;
    }
  }
  _inherits.default(Stop, Component);
  const entry = {
    key: "render",
    value: function render() {
      return null;
    }
  };
  let items = [entry];
  return _createClass.default(Stop, items);
})(react.Component);
let closure_4 = tmp3;
tmp3.displayName = "Stop";

export default closure_4;
