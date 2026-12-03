// Module ID: 386
// Function ID: 5655
// Name: unstable_setImageComponentDecorator
// Dependencies: [356, 114]
// Exports: unstable_getImageComponentDecorator, unstable_registerImageAttachedCallback, unstable_setImageComponentDecorator, unstable_unregisterImageAttachedCallback, useWrapRefWithImageAttachedCallbacks

// Module 386 (unstable_setImageComponentDecorator)
import module_356_mod from "module_356" /* 356 */;
import react from "react" /* 114 */;

let tmp3;
let module_356 = module_356_mod;
if (!module_356) {
  tmp3 = { default: module_356 };
  const obj = { default: module_356 };
} else {
  tmp3 = module_356;
}
module_356 = tmp3;
const set = new Set();

export function unstable_setImageComponentDecorator(arg0) {
  let closure_2 = arg0;
}
export function unstable_getImageComponentDecorator() {
  return closure_2;
}
export function unstable_registerImageAttachedCallback(arg0) {
  set.add(arg0);
}
export function unstable_unregisterImageAttachedCallback(arg0) {
  set.delete(arg0);
}
export function useWrapRefWithImageAttachedCallbacks(ref) {
  module_356 = react.useRef([]);
  ref = react.useRef(null);
  if (ref.current == null) {
    ref.current = (arg0) => {
      ref = arg0;
      if (arg0 == null) {
        if (ref.current.length > 0) {
          let current = ref.current;
          const item = current.forEach((fn) => fn());
          ref.current = [];
        }
      } else {
        let tmp = set;
        const item1 = set.forEach((fn) => {
          const tmp = fn(ref);
          if (tmp != null) {
            const current = ref.current;
            current.push(tmp);
          }
        });
      }
    };
  }
  return module_356.default(ref, ref.current);
}
