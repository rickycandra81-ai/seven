// Module ID: 187
// Function ID: 2342
// Dependencies: [8, 9, 14, 19, 188, 183]

// Module 187
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod183 from "module_183" /* 183 */;
import _mod188 from "module_188" /* 188 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_188 = _interopDefault(_mod188);
const module_183 = _interopDefault(_mod183);
let closure_5 = ((module_188) => {
  class ReadOnlyText {
    constructor() {
      ReadOnlyText.default(this, ReadOnlyText);
      return _callSuper.default(this, ReadOnlyText, arguments);
    }
  }
  _inherits.default(ReadOnlyText, module_188);
  const items = [, ];
  const obj = {
    key: "nodeName",
    get() {
      return "#text";
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "nodeType",
    get() {
      return module_183.default.TEXT_NODE;
    }
  };
  items[1] = obj2;
  return _createClass.default(ReadOnlyText, items);
})(module_188.default);

export default closure_5;
