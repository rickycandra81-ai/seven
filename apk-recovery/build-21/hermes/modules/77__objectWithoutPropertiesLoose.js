// Module ID: 77
// Function ID: 1344
// Name: _objectWithoutPropertiesLoose
// Dependencies: []

// Module 77 (_objectWithoutPropertiesLoose)

export default function _objectWithoutPropertiesLoose(arr, arr2) {
  if (null == arr) {
    return {};
  } else {
    const obj = {};
    for (const key10007 in arr) {
      let hasOwnProperty = {}.hasOwnProperty;
      if (!hasOwnProperty.call(arr, key10007)) {
        continue;
      } else {
        if (-1 !== arr.indexOf(key10007)) {
          continue;
        } else {
          obj[key10007] = arr[key10007];
          continue;
        }
        continue;
      }
      continue;
    }
    return obj;
  }
};
