// Module ID: 21
// Function ID: 707
// Dependencies: [15, 20, 22, 23]

// Module 21
import _getPrototypeOf from "_getPrototypeOf" /* 15 */;
import _setPrototypeOf from "_setPrototypeOf" /* 20 */;
import _isNativeFunction from "_isNativeFunction" /* 22 */;
import _construct from "_construct" /* 23 */;

function _wrapNativeSuper(arg0) {
  let map;
  if ("function" === typeof Map) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map();
  }
  _wrapNativeSuper = function _wrapNativeSuper(arg0) {
    let closure_0 = arg0;
    class Wrapper {
      constructor() {
        return closure_2_4(closure_0, arguments, closure_2_1(this).constructor);
      }
    }
    if (null !== arg0) {
      class Wrapper {
        constructor() {
          return closure_2_4(closure_0, arguments, closure_2_1(this).constructor);
        }
      }
    }
    return arg0;
  };
  map.exports = _wrapNativeSuper;
  return _wrapNativeSuper(arg0);
}

export default _wrapNativeSuper;
