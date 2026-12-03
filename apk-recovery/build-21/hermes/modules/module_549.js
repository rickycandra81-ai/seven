// Module ID: 549
// Function ID: 6817
// Dependencies: [9, 8, 14, 19, 532, 530]

// Module 549
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import module_532 from "module_532" /* 532 */;
import module_530 from "module_530" /* 530 */;

let _default, defaultResult, items;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((CodedError) => {
  class UnavailabilityError {
    constructor(arg0, arg1) {
      defaultResult = closure_1_1.default(this, UnavailabilityError);
      _default = closure_1_2.default;
      items = ["ERR_UNAVAILABLE"];
      items[1] = "The method or property " + CodedError + "." + arg1 + " is not available on " + "android" + ", are you sure you've linked all the native dependencies properly?";
      return _default(this, UnavailabilityError, items);
    }
  }
  _inherits.default(UnavailabilityError, CodedError);
  return UnavailabilityError.default(UnavailabilityError);
})(module_532.CodedError);
const UnavailabilityError_export = closure_4;

export { UnavailabilityError_export as UnavailabilityError };
