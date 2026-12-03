// Module ID: 880
// Function ID: 9550
// Name: FeMergeNode
// Dependencies: [8, 9, 14, 19, 862]

// Module 880 (FeMergeNode)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;

let array, closure_0, defaultResult, defaultResult1, length;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((arg0) => {
  class FeMergeNode {
    constructor() {
      defaultResult = FeMergeNode.default(this, closure_0);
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
  _inherits.default(FeMergeNode, arg0);
  const entry = {
    key: "render",
    value: function render() {
      return null;
    }
  };
  let items = [entry];
  return _createClass.default(FeMergeNode, items);
})(_mod862);
let closure_4 = tmp3;
tmp3.displayName = "FeMergeNode";

export default closure_4;
