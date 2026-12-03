// Module ID: 356
// Function ID: 5183
// Dependencies: [354, 114]

// Module 356
import react_mod from "react" /* 354 */;
import react_mod2 from "react" /* 114 */;

let current, fn;

function useMergeRefs() {
  let num;
  const length = arguments.length;
  let array = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    array[num] = arguments[num];
  }
  const items = [...array];
  return array.default(react.useCallback((current) => {
    array = current;
    let closure_1 = array.map((fn) => {
      current = fn;
      if (fn != null) {
        if (typeof fn === "function") {
          fn = fn(current);
          if (typeof fn !== "function") {
            fn = () => {
              closure_0(null);
            };
          }
          return fn;
        } else {
          fn.current = current;
          return () => {
            closure_0.current = null;
          };
        }
      }
    });
    return () => {
      const iter = closure_1[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        if (nextResult != null) {
          let nextResultResult = nextResult();
        }
        continue;
      }
    };
  }, items));
}
let react = react_mod2;
if (!react) {
  const tmp4 = { default: react };
  const obj2 = { default: react };
}
react = react_mod2;

export default useMergeRefs;
