// Module ID: 532
// Function ID: 6753
// Dependencies: [9, 8, 14, 19, 21]

// Module 532
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;

let defaultResult, defaultResult1, items;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((arg0) => {
  class CodedError {
    constructor(arg0, arg1) {
      defaultResult = closure_1_1.default(this, CodedError);
      items = [];
      items[0] = arg1;
      defaultResult1 = closure_1_2.default(this, CodedError, items);
      defaultResult1.code = arg0;
      return defaultResult1;
    }
  }
  _inherits.default(CodedError, arg0);
  return CodedError.default(CodedError);
})(_mod21(Error));
const CodedError_export = closure_4;

export { CodedError_export as CodedError };
