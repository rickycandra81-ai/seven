// Module ID: 165
// Function ID: 2025
// Dependencies: [8, 9, 14, 19, 166]

// Module 165
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod166 from "module_166" /* 166 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((arg0) => {
  class CustomEvent {
    constructor(arg0, detail) {
      detail = undefined;
      CustomEvent.default(this, CustomEvent);
      const items = [arg0, detail];
      const defaultResult1 = _callSuper.default(this, CustomEvent, items);
      if (detail != null) {
        detail = detail.detail;
      }
      defaultResult1._detail = detail;
      return defaultResult1;
    }
  }
  _inherits.default(CustomEvent, arg0);
  let items = [];
  const obj = {
    key: "detail",
    get() {
      return this._detail;
    }
  };
  items[0] = obj;
  return _createClass.default(CustomEvent, items);
})(_mod166);

export default closure_4;
