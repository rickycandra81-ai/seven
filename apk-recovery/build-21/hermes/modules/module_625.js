// Module ID: 625
// Function ID: 7490
// Dependencies: [621]
// Exports: useAsyncStorage

// Module 625
import module_621_mod from "module_621" /* 621 */;

let tmp3;
let module_621 = module_621_mod;
if (!module_621) {
  tmp3 = { default: module_621 };
  const obj = { default: module_621 };
} else {
  tmp3 = module_621;
}
module_621 = tmp3;

export function useAsyncStorage(arg0) {
  let closure_0 = arg0;
  return {
    getItem() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [closure_0, ...array];
      const _default = closure_0.default;
      return _default.getItem.apply(items);
    },
    setItem() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [closure_0, ...array];
      const _default = closure_0.default;
      return _default.setItem.apply(items);
    },
    mergeItem() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [closure_0, ...array];
      const _default = closure_0.default;
      return _default.mergeItem.apply(items);
    },
    removeItem() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [closure_0, ...array];
      const _default = closure_0.default;
      return _default.removeItem.apply(items);
    }
  };
}
