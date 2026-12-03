// Module ID: 147
// Function ID: 1902
// Dependencies: [9, 8, 14, 19, 21, 148, 151, 57]

// Module 147
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;
import invariant from "invariant" /* 57 */;
import _mod148 from "module_148" /* 148 */;
import ExceptionsManager from "ExceptionsManager" /* 151 */;

let _global, array, defaultResult, defaultResult1;

function preprocessException(arg0) {
  const tmp = closure_8;
  if (tmp) {
    const tmp2 = c9;
    if (!tmp2) {
      c9 = true;
      try {
        c9 = false;
        return closure_8(arg0);
      } catch (tmp5) {
        c9 = false;
        throw tmp5;
      }
    }
  }
  return arg0;
}
function reportException(stack, isFatal, arg2) {
  let componentStack;
  let name;
  let tmp9;
  stack = undefined;
  const _default = _mod148.default;
  if (stack != null) {
    stack = stack.stack;
  }
  const sum = c11 + 1;
  c11 = sum;
  let str = stack.message;
  const _defaultResult = _default(stack);
  if (!str) {
    str = "";
  }
  let sum1 = str;
  if (stack.componentStack != null) {
    const _HermesInternal = HermesInternal;
    sum1 = str + "\n\nThis error is located at:" + stack.componentStack;
  }
  let str3 = "";
  if (stack.name != null) {
    str3 = "";
    if (stack.name !== "") {
      const _HermesInternal2 = HermesInternal;
      str3 = "" + stack.name + ": ";
    }
  }
  let sum2 = sum1;
  if (!sum1.startsWith(str3)) {
    sum2 = str3 + sum1;
  }
  const obj = {};
  const merged = Object.assign(stack[RN$ErrorExtraDataKey]);
  obj["jsEngine"] = stack.jsEngine;
  obj["rawStack"] = stack.stack;
  if (stack.cause != null) {
    if (typeof stack.cause === "object") {
      obj.stackSymbols = stack.cause.stackSymbols;
      obj.stackReturnAddresses = stack.cause.stackReturnAddresses;
      obj.stackElements = stack.cause.stackElements;
    }
  }
  const obj2 = { message: sum2, originalMessage: tmp9, name, componentStack, stack: _defaultResult, id: sum, isFatal, extraData: obj };
  tmp9 = null;
  const tmp8 = preprocessException;
  if (sum2 !== str) {
    tmp9 = str;
  }
  name = null;
  if (stack.name != null) {
    name = null;
    if (stack.name !== "") {
      name = stack.name;
    }
  }
  componentStack = null;
  if (typeof stack.componentStack === "string") {
    componentStack = stack.componentStack;
  }
  const tmp8Result = tmp8(obj2);
  if (arg2) {
    const _console = console;
    console.error(stack);
  }
  if (isFatal) {
    const _default2 = ExceptionsManager.default;
    if (_default2) {
      if (isFatal) {
        const RN$hasHandledFatalException = global.RN$hasHandledFatalException;
        let result;
        if (RN$hasHandledFatalException != null) {
          result = RN$hasHandledFatalException();
        }
        if (!result) {
          const RN$notifyOfFatalException = global.RN$notifyOfFatalException;
          if (RN$notifyOfFatalException != null) {
            const result1 = RN$notifyOfFatalException();
          }
        }
      }
      _default2.reportException(tmp8Result);
    }
  }
}
function reactConsoleErrorHandler() {
  let closure_0;
  let num;
  const length = arguments.length;
  const arr = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    arr[num] = arguments[num];
  }
  const items = [...arr];
  console._errorOriginal.apply(items);
  if (console.reportErrorsAsExceptions) {
    const tmp2 = c12;
    if (!tmp2) {
      let result;
      if (_global.RN$inExceptionHandler != null) {
        result = RN$inExceptionHandler();
      }
      if (!result) {
        let error = arr[0];
        let stack;
        if (error != null) {
          stack = error.stack;
        }
        if (!stack) {
          _global = invariant.default;
          const mapped = arr.map((item) => {
            let tmp = item;
            if (typeof item !== "string") {
              tmp = closure_0(item);
            }
            return tmp;
          });
          const prototype = closure_7.prototype;
          const self = this;
          const self2 = this;
          const tmp9 = new closure_7(mapped.join(" "));
          tmp9.name = "console.error";
          error = tmp9;
        }
        if (!_global.RN$handleException) {
          const message = error.message;
          if (!message.startsWith("Warning: ")) {
            reportException(error, false, false);
          }
        }
      }
    }
  }
}
const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp4 = ((arg0) => {
  class SyntheticError {
    constructor() {
      defaultResult = closure_1_4.default(this, SyntheticError);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_5.default(this, SyntheticError, items);
      defaultResult1.name = "";
      return defaultResult1;
    }
  }
  _inherits.default(SyntheticError, arg0);
  return _createClass.default(SyntheticError);
})(_mod21(Error));
let closure_7 = tmp4;
let c9 = false;
const RN$ErrorExtraDataKey = "RN$ErrorExtraDataKey";
let c11 = 0;
let c12 = false;
let closure_13 = {
  decoratedExtraDataKey: "RN$ErrorExtraDataKey",
  handleException(extendedError, unavailabilityError) {
    if (!global.RN$handleException) {
      let tmp6;
      const _Error = Error;
      if (extendedError instanceof Error) {
        tmp6 = extendedError;
      } else {
        const prototype = closure_7.prototype;
        const self = this;
        const self2 = this;
        tmp6 = new closure_7(extendedError);
      }
      try {
        reportException(tmp6, unavailabilityError, true);
        c12 = false;
      } catch (tmp9) {
        c12 = false;
        throw tmp9;
      }
    }
  },
  installConsoleErrorReporter() {
    if (!console._errorOriginal) {
      const _console = console;
      const _console2 = console;
      const _console3 = console;
      console._errorOriginal = error.bind(console);
      const _console4 = console;
      console.error = reactConsoleErrorHandler;
      const _console5 = console;
      if (console.reportErrorsAsExceptions === undefined) {
        const _console6 = console;
        console.reportErrorsAsExceptions = true;
      }
    }
  },
  SyntheticError: tmp4,
  unstable_setExceptionDecorator(arg0) {
    let closure_8 = arg0;
  }
};
const SyntheticError_export = closure_7;

export default closure_13;
export { SyntheticError_export as SyntheticError };
