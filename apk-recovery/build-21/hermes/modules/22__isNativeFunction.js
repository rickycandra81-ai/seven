// Module ID: 22
// Function ID: 711
// Name: _isNativeFunction
// Dependencies: []

// Module 22 (_isNativeFunction)

export default function _isNativeFunction(arr) {
  try {
    const _Function = Function;
    const callResult = toString.call(arr);
    return -1 !== callResult.indexOf("[native code]");
  } catch (err) {
    return "function" === typeof arr;
  }
};
