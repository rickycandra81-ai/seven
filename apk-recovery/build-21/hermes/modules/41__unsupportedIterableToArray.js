// Module ID: 41
// Function ID: 1045
// Name: _unsupportedIterableToArray
// Dependencies: [42]

// Module 41 (_unsupportedIterableToArray)
import _arrayLikeToArray from "_arrayLikeToArray" /* 42 */;


export default function _unsupportedIterableToArray(arr, arg1) {
  if (arr) {
    if ("string" === typeof arr) {
      return _arrayLikeToArray(arr, arg1);
    } else {
      const toString = {}.toString;
      const callResult = toString.call(arr);
      const substr = callResult.slice(8, -1);
      let name = substr;
      const tmp = "Object" === substr && arr.constructor;
      if (tmp) {
        name = arr.constructor.name;
      }
      if ("Map" !== name) {
        if ("Set" !== name) {
          if ("Arguments" === name) {
            arr = _arrayLikeToArray(arr, arg1);
          }
        }
        return arr;
      }
      const _Array = Array;
      arr = Array.from(arr);
    }
  }
};
