// Module ID: 720
// Function ID: 8316
// Name: getPolyfill
// Dependencies: [721]

// Module 720 (getPolyfill)
import assign from "assign" /* 721 */;

function lacksProperEnumerationOrder() {
  let length;
  if (Object.assign) {
    const split = "abcdefghijklmnopqrst".split;
    const parts = "abcdefghijklmnopqrst".split("");
    const obj = {};
    let num = 0;
    if (0 < parts.length) {
      do {
        obj[parts[num]] = parts[num];
        num = num + 1;
        length = parts.length;
      } while (num < length);
    }
    const _Object = Object;
    const merged = Object.assign({}, obj);
    let str3 = "";
    let str4 = "";
    const keys = Object.keys();
    if (keys !== undefined) {
      str4 = str3;
      while (keys[obj] !== undefined) {
        str3 = `${tmp5}`;
        continue;
      }
    }
    return "abcdefghijklmnopqrst" !== str4;
  } else {
    return false;
  }
}
function assignHasPendingExceptions() {
  if (Object.assign) {
    const _Object = Object;
    if (Object.preventExtensions) {
      const _Object2 = Object;
      const obj = {};
      obj[1] = 2;
      const preventExtensionsResult = Object.preventExtensions(obj);
      try {
        const _Object3 = Object;
        const merged = Object.assign(preventExtensionsResult, "xy");
        return false;
      } catch (err) {
        return preventExtensionsResult[1] === "y";
      }
    }
  }
  return false;
}

export default function getPolyfill() {
  if (Object.assign) {
    if (lacksProperEnumerationOrder()) {
      return assign;
    } else if (assignHasPendingExceptions()) {
      return assign;
    } else {
      const _Object = Object;
      return Object.assign;
    }
  } else {
    return assign;
  }
};
