// Module ID: 14
// Function ID: 689
// Name: _callSuper
// Dependencies: [15, 16, 17]

// Module 14 (_callSuper)
import _possibleConstructorReturn from "_possibleConstructorReturn" /* 17 */;
import _getPrototypeOf from "_getPrototypeOf" /* 15 */;
import _isNativeReflectConstruct from "_isNativeReflectConstruct" /* 16 */;

_possibleConstructorReturn;

export default function _callSuper(arg0, arg1, arg2) {
  let constructResult;
  let items = arg2;
  const obj = _getPrototypeOf(arg1);
  const tmp = closure_2;
  if (_isNativeReflectConstruct()) {
    const _Reflect = Reflect;
    if (!items) {
      items = [];
    }
    constructResult = construct(obj, items, _getPrototypeOf(arg0).constructor);
  } else {
    constructResult = obj.apply(arg0, items);
  }
  return tmp(arg0, constructResult);
};
