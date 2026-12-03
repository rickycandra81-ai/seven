// Module ID: 270
// Function ID: 3754
// Name: invariant
// Dependencies: [51]

// Module 270 (invariant)
import invariant from "invariant" /* 51 */;

let closure_2 = { log: "log", info: "info", warn: "warn", error: "error", fatal: "error" };
let c3 = null;
const obj2 = {
  logIfNoNativeHook(arg0) {
    let num2;
    const length = arguments.length;
    const _Array = Array;
    let num = 0;
    if (length > 1) {
      num = length - 1;
    }
    const self = this;
    const _Array1 = new _Array(num);
    for (let num2 = 1; num2 < length; num2 = num2 + 1) {
      _Array1[num2 - 1] = arguments[num2];
    }
    if (typeof global.nativeLoggingHook === "undefined") {
      const logToConsole = obj2.logToConsole;
      const items = [arg0];
      HermesBuiltin.arraySpread(items, _Array1, 1);
      HermesBuiltin.apply(logToConsole, items, obj2);
    } else {
      const tmp3 = c3;
      if (tmp3) {
        if (arg0 === "warn") {
          const items1 = [];
          HermesBuiltin.arraySpread(items1, _Array1, 0);
          HermesBuiltin.apply(c3, items1, undefined);
        }
      }
    }
  },
  logToConsole(arg0) {
    let num2;
    const str = Object.keys(closure_2);
    invariant(closure_2[arg0], `${`Level "${arg0}`}" not one of ${str.toString()}`);
    const length = arguments.length;
    const _Array = Array;
    let num = 0;
    if (length > 1) {
      num = length - 1;
    }
    const _Array1 = new _Array(num);
    for (let num2 = 1; num2 < length; num2 = num2 + 1) {
      _Array1[num2 - 1] = arguments[num2];
    }
    const items = [..._Array1];
    console[closure_2[arg0]].apply(items);
  },
  setWarningHandler(arg0) {
    let closure_3 = arg0;
  }
};

export default obj2;
