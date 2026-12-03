// Module ID: 19
// Function ID: 702
// Name: _inherits
// Dependencies: [20]

// Module 19 (_inherits)
import _setPrototypeOf from "_setPrototypeOf" /* 20 */;


export default function _inherits(value, arg1) {
  if ("function" !== typeof arg1) {
    if (null !== arg1) {
      const _TypeError = TypeError;
      const prototype2 = TypeError.prototype;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Super expression must either be null or a function");
      throw typeError;
    }
  }
  let prototype = arg1;
  const _Object = Object;
  if (arg1) {
    prototype = arg1.prototype;
  }
  const obj = { value, writable: true, configurable: true };
  value.prototype = create(prototype, { constructor: obj });
  Object.defineProperty(value, "prototype", { writable: false });
  if (arg1) {
    _setPrototypeOf(value, arg1);
  }
};
