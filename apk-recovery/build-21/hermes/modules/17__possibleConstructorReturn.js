// Module ID: 17
// Function ID: 698
// Name: _possibleConstructorReturn
// Dependencies: [11, 18]

// Module 17 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 11 */;
import _assertThisInitialized from "_assertThisInitialized" /* 18 */;

let closure_0 = _typeof.default;

export default function _possibleConstructorReturn(arg0, arg1) {
  const tmp = arg1;
  if (tmp) {
    return arg1;
  }
  if (undefined !== arg1) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Derived constructors may only return object or undefined");
    throw typeError;
  } else {
    return _assertThisInitialized(arg0);
  }
};
