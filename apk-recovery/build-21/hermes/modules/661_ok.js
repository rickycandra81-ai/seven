// Module ID: 661
// Function ID: 7970
// Name: ok
// Dependencies: [662, 719, 663, 720, 725, 727, 728]

// Module 661 (ok)
import _mod662 from "module_662" /* 662 */;
import _mod663 from "module_663" /* 663 */;
import getPolyfill from "getPolyfill" /* 720 */;
import getPolyfill2 from "getPolyfill" /* 725 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 727 */;
import _mod728 from "module_728" /* 728 */;
import module_719 from "module_719" /* 719 */;

let closure_10;
let closure_2;
let closure_3;
let closure_4;
let closure_5;
let closure_6;
let closure_9;
function _typeof(arg0) {
  if ("function" === typeof Symbol) {
    let fn;
    let _Symbol = Symbol;
    if ("symbol" === typeof Symbol.iterator) {
      fn = (arg0) => typeof arg0;
    }
    let tmp = arg0;
    return fn(arg0);
  }
  fn = (arg0) => {
    const tmp = arg0;
    if (tmp) {
      const _Symbol = Symbol;
      if ("function" === typeof Symbol) {
        let str2;
        const _Symbol2 = Symbol;
        if (arg0.constructor === Symbol) {
          const _Symbol3 = Symbol;
          str2 = "symbol";
        }
        return str2;
      }
    }
    str2 = typeof arg0;
  };
}
function _toPropertyKey(arg0) {
  const tmp = _toPrimitive(arg0, "string");
  let StringResult = tmp;
  if (_typeof(tmp) !== "symbol") {
    const _String = String;
    StringResult = String(tmp);
  }
  return StringResult;
}
function _toPrimitive(arr, arg1) {
  if (_typeof(arr) === "object") {
    if (arr !== null) {
      const _Symbol = Symbol;
      if (arr[Symbol.toPrimitive] !== undefined) {
        const callResult = arr[Symbol.toPrimitive].call(arr, "string");
        if (_typeof(callResult) !== "object") {
          return callResult;
        } else {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        return String(arr);
      }
    }
  }
  return arr;
}
function _classCallCheck(arg0, arg1) {
  if (!(arg0 instanceof arg1)) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Cannot call a class as a function");
    throw typeError;
  }
}
function lazyLoadComparison() {
  let closure_13;
  let closure_14;
  ({ isDeepEqual: closure_13, isDeepStrictEqual: closure_14 } = _mod728);
  _mod728;
}
function innerFail(message) {
  if (message.message instanceof Error) {
    throw message.message;
  } else {
    const prototype = module_719.prototype;
    const self = this;
    const self2 = this;
    const tmp3 = new module_719(message);
    throw tmp3;
  }
}
function fail(arg0, expected, arg2, arg3, arg4) {
  let str6;
  let tmp = arg4;
  const length = arguments.length;
  let tmp2 = arg0;
  let tmp3 = arg2;
  let str2 = arg3;
  if (length !== 0) {
    tmp3 = arg0;
    str2 = arg3;
    if (length !== 1) {
      if (c15 === false) {
        let emitWarning;
        c15 = true;
        const _process = process;
        if (process.emitWarning) {
          const _process2 = process;
          emitWarning = process.emitWarning;
        } else {
          const _console = console;
          const _console2 = console;
          emitWarning = warn.bind(console);
        }
        emitWarning("assert.fail() with more than one argument is deprecated. Please use assert.strictEqual() instead or only pass a message.", "DeprecationWarning", "DEP0094");
      }
      tmp2 = arg0;
      tmp3 = arg2;
      str2 = arg3;
      if (length === 2) {
        str2 = "!=";
        tmp2 = arg0;
        tmp3 = arg2;
      }
    }
  }
  if (tmp3 instanceof Error) {
    throw tmp3;
  } else {
    const obj = { actual: tmp2, expected, operator: str6, stackStartFn: tmp };
    str6 = "fail";
    if (str2 !== undefined) {
      str6 = str2;
    }
    if (!tmp) {
      tmp = fail;
    }
    if (tmp3 !== undefined) {
      obj.message = tmp3;
    }
    const prototype = module_719.prototype;
    const self = this;
    const self2 = this;
    const tmp9 = new module_719(obj);
    if ("Failed") {
      tmp9.message = "Failed";
      tmp9.generatedMessage = true;
    }
    throw tmp9;
  }
}
function innerOk(stackStartFn, arg1, actual, arg3) {
  if (!actual) {
    let str = "No value argument passed to `assert.ok()`";
    let flag2 = true;
    if (arg1 !== 0) {
      const _Error = Error;
      flag2 = false;
      str = arg3;
      if (arg3 instanceof Error) {
        throw arg3;
      }
    }
    const prototype = module_719.prototype;
    const self = this;
    const self2 = this;
    const obj = { actual, expected: true, message: str, operator: "==", stackStartFn };
    const tmp6 = new module_719(obj);
    tmp6.generatedMessage = flag2;
    throw tmp6;
  }
}
function ok() {
  let num;
  const length = arguments.length;
  const arr = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    arr[num] = arguments[num];
  }
  const items = [ok, arr.length];
  innerOk.apply(undefined, items.concat(arr));
}
function notDeepStrictEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp10 = new closure_6("actual", "expected");
    throw tmp10;
  } else {
    if (closure_13 === undefined) {
      lazyLoadComparison();
    }
    if (closure_14(actual, expected)) {
      const obj = { actual, expected, message, operator: "notDeepStrictEqual", stackStartFn: notDeepStrictEqual };
      innerFail(obj);
    }
  }
}
function compareExceptionKey(actual, expected, arg2, message, arr, name) {
  if (!(arg2 in actual)) {
    if (message) {
      const obj2 = { actual, expected, message, operator: name.name, stackStartFn: name };
      innerFail(obj2);
    } else {
      const prototype = Comparison.prototype;
      const self = this;
      const self2 = this;
      const prototype2 = Comparison.prototype;
      const self3 = this;
      const self4 = this;
      const tmp5 = new Comparison(actual, arr);
      const prototype3 = module_719.prototype;
      const self5 = this;
      const self6 = this;
      const obj = { actual: tmp5, expected: new Comparison(expected, arr, actual), operator: "deepStrictEqual", stackStartFn: name };
      const tmp15 = new module_719(obj);
      tmp15.actual = actual;
      tmp15.expected = expected;
      tmp15.operator = name.name;
      throw tmp15;
    }
  }
}
function expectedException(actual, expected, message, stackStartFn) {
  let closure_2 = message;
  let closure_3 = stackStartFn;
  if (typeof expected !== "function") {
    if (closure_10(expected)) {
      return closure_12(expected, actual);
    } else if (arguments.length === 2) {
      const prototype3 = closure_3.prototype;
      const self5 = this;
      const self6 = this;
      const tmp18 = new closure_3("expected", ["Function", "RegExp"], expected);
      throw tmp18;
    } else {
      if (_typeof(actual) === "object") {
        if (actual !== null) {
          const _Object = Object;
          const keys = Object.keys(expected);
          const _Error2 = Error;
          if (expected instanceof Error) {
            keys.push("name", "message");
          } else if (keys.length === 0) {
            const prototype = keys.prototype;
            const self = this;
            const self2 = this;
            const tmp5 = new keys("error", expected, "may not be an empty object");
            throw tmp5;
          }
          if (closure_13 === undefined) {
            lazyLoadComparison();
          }
          const item = keys.forEach((item) => {
            compareExceptionKey(actual, expected, item, closure_2, keys, closure_3);
          });
          return true;
        }
      }
      const prototype2 = module_719.prototype;
      const self3 = this;
      const self4 = this;
      const obj = { actual, expected, message, operator: "deepStrictEqual", stackStartFn };
      const tmp14 = new module_719(obj);
      tmp14.operator = stackStartFn.name;
      throw tmp14;
    }
  } else {
    if (expected.prototype !== undefined) {
      if (actual instanceof expected) {
        return true;
      }
    }
    const _Error = Error;
    if (Error.isPrototypeOf(expected)) {
      return false;
    } else {
      return expected.call({}, actual) === true;
    }
  }
}
function getActual(fn) {
  if (typeof fn !== "function") {
    const prototype = closure_3.prototype;
    const self = this;
    const self2 = this;
    const tmp7 = new closure_3("fn", "Function", fn);
    throw tmp7;
  } else {
    try {
      fn();
      return closure_16;
    } catch (tmp4) {
      return tmp4;
    }
  }
}
function checkIsPromise(self) {
  let tmp = closure_9(self);
  if (!tmp) {
    tmp = self !== null && _typeof(self) === "object" && typeof self.then === "function" && typeof self.catch === "function";
    const tmp3 = self !== null && _typeof(self) === "object" && typeof self.then === "function" && typeof self.catch === "function";
  }
  return tmp;
}
function waitForActual(arg0) {
  let closure_0 = arg0;
  let resolved = Promise.resolve();
  return resolved.then(function() {
    if (typeof closure_0 === "function") {
      const tmp9 = closure_0();
      closure_0 = tmp9;
      if (!checkIsPromise(tmp9)) {
        const prototype2 = closure_1_5.prototype;
        const self3 = this;
        const self4 = this;
        const tmp13 = new closure_1_5("instance of Promise", "promiseFn", tmp9);
        throw tmp13;
      }
    } else if (!checkIsPromise(closure_0)) {
      const prototype = closure_1_3.prototype;
      const self = this;
      const self2 = this;
      const tmp5 = new closure_1_3("promiseFn", ["Function", "Promise"], closure_0);
      throw tmp5;
    }
    const resolved = Promise.resolve();
    const nextPromise = resolved.then(() => closure_0);
    const nextPromise1 = nextPromise.then(() => closure_2_16);
    return nextPromise1.catch((error) => error);
  });
}
function expectsError(name, message, expected, c5) {
  let combined;
  let tmp3;
  let tmp4;
  if (typeof expected === "string") {
    if (arguments.length === 4) {
      const prototype3 = closure_3.prototype;
      const self5 = this;
      const self6 = this;
      const tmp22 = new closure_3("error", ["Object", "Error", "Function", "RegExp"], expected);
      throw tmp22;
    } else {
      if (_typeof(message) === "object") {
        if (message !== null) {
          tmp4 = expected;
          if (message.message === expected) {
            const concat5 = "The error message \"".concat;
            const prototype2 = closure_2.prototype;
            const self3 = this;
            const self4 = this;
            const tmp18 = new closure_2("error/message", "The error message \"".concat(message.message, "\" is identical to the message."));
            throw tmp18;
          }
        }
      }
      tmp4 = expected;
      if (message === expected) {
        const concat = "The error \"".concat;
        const prototype = closure_2.prototype;
        const self = this;
        const self2 = this;
        const tmp7 = new closure_2("error/message", "The error \"".concat(message, "\" is identical to the message."));
        throw tmp7;
      }
    }
  } else {
    tmp3 = expected;
    tmp4 = c5;
    if (expected != null) {
      tmp3 = expected;
      tmp4 = c5;
      if (_typeof(expected) !== "object") {
        tmp3 = expected;
        tmp4 = c5;
        if (typeof expected !== "function") {
          const prototype4 = closure_3.prototype;
          const self7 = this;
          const self8 = this;
          const tmp27 = new closure_3("error", ["Object", "Error", "Function", "RegExp"], expected);
          throw tmp27;
        }
      }
    }
  }
  if (message === closure_16) {
    let str4 = "";
    if (tmp3) {
      str4 = "";
      if (tmp3.name) {
        const concat2 = " (".concat;
        str4 = `${" (".concat(tmp3.name, ")")}`;
      }
    }
    let str7 = ".";
    if (tmp4) {
      const concat3 = ": ".concat;
      str7 = ": ".concat(tmp4);
    }
    let str9 = "exception";
    const sum = str4 + str7;
    if (name.name === "rejects") {
      str9 = "rejection";
    }
    const concat4 = "Missing expected ".concat;
    const obj = { actual: undefined, expected: tmp3, operator: name.name, message: combined.concat(sum), stackStartFn: name };
    combined = "Missing expected ".concat(str9);
    innerFail(obj);
  }
  if (tmp3) {
    if (!expectedException(message, tmp3, tmp4, name)) {
      throw message;
    }
  }
}
function expectsNoError(name, actual, c5, arg3) {
  let combined1;
  let concat3;
  let message;
  let tmp = arg3;
  if (actual !== closure_16) {
    if (typeof c5 === "string") {
      tmp = c5;
    }
    if (!c5) {
      let str = ".";
      if (tmp) {
        const concat = ": ".concat;
        str = ": ".concat(tmp);
      }
      let str3 = "exception";
      if (name.name === "doesNotReject") {
        str3 = "rejection";
      }
      const concat2 = "Got unwanted ".concat;
      const obj = { actual, expected: c5, operator: name.name, message: combined1 + concat3(message, "\""), stackStartFn: name };
      const combined = "Got unwanted ".concat(str3);
      message = actual;
      combined1 = combined.concat(str, "\n");
      concat3 = "Actual message: \"".concat;
      const tmp4 = innerFail;
      if (actual) {
        message = actual.message;
      }
      tmp4(obj);
    }
    throw actual;
  }
}
function internalMatch(actual, expected, arg2, doesNotMatch, doesNotMatch2) {
  if (closure_10(expected)) {
    const _Error = Error;
    if (arg2 instanceof Error) {
      throw arg2;
    } else {
      let tmp10 = arg2;
      if (!tmp10) {
        let text;
        if (typeof actual !== "string") {
          const concat2 = "".concat;
          const combined = "".concat(_typeof(actual), " (");
          const concat3 = combined.concat;
          text = `The "string" argument must be of type string. Received type ${concat3(inspect(actual), ")")}`;
        } else {
          let str5 = "The input was expected to not match the regular expression ";
          if (doesNotMatch2 === "match") {
            str5 = "The input did not match the regular expression ";
          }
          const concat = "".concat;
          const combined1 = "".concat(inspect(expected), ". Input:\n\n");
          text = str5 + combined1.concat(inspect(actual), "\n");
        }
        tmp10 = text;
      }
      const prototype2 = module_719.prototype;
      const self3 = this;
      const self4 = this;
      const obj = { actual, expected, message: tmp10, operator: doesNotMatch2, stackStartFn: doesNotMatch };
      const tmp20 = new module_719(obj);
      tmp20.generatedMessage = !arg2;
      throw tmp20;
    }
  } else {
    const prototype = closure_3.prototype;
    const self = this;
    const self2 = this;
    const tmp3 = new closure_3("regexp", "RegExp", expected);
    throw tmp3;
  }
}
function strict() {
  let num;
  const length = arguments.length;
  const arr = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    arr[num] = arguments[num];
  }
  const items = [strict, arr.length];
  innerOk.apply(undefined, items.concat(arr));
}
({ ERR_AMBIGUOUS_ARGUMENT: closure_2, ERR_INVALID_ARG_TYPE: closure_3, ERR_INVALID_ARG_VALUE: closure_4, ERR_INVALID_RETURN_VALUE: closure_5, ERR_MISSING_ARGS: closure_6 } = _mod662.codes);
const inspect = _mod663.inspect;
({ isPromise: closure_9, isRegExp: closure_10 } = _mod663.types);
let tmp2 = getPolyfill();
let closure_11 = getPolyfill2();
let closure_12 = callBoundIntrinsic("RegExp.prototype.test");
new Map();
let c15 = false;
let closure_16 = {};
ok.fail = fail;
ok.AssertionError = module_719;
ok.ok = ok;
function equal(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp6 = new closure_6("actual", "expected");
    throw tmp6;
  } else if (actual != expected) {
    const obj = { actual, expected, message, operator: "==", stackStartFn: equal };
    innerFail(obj);
  }
}
ok.equal = equal;
function notEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp6 = new closure_6("actual", "expected");
    throw tmp6;
  } else if (actual == expected) {
    const obj = { actual, expected, message, operator: "!=", stackStartFn: notEqual };
    innerFail(obj);
  }
}
ok.notEqual = notEqual;
function deepEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp10 = new closure_6("actual", "expected");
    throw tmp10;
  } else {
    if (closure_13 === undefined) {
      lazyLoadComparison();
    }
    if (!closure_13(actual, expected)) {
      const obj = { actual, expected, message, operator: "deepEqual", stackStartFn: deepEqual };
      innerFail(obj);
    }
  }
}
ok.deepEqual = deepEqual;
function notDeepEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp10 = new closure_6("actual", "expected");
    throw tmp10;
  } else {
    if (closure_13 === undefined) {
      lazyLoadComparison();
    }
    if (closure_13(actual, expected)) {
      const obj = { actual, expected, message, operator: "notDeepEqual", stackStartFn: notDeepEqual };
      innerFail(obj);
    }
  }
}
ok.notDeepEqual = notDeepEqual;
function deepStrictEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp10 = new closure_6("actual", "expected");
    throw tmp10;
  } else {
    if (closure_13 === undefined) {
      lazyLoadComparison();
    }
    if (!closure_14(actual, expected)) {
      const obj = { actual, expected, message, operator: "deepStrictEqual", stackStartFn: deepStrictEqual };
      innerFail(obj);
    }
  }
}
ok.deepStrictEqual = deepStrictEqual;
ok.notDeepStrictEqual = notDeepStrictEqual;
function strictEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp7 = new closure_6("actual", "expected");
    throw tmp7;
  } else if (!closure_11(actual, expected)) {
    const obj = { actual, expected, message, operator: "strictEqual", stackStartFn: strictEqual };
    innerFail(obj);
  }
}
ok.strictEqual = strictEqual;
function notStrictEqual(actual, expected, message) {
  if (arguments.length < 2) {
    const prototype = closure_6.prototype;
    const self = this;
    const self2 = this;
    const tmp7 = new closure_6("actual", "expected");
    throw tmp7;
  } else if (closure_11(actual, expected)) {
    const obj = { actual, expected, message, operator: "notStrictEqual", stackStartFn: notStrictEqual };
    innerFail(obj);
  }
}
ok.notStrictEqual = notStrictEqual;
class Comparison {
  constructor(actual, arr, actual2) {
    actual2 = actual;
    const self = this;
    _classCallCheck(this, Comparison);
    const item = arr.forEach((item) => {
      if (item in actual) {
        if (actual2 !== undefined) {
          if (typeof actual2[item] === "string") {
            if (closure_1_10(actual[item])) {
              if (closure_1_12(actual[item], actual2[item])) {
                self[item] = actual2[item];
              }
            }
          }
        }
        self[item] = actual[item];
      }
    });
  }
}
Object.defineProperty(Comparison, "prototype", { writable: false });
function throws(fn) {
  let num2;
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
  const items = [throws, ];
  const apply = expectsError.apply;
  items[1] = getActual(fn);
  apply(undefined, items.concat(_Array1));
}
ok.throws = throws;
function rejects(arg0) {
  let num2;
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
  const promise = waitForActual(arg0);
  return promise.then((result) => {
    const items = [rejects, result];
    return expectsError.apply(undefined, items.concat(_Array1));
  });
}
ok.rejects = rejects;
function doesNotThrow(fn) {
  let num2;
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
  const items = [doesNotThrow, ];
  const apply = expectsNoError.apply;
  items[1] = getActual(fn);
  apply(undefined, items.concat(_Array1));
}
ok.doesNotThrow = doesNotThrow;
function doesNotReject(arg0) {
  let num2;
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
  const promise = waitForActual(arg0);
  return promise.then((result) => {
    const items = [doesNotReject, result];
    return expectsNoError.apply(undefined, items.concat(_Array1));
  });
}
ok.doesNotReject = doesNotReject;
function ifError(message) {
  if (message !== null) {
    if (message !== undefined) {
      if (_typeof(message) === "object") {
        let text;
        if (typeof message.message === "string") {
          if (message.message.length === 0) {
            if (message.constructor) {
              text = `ifError got unwanted exception: ${message.constructor.name}`;
            }
          }
          text = `ifError got unwanted exception: ${message.message}`;
        }
        const prototype = module_719.prototype;
        const self = this;
        const self2 = this;
        const obj = { actual: message, expected: null, operator: "ifError", message: text, stackStartFn: ifError };
        const tmp7 = new module_719(obj);
        if (typeof message.stack === "string") {
          const parts = str6.split("\n");
          parts.shift();
          const str10 = tmp7.stack;
          const parts1 = str10.split("\n");
          let num2 = 0;
          let substr = parts1;
          if (0 < parts.length) {
            const index = parts1.indexOf(parts[num2]);
            while (index === -1) {
              num2 = num2 + 1;
              substr = parts1;
            }
            substr = parts1.slice(0, index);
          }
          const concat = "".concat;
          const combined = "".concat(substr.join("\n"), "\n");
          tmp7.stack = combined.concat(parts.join("\n"));
        }
        throw tmp7;
      }
      text = `ifError got unwanted exception: ${inspect(message)}`;
    }
  }
}
ok.ifError = ifError;
function match(idPattern, expected, arg2) {
  internalMatch(idPattern, expected, arg2, match, "match");
}
ok.match = match;
function doesNotMatch(actual, expected, arg2) {
  internalMatch(actual, expected, arg2, doesNotMatch, "doesNotMatch");
}
ok.doesNotMatch = doesNotMatch;
let obj = { equal: ok.strictEqual, deepEqual: ok.deepStrictEqual, notEqual: ok.notStrictEqual, notDeepEqual: ok.notDeepStrictEqual };
ok.strict = tmp2(strict, ok, obj);
ok.strict.strict = ok.strict;

export default ok;
