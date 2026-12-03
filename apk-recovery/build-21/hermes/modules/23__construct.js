// Module ID: 23
// Function ID: 713
// Name: _construct
// Dependencies: [16, 20]

// Module 23 (_construct)
import _isNativeReflectConstruct from "_isNativeReflectConstruct" /* 16 */;
import _setPrototypeOf from "_setPrototypeOf" /* 20 */;


export default function _construct(bind, arg1, arg2) {
  if (_isNativeReflectConstruct()) {
    const _Reflect = Reflect;
    return construct(...arguments);
  } else {
    const items = [null];
    const push = items.push;
    push.apply(items, arg1);
    bind = bind.bind;
    const applyResult1 = bind.apply(bind, items);
    const prototype = applyResult1.prototype;
    const self = this;
    const self2 = this;
    const applyResult11 = new applyResult1();
    if (arg2) {
      _setPrototypeOf(applyResult11, arg2.prototype);
    }
    return applyResult11;
  }
};
