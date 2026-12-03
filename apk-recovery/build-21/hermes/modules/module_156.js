// Module ID: 156
// Function ID: 1974
// Dependencies: [53]

// Module 156
import _mod53 from "module_53" /* 53 */;

let _global, closure_0;

let closure_3 = (() => {
  if (_global.RN$Bridgeless === true) {
    return (arg0, fn) => {
      closure_0 = fn;
      if (typeof fn === "function") {
        const result = closure_0.RN$registerCallableModule(arg0, fn);
      } else {
        const result1 = closure_0.RN$registerCallableModule(arg0, () => closure_0);
      }
    };
  } else {
    _global = _mod53.default;
    return (ReactFabric, fn) => {
      if (typeof fn === "function") {
        const result = closure_0.registerLazyCallableModule(ReactFabric, fn);
      } else {
        const result1 = closure_0.registerCallableModule(ReactFabric, fn);
      }
    };
  }
})();

export default closure_3;
