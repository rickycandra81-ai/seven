// Module ID: 707
// Function ID: 8237
// Name: forEach
// Dependencies: [708]

// Module 707 (forEach)
import module_708 from "module_708" /* 708 */;

function isArray(arr) {
  return toString.call(arr) === "[object Array]";
}
function forEachArray(arr, call, arr2) {
  let num;
  const length = arr.length;
  for (let num = 0; num < length; num = num + 1) {
    if (hasOwnProperty.call(arr, num)) {
      if (arr == null) {
        let tmp8 = call(arr[num], num, arr);
      } else {
        let callResult = call.call(arr, arr[num], tmp2, arr);
      }
    }
  }
}
function forEachString(self, call, arr) {
  let num;
  const length = self.length;
  for (let num = 0; num < length; num = num + 1) {
    if (arr == null) {
      let tmp7 = call(self.charAt(num), num, self);
    } else {
      let callResult = call.call(arr, self.charAt(num), tmp, self);
    }
  }
}
function forEachObject(arr, call, arr2) {
  for (const key10007 in arr) {
    let tmp7 = key10007;
    if (!hasOwnProperty.call(arr, key10007)) {
      continue;
    } else {
      if (arr == null) {
        let tmp6 = call(arr[key10007], key10007, arr);
        continue;
      } else {
        let callResult = call.call(arr, arr[key10007], tmp7, arr);
        continue;
      }
      continue;
    }
    continue;
  }
}

export default function forEach(arr, call, arr2) {
  if (module_708(call)) {
    if (isArray(arr)) {
      forEachArray(arr, call, tmp4);
    } else if (typeof arr === "string") {
      forEachString(arr, call, tmp4);
    } else {
      forEachObject(arr, call, tmp4);
    }
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("iterator must be a function");
    throw typeError;
  }
};
