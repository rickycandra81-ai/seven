// Module ID: 72
// Function ID: 1234
// Dependencies: [9, 8, 14, 19, 21]

// Module 72
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;

let defaultResult, defaultResult1, items, tmp3;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((arg0) => {
  class MetroServerError {
    constructor(arg0, arg1) {
      defaultResult = closure_1_1.default(this, MetroServerError);
      items = [];
      items[0] = arg0.message;
      defaultResult1 = closure_1_2.default(this, MetroServerError, items);
      defaultResult1.code = "METRO_SERVER_ERROR";
      defaultResult1.name = "MetroServerError";
      defaultResult1.url = arg1;
      for (const key10017 in arg0) {
        tmp3 = key10017;
        defaultResult1[key10017] = arg0[key10017];
        continue;
      }
      return defaultResult1;
    }
  }
  _inherits.default(MetroServerError, arg0);
  return MetroServerError.default(MetroServerError);
})(_mod21(Error));
const MetroServerError_export = closure_4;

export { MetroServerError_export as MetroServerError };
