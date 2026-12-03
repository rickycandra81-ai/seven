// Module ID: 105
// Function ID: 1581
// Name: _superPropBase
// Dependencies: [106]

// Module 105 (_superPropBase)
import _superPropBase from "_superPropBase" /* 106 */;

function _get() {
  let tmp;
  if ("undefined" !== typeof Reflect) {
    let exports;
    const _Reflect = Reflect;
    if (Reflect.get) {
      const _Reflect2 = Reflect;
      exports = get.bind();
    }
    tmp.exports = exports;
    let tmp2 = module;
    return exports(...arguments);
  }
  exports = function(arr, arg1, arg2) {
    let tmp = arg2;
    const tmp2 = _superPropBase(arr, arg1);
    if (tmp2) {
      let callResult;
      const _Object = Object;
      const iter = Object.getOwnPropertyDescriptor(tmp2, arg1);
      if (iter.get) {
        const get = iter.get;
        const call = get.call;
        if (arguments.length < 3) {
          tmp = arr;
        }
        callResult = call(tmp);
      } else {
        callResult = iter.value;
      }
      return callResult;
    }
  };
}

export default _get;
