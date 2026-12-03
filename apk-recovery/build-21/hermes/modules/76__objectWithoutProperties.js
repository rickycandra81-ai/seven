// Module ID: 76
// Function ID: 1342
// Name: _objectWithoutProperties
// Dependencies: [77]

// Module 76 (_objectWithoutProperties)
import _objectWithoutPropertiesLoose from "_objectWithoutPropertiesLoose" /* 77 */;


export default function _objectWithoutProperties(arr, arr2) {
  if (null == arr) {
    return {};
  } else {
    const tmp5 = _objectWithoutPropertiesLoose(arr, arr);
    const _Object2 = Object;
    if (Object.getOwnPropertySymbols) {
      let num;
      const _Object = Object;
      const ownPropertySymbols = Object.getOwnPropertySymbols(arr);
      for (let num = 0; num < ownPropertySymbols.length; num = num + 1) {
        let tmp = ownPropertySymbols[num];
        let callResult = -1 === arr.indexOf(tmp);
        if (callResult) {
          let propertyIsEnumerable = {}.propertyIsEnumerable;
          callResult = propertyIsEnumerable.call(arr, tmp);
        }
        if (callResult) {
          tmp5[tmp] = arr[tmp];
        }
      }
    }
    return tmp5;
  }
};
