// Module ID: 106
// Function ID: 1584
// Name: _superPropBase
// Dependencies: [15]

// Module 106 (_superPropBase)
import _getPrototypeOf from "_getPrototypeOf" /* 15 */;


export default function _superPropBase(arr, baseState) {
  const hasOwnProperty = {}.hasOwnProperty;
  let tmp = arr;
  if (!hasOwnProperty.call(arr, baseState)) {
    let tmp3 = _getPrototypeOf(arr);
    tmp = tmp3;
    if (null !== tmp3) {
      const hasOwnProperty2 = {}.hasOwnProperty;
      tmp = tmp3;
      while (!hasOwnProperty2.call(tmp3, baseState)) {
        tmp3 = _getPrototypeOf(tmp3);
        tmp = tmp3;
        if (null === tmp3) {
          break;
        }
      }
    }
  }
  return tmp;
};
