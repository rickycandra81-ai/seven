// Module ID: 722
// Function ID: 8322
// Name: keys2
// Dependencies: [723, 724]

// Module 722 (keys2)
import isArguments2 from "isArguments" /* 724 */;
import isArguments from "isArguments" /* 723 */;

let keys2;
if (keys) {
  keys2 = function keys(arg0) {
    return keys(arg0);
  };
} else {
  keys2 = isArguments2;
}
keys2 = Object.keys;
keys2.shim = function shimObjectKeys() {
  if (Object.keys) {
    if (!(function() {
      keys = Object.keys(arguments);
      return keys && keys.length === arguments.length;
    })(1, 2)) {
      const _Object2 = Object;
      Object.keys = function keys(arr) {
        if (isArguments(arr)) {
          return keys2(slice.call(arr));
        } else {
          return keys2(arr);
        }
      };
    }
  } else {
    const _Object = Object;
    Object.keys = keys2;
  }
  return Object.keys || keys2;
};

export default keys2;
