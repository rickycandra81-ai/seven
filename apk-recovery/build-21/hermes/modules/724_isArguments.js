// Module ID: 724
// Function ID: 8329
// Name: isArguments
// Dependencies: [723]

// Module 724 (isArguments)
import isArguments from "isArguments" /* 723 */;

let tmp;
let keys;
if (!Object.keys) {
  const _Object = Object;
  const _Object2 = Object;
  let tmp2 = dependencyMap;
  let tmp3 = require;
  let closure_2 = isArguments;
  const _Object3 = Object;
  let tmp4 = null;
  const obj2 = { toString: null };
  let closure_3 = !propertyIsEnumerable.call(obj2, "toString");
  let closure_4 = propertyIsEnumerable.call(() => {

  }, "prototype");
  let closure_5 = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"];
  function equalsConstructorPrototype(arg0) {
    const constructor = arg0.constructor;
    return constructor && constructor.prototype === arg0;
  }
  const obj3 = { $applicationCache: true, $console: true, $external: true, $frame: true, $frameElement: true, $frames: true, $innerHeight: true, $innerWidth: true, $onmozfullscreenchange: true, $onmozfullscreenerror: true, $outerHeight: true, $outerWidth: true, $pageXOffset: true, $pageYOffset: true, $parent: true, $scrollLeft: true, $scrollTop: true, $scrollX: true, $scrollY: true, $self: true, $webkitIndexedDB: true, $webkitStorageInfo: true, $window: true };
  const _window = window;
  let flag = false;
  const obj = hasOwnProperty;
  if (typeof window !== "undefined") {
    const _window6 = window;
    flag = false;
    const keys1 = Object.keys();
    if (keys1 !== undefined) {
      flag = false;
      while (keys1[tmp] !== undefined) {
        let tmp17 = tmp6;
        try {
          if (!obj3["$" + tmp17]) {
            let tmp9 = hasOwnProperty;
            let _window2 = window;
            if (obj.call(window, tmp17)) {
              let _window3 = window;
              if (window[tmp17] !== null) {
                let _window4 = window;
                if (typeof window[tmp17] === "object") {
                  try {
                    let tmp13 = equalsConstructorPrototype;
                    let _window5 = window;
                    let tmp5Result = tmp5(window[tmp17]);
                  } catch (err) {
                    flag = true;
                    break;
                  }
                }
              }
            }
          }
          continue;
        } catch (err) {
          flag = true;
          break;
        }
      }
    }
  }
  function equalsConstructorPrototypeIfNotBuggy(arg0) {
    if (typeof window !== "undefined") {
      const tmp = flag;
      if (tmp) {
        try {
          return equalsConstructorPrototype(arg0);
        } catch (err) {
          return false;
        }
      }
    }
    return equalsConstructorPrototype(arg0);
  }
  keys = function keys(arr) {
    let length;
    let length2;
    const tmp2 = toString.call(arr) === "[object Function]";
    const tmp3 = closure_2(arr);
    const items = [];
    const tmp4 = arr !== null && typeof arr === "object" && toString.call(arr) === "[object String]";
    if (!(arr !== null && typeof arr === "object")) {
      if (!tmp2) {
        if (!tmp3) {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("Object.keys called on a non-object");
          throw typeError;
        }
      }
    }
    const tmp9 = closure_4 && tmp2;
    if (tmp4) {
      if (arr.length > 0) {
        if (!hasOwnProperty.call(arr, 0)) {
          let num2 = 0;
          if (0 < arr.length) {
            do {
              let _String = String;
              arr = items.push(String(num2));
              num2 = num2 + 1;
              length = arr.length;
            } while (num2 < length);
          }
        }
      }
    }
    if (tmp3) {
      if (arr.length > 0) {
        let num4 = 0;
        if (0 < arr.length) {
          do {
            let _String3 = String;
            let arr5 = items.push(String(num4));
            num4 = num4 + 1;
            length2 = arr.length;
          } while (num4 < length2);
        }
      }
      const tmp17 = closure_3;
      if (tmp17) {
        let num5 = 0;
        if (0 < closure_5.length) {
          do {
            if (!tmp19) {
              if (hasOwnProperty.call(arr, closure_5[num5])) {
                let arr6 = items.push(closure_5[num5]);
              }
            }
            num5 = num5 + 1;
          } while (num5 < closure_5.length);
        }
      }
      return items;
    }
    for (const key10048 in arr) {
      if (!tmp9) {
        if (!hasOwnProperty.call(arr, key10048)) {
          continue;
        } else {
          let _String2 = String;
          let arr7 = items.push(String(key10048));
          continue;
        }
        continue;
      }
      continue;
    }
  };
}

export default keys;
