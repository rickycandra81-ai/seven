// Module ID: 888
// Function ID: 9598
// Name: FeTile
// Dependencies: [8, 9, 14, 19, 805, 862]

// Module 888 (FeTile)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import warnOnce from "warnOnce" /* 805 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((arg0) => {
  class FeTile {
    constructor() {
      FeTile.default(this, FeTile);
      return _callSuper.default(this, FeTile, arguments);
    }
  }
  _inherits.default(FeTile, arg0);
  const entry = {
    key: "render",
    value: function render() {
      const result = warnOnce.warnUnimplementedFilter();
      return null;
    }
  };
  const items = [entry];
  return _createClass.default(FeTile, items);
})(_mod862);
let closure_5 = tmp3;
tmp3.displayName = "FeTile";
const obj2 = {};
const merged = Object.assign(tmp3.defaultPrimitiveProps);
tmp3.defaultProps = obj2;

export default closure_5;
