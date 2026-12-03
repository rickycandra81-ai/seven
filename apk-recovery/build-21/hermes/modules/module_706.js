// Module ID: 706
// Function ID: 8227
// Dependencies: [707, 709, 711, 668, 686, 690, 666]

// Module 706
import hasToStringTagShams from "hasToStringTagShams" /* 666 */;
import forEach_mod from "forEach" /* 707 */;
import availableTypedArrays from "availableTypedArrays" /* 709 */;
import callBind from "callBind" /* 711 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 668 */;
import module_686 from "module_686" /* 686 */;
import module_690 from "module_690" /* 690 */;

let closure_1;

function tryTypedArrays(arg0) {
  let closure_0;
  forEach = arg0;
  let c1 = false;
  let tmp = forEach(closure_10, (fn, arg1) => {
    const tmp = closure_1;
    if (!tmp) {
      try {
        if ("$" + fn(closure_0) === arg1) {
          closure_1 = closure_1_8(arg1, 1);
        }
      } catch (err) {
      }
    }
  });
  return c1;
}
function trySlices(arg0) {
  let closure_0;
  forEach = arg0;
  let c1 = false;
  let tmp = forEach(closure_10, (fn, arg1) => {
    const tmp = closure_1;
    if (!tmp) {
      try {
        fn(closure_0);
        closure_1 = closure_1_8(arg1, 1);
      } catch (err) {
      }
    }
  });
  return c1;
}
function isTATag(arg0) {
  return closure_9(closure_7, arg0) > -1;
}
let forEach = forEach_mod;
let closure_4 = callBoundIntrinsic("Object.prototype.toString");
let tmp6 = hasToStringTagShams();
let closure_5 = tmp6;
if (typeof globalThis !== "undefined") {
  global = globalThis;
}
const _module1Result = availableTypedArrays();
let closure_8 = callBoundIntrinsic("String.prototype.slice");
let tmp8 = callBoundIntrinsic("Array.prototype.indexOf", true) || (function indexOf(arg0, arg1) {
  let num = 0;
  if (0 < arg0.length) {
    while (arg0[num] !== arg1) {
      num = num + 1;
    }
    return num;
  }
  return -1;
});
let closure_9 = tmp8;
let closure_10 = Object.create(null);
if (tmp6) {
  if (module_686) {
    if (module_690) {
      forEach(_module1Result, (arg0) => {
        const tmp = new global[arg0]();
        if (Symbol.toStringTag in tmp) {
          const tmp2 = module_690;
          if (tmp2) {
            const tmp4 = module_690(tmp);
            const _Symbol = Symbol;
            const tmp6 = module_686(tmp4, Symbol.toStringTag);
            let tmp7 = tmp6;
            if (!tmp7) {
              tmp7 = tmp6;
              if (tmp4) {
                const _Symbol2 = Symbol;
                tmp7 = module_686(module_690(tmp4), Symbol.toStringTag);
              }
            }
            if (tmp7) {
              if (tmp7.get) {
                closure_10["$" + arg0] = callBind(tmp7.get);
              }
            }
          }
        }
      });
    }
    module.exports = function whichTypedArray(obj) {
      const tmp = obj;
      if (tmp) {
        if (typeof obj === "object") {
          const tmp2 = closure_5;
          if (tmp2) {
            const tmp8 = module_686;
            if (tmp8) {
              return tryTypedArrays(obj);
            } else {
              return null;
            }
          } else {
            const tmp5 = closure_8(closure_4(obj), 8, -1);
            if (isTATag(tmp5)) {
              return tmp5;
            } else if (tmp5 !== "Object") {
              return false;
            } else {
              return trySlices(obj);
            }
          }
        }
      }
      return false;
    };
  }
}
forEach(_module1Result, (arg0) => {
  const arr = new global[arg0]();
  if (arr.slice || arr.set) {
    closure_10["$" + arg0] = callBind(arr.slice || arr.set);
  }
});
