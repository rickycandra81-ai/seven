// Module ID: 663
// Function ID: 8049
// Dependencies: [664, 717, 718]
// Exports: _extend, callbackify, debuglog, deprecate, format, isNullOrUndefined, isPrimitive, isSymbol, log, promisify

// Module 663
import _mod664 from "module_664" /* 664 */;
import isBuffer from "isBuffer" /* 717 */;
import _mod718 from "module_718" /* 718 */;

let _exports;

function inspect(arg0, showHidden) {
  const obj = { seen: [], stylize: stylizeNoColor };
  if (arguments.length >= 3) {
    obj.depth = arguments[2];
  }
  if (arguments.length >= 4) {
    obj.colors = arguments[3];
  }
  if (isBoolean(showHidden)) {
    obj.showHidden = showHidden;
  } else if (showHidden) {
    exports._extend(obj, showHidden);
  }
  if (isUndefined(obj.showHidden)) {
    obj.showHidden = false;
  }
  if (isUndefined(obj.depth)) {
    obj.depth = 2;
  }
  if (isUndefined(obj.colors)) {
    obj.colors = false;
  }
  if (isUndefined(obj.customInspect)) {
    obj.customInspect = true;
  }
  if (obj.colors) {
    obj.stylize = stylizeWithColor;
  }
  return formatValue(obj, arg0, obj.depth);
}
function stylizeWithColor(arg0, arg1) {
  if (inspect.styles[arg1]) {
    return "\u001B[" + inspect.colors[inspect.styles[arg1]][0] + "m" + arg0 + "\u001B[" + inspect.colors[inspect.styles[arg1]][1] + "m";
  } else {
    return arg0;
  }
}
function stylizeNoColor(arg0, arg1) {
  return arg0;
}
function arrayToHash(arr) {
  const obj = {};
  const item = arr.forEach((item, index) => {
    obj[item] = true;
  });
  return obj;
}
function formatValue(customInspect, inspect, arg2) {
  _exports = customInspect;
  closure_1 = inspect;
  let closure_2 = arg2;
  if (customInspect.customInspect) {
    if (inspect) {
      if (isFunction(inspect.inspect)) {
        if (inspect.inspect !== _exports.inspect) {
          const inspectResult = inspect.inspect(arg2, customInspect);
          let tmp5 = inspectResult;
          if (!isString(inspectResult)) {
            tmp5 = formatValue(customInspect, inspectResult, arg2);
          }
          return tmp5;
        }
      }
    }
  }
  const tmp7 = formatPrimitive(customInspect, inspect);
  if (tmp7) {
    return tmp7;
  } else {
    const _Object = Object;
    const keys = Object.keys(inspect);
    const tmp11 = arrayToHash(keys);
    closure_3 = tmp11;
    let ownPropertyNames = keys;
    if (customInspect.showHidden) {
      const _Object2 = Object;
      ownPropertyNames = Object.getOwnPropertyNames(inspect);
    }
    if (isError(inspect)) {
      return formatError(inspect);
    }
    if (ownPropertyNames.length === 0) {
      if (isFunction(inspect)) {
        let str15 = "";
        if (inspect.name) {
          str15 = `: ${inspect.name}`;
        }
        return customInspect.stylize("[Function" + str15 + "]", "special");
      } else if (isRegExp(inspect)) {
        const _RegExp3 = RegExp;
        const toString4 = RegExp.prototype.toString;
        return customInspect.stylize(toString4.call(inspect), "regexp");
      } else if (isDate(inspect)) {
        const _Date2 = Date;
        const toString3 = Date.prototype.toString;
        return customInspect.stylize(toString3.call(inspect), "date");
      } else if (isError(inspect)) {
        return formatError(inspect);
      }
    }
    let flag = false;
    let c4 = false;
    let items = ["{", "}"];
    if (isArray(inspect)) {
      c4 = true;
      items = ["[", "]"];
      flag = true;
    }
    let str2 = "";
    let str3 = "";
    if (isFunction(inspect)) {
      if (inspect.name) {
        str2 = `: ${inspect.name}`;
      }
      str3 = `${" [Function" + str2}]`;
    }
    if (isRegExp(inspect)) {
      const _RegExp = RegExp;
      str3 = ` ${toString.call(inspect)}`;
    }
    if (isDate(inspect)) {
      const _Date = Date;
      str3 = ` ${toUTCString.call(inspect)}`;
    }
    if (isError(inspect)) {
      str3 = ` ${formatError(inspect)}`;
    }
    if (ownPropertyNames.length === 0) {
      return items[0] + str3 + items[1];
    }
    if (arg2 < 0) {
      const stylize = customInspect.stylize;
      if (isRegExp(inspect)) {
        const _RegExp2 = RegExp;
        const toString2 = RegExp.prototype.toString;
        return stylize(toString2.call(inspect), "regexp");
      } else {
        return stylize("[Object]", "special");
      }
    } else {
      let mapped;
      const seen = customInspect.seen;
      seen.push(inspect);
      if (flag) {
        mapped = formatArray(customInspect, inspect, arg2, tmp11, ownPropertyNames);
      } else {
        mapped = ownPropertyNames.map((item) => formatProperty(closure_0, closure_1, closure_2, closure_3, item, c4));
      }
      const seen1 = customInspect.seen;
      seen1.pop();
      return reduceToSingleString(mapped, str3, items);
    }
  }
}
function formatPrimitive(stylize, arg1) {
  if (isUndefined(arg1)) {
    return stylize.stylize("undefined", "undefined");
  } else if (isString(arg1)) {
    const _JSON = JSON;
    const str4 = JSON.stringify(arg1);
    const str6 = str4.replace(/^"|"$/g, "");
    const str8 = str6.replace(/'/g, "\\'");
    return stylize.stylize("'" + str8.replace(/\\"/g, "\"") + "'", "string");
  } else if (isNumber(arg1)) {
    return stylize.stylize("" + arg1, "number");
  } else if (isBoolean(arg1)) {
    return stylize.stylize("" + arg1, "boolean");
  } else if (isNull(arg1)) {
    return stylize.stylize("null", "null");
  }
}
function formatError(arr) {
  return "[" + toString.call(arr) + "]";
}
function formatArray(arg0, arg1, arg2, arg3, arr) {
  let num;
  let closure_0 = arg0;
  closure_1 = arg1;
  let closure_2 = arg2;
  closure_3 = arg3;
  const items = [];
  const length = arg1.length;
  for (let num = 0; num < length; num = num + 1) {
    let _String = String;
    let push = items.push;
    if (hasOwnProperty(arg1, String(num))) {
      let _String2 = String;
      let flag = true;
      arr = push(formatProperty(arg0, arg1, arg2, arg3, String(num), true));
    } else {
      let arr3 = push("");
    }
  }
  const item = arr.forEach((item) => {
    if (!item.match(/^\d+$/)) {
      items.push(formatProperty(closure_0, closure_1, closure_2, closure_3, item, true));
    }
  });
  return items;
}
function formatProperty(stylize, arg1, arg2, arg3, str, arg5) {
  let stylizeResult;
  let iter = Object.getOwnPropertyDescriptor(arg1, str);
  if (!iter) {
    iter = { value: arg1[str] };
    const obj = { value: arg1[str] };
  }
  if (iter.get) {
    stylize = stylize.stylize;
    if (iter.set) {
      stylizeResult = stylize("[Getter/Setter]", "special");
    } else {
      stylizeResult = stylize("[Getter]", "special");
    }
  } else if (iter.set) {
    stylizeResult = stylize.stylize("[Setter]", "special");
  }
  let text;
  if (!hasOwnProperty(arg3, str)) {
    text = `${"[" + str}]`;
  }
  if (!stylizeResult) {
    const seen = stylize.seen;
    if (seen.indexOf(iter.value) < 0) {
      let tmp4Result;
      const value = iter.value;
      if (isNull(arg2)) {
        tmp4Result = tmp4(stylize, value, null);
      } else {
        tmp4Result = tmp4(stylize, value, arg2 - 1);
      }
      stylizeResult = tmp4Result;
      if (tmp4Result.indexOf("\n") > -1) {
        const parts = tmp4Result.split("\n");
        if (arg5) {
          const mapped = map((arg0) => "  " + arg0);
          const joined = mapped.join("\n");
          stylizeResult = joined.slice(2);
        } else {
          const mapped1 = map((arg0) => "   " + arg0);
          stylizeResult = `
  ${obj2.join("\n")}`;
        }
      }
    } else {
      stylizeResult = stylize.stylize("[Circular]", "special");
    }
  }
  if (isUndefined(text)) {
    if (arg5) {
      if (str.match(/^\d+$/)) {
        return stylizeResult;
      }
    }
    const _JSON = JSON;
    const str12 = JSON.stringify("" + str);
    if (str12.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)) {
      text = stylize.stylize(str12.slice(1, -1), "name");
    } else {
      const str14 = str12.replace(/'/g, "\\'");
      const str16 = str14.replace(/\\"/g, "\"");
      text = stylize.stylize(str16.replace(/(^"|"$)/g, "'"), "string");
    }
  }
  return text + ": " + stylizeResult;
}
function reduceToSingleString(join, arg1, arg2) {
  let c0 = 0;
  if (join.reduce((acc, arr) => {
    closure_0 = closure_0 + 1;
    if (arr.indexOf("\n") >= 0) {
      closure_0 = closure_0 + 1;
    }
    return acc + arr.replace(/\u001b\[\d\d?m/g, "").length + 1;
  }, 0) > 60) {
    let str3 = "";
    const first = arg2[0];
    if (arg1 !== "") {
      str3 = `${arg1}
   `;
    }
    const sum = first + str3;
    return sum + " " + join.join(",\n  ") + " " + arg2[1];
  } else {
    const sum1 = arg2[0] + arg1;
    return sum1 + " " + join.join(", ") + " " + arg2[1];
  }
}
function isArray(arg0) {
  return Array.isArray(arg0);
}
function isBoolean(flag) {
  return typeof flag === "boolean";
}
function isNull(arg0) {
  return arg0 === null;
}
function isNumber(num) {
  return typeof num === "number";
}
function isString(str) {
  return typeof str === "string";
}
function isUndefined(arg0) {
  return arg0 === undefined;
}
function isRegExp(arg0) {
  const tmp = isObject(arg0) && objectToString(arg0) === "[object RegExp]";
  return tmp;
}
function isObject(obj) {
  return typeof obj === "object" && obj !== null;
}
function isDate(arg0) {
  const tmp = isObject(arg0) && objectToString(arg0) === "[object Date]";
  return tmp;
}
function isError(arg0) {
  let tmp = isObject(arg0);
  if (tmp) {
    let tmp3 = objectToString(arg0) === "[object Error]";
    if (!tmp3) {
      const _Error = Error;
      tmp3 = arg0 instanceof Error;
    }
    tmp = tmp3;
  }
  return tmp;
}
function isFunction(fn) {
  return typeof fn === "function";
}
function objectToString(arr) {
  return toString.call(arr);
}
function pad(hours) {
  let text;
  if (hours < 10) {
    text = `0${hours.toString(10)}`;
  } else {
    text = hours.toString(10);
  }
  return text;
}
function timestamp() {
  const date = new Date();
  const items = [pad(date.getHours()), pad(date.getMinutes()), pad(date.getSeconds())];
  const joined = items.join(":");
  const items1 = [date.getDate(), closure_5[date.getMonth(date)], joined];
  return items1.join(" ");
}
function hasOwnProperty(arr, baseState) {
  hasOwnProperty = Object.prototype.hasOwnProperty;
  return hasOwnProperty.call(arr, baseState);
}
function callbackifyOnRejected(reason, fn) {
  let tmp = reason;
  if (!tmp) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Promise was rejected with a falsy value");
    error.reason = reason;
    tmp = error;
  }
  return fn(tmp);
}
let closure_1 = Object.getOwnPropertyDescriptors || (function getOwnPropertyDescriptors(arg0) {
  let length;
  const keys = Object.keys(arg0);
  const obj = {};
  let num = 0;
  if (0 < keys.length) {
    do {
      let _Object = Object;
      obj[keys[num]] = Object.getOwnPropertyDescriptor(arg0, keys[num]);
      num = num + 1;
      length = keys.length;
    } while (num < length);
  }
  return obj;
});
const re2 = /%[sdj%]/g;
let closure_3 = {};
let regExp = /^$/;
if (process.env.NODE_DEBUG) {
  let _process = process;
  const str = process.env.NODE_DEBUG;
  let str2 = "\\$&";
  let str3 = str.replace(/[|\\{}()[\]^$+?.]/g, "\\$&");
  let str4 = ".*";
  let str6 = "$|^";
  const str5 = str3.replace(/\*/g, ".*");
  let _RegExp = RegExp;
  let str8 = "^";
  let self = this;
  let self2 = this;
  const str7 = str5.replace(/,/g, "$|^");
  regExp = new RegExp("^" + str7.toUpperCase() + "$", "i");
  let tmp2 = regExp;
}
inspect.colors = { bold: [1, 22], italic: [3, 23], underline: [4, 24], inverse: [7, 27], white: [37, 39], grey: [90, 39], black: [30, 39], blue: [34, 39], cyan: [36, 39], green: [32, 39], magenta: [35, 39], red: [31, 39], yellow: [33, 39] };
inspect.styles = { special: "cyan", number: "yellow", boolean: "yellow", undefined: "grey", null: "bold", string: "green", date: "magenta", regexp: "red" };
exports.types.isRegExp = isRegExp;
exports.types.isDate = isDate;
exports.types.isNativeError = isError;
let closure_5 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
let SymbolResult;
if (typeof Symbol !== "undefined") {
  const _Symbol = Symbol;
  SymbolResult = Symbol("util.promisify.custom");
}
exports.promisify.custom = SymbolResult;

export const format = function(arg0) {
  let length;
  let sum1;
  if (isString(arg0)) {
    sum1 = 1;
    closure_1 = arguments;
    const length2 = arguments.length;
    const tmp8 = globalThis;
    let _String = String;
    const str2 = String(arg0);
    let replaced = str2.replace(length2, (arg0) => {
      if (arg0 === "%%") {
        return "%";
      } else if (closure_0 >= length2) {
        return arg0;
      } else if ("%s" === arg0) {
        const _String = String;
        closure_0 = tmp12 + 1;
        return String(closure_1[+closure_0]);
      } else if ("%d" === arg0) {
        const _Number = Number;
        closure_0 = tmp8 + 1;
        return Number(closure_1[+closure_0]);
      } else if ("%j" === arg0) {
        try {
          const _JSON = JSON;
          closure_0 = tmp4 + 1;
          return JSON.stringify(closure_1[+closure_0]);
        } catch (err) {
          return "[Circular]";
        }
      } else {
        return arg0;
      }
    });
    let tmp12 = arguments[sum1];
    let tmp14 = replaced;
    if (sum1 < length2) {
      while (true) {
        if (!isNull(tmp12)) {
          let text;
          if (isObject(tmp12)) {
            text = `${tmp10} ${inspect(tmp12)}`;
          }
          let sum = sum1 + 1;
          sum1 = sum;
          tmp12 = arguments[sum];
          replaced = text;
          tmp14 = text;
          if (sum1 >= length2) {
            break;
          }
        }
        text = `${tmp10} ${tmp12}`;
      }
    }
    return tmp14;
  } else {
    const items = [];
    sum1 = 0;
    if (0 < arguments.length) {
      do {
        let arr = items.push(inspect(arguments[sum1]));
        let tmp4 = sum1;
        sum1 = sum1 + 1;
        length = arguments.length;
      } while (sum1 < length);
    }
    return items.join(" ");
  }
};
export const deprecate = (arg0, arg1) => {
  let closure_0 = arg0;
  closure_1 = arg1;
  if (typeof process !== "undefined") {
    let _process = process;
    if (process.noDeprecation === true) {
      return arg0;
    }
  }
  if (typeof process === "undefined") {
    return function() {
      const deprecateResult = closure_0.deprecate(closure_0, closure_1);
      return deprecateResult(...arguments);
    };
  } else {
    let c2 = false;
    return function deprecated() {
      const tmp = c2;
      if (!tmp) {
        const _process = process;
        if (process.throwDeprecation) {
          const _Error = Error;
          const self = this;
          const self2 = this;
          const error = new Error(closure_1);
          throw error;
        } else {
          const _process2 = process;
          const _console = console;
          if (process.traceDeprecation) {
            _console.trace(closure_1);
          } else {
            _console.error(closure_1);
          }
          c2 = true;
        }
      }
      return closure_0(...arguments);
    };
  }
};
export const debuglog = (formatted) => {
  formatted = formatted.toUpperCase();
  if (!closure_3[formatted]) {
    if (regExp.test(formatted)) {
      const _process = process;
      closure_3[formatted] = function() {
        const format = formatted.format;
        console.error("%s %d: %s", formatted, pid, format(...arguments));
      };
    } else {
      closure_3[formatted] = () => {

      };
    }
  }
  return closure_3[formatted];
};
export { inspect };
export const types = _mod664;
export { isArray };
export { isBoolean };
export { isNull };
export function isNullOrUndefined(arg0) {
  return arg0 == null;
}
export { isNumber };
export { isString };
export function isSymbol(arg0) {
  return typeof arg0 === "symbol";
}
export { isUndefined };
export { isRegExp };
export { isObject };
export { isDate };
export { isError };
export { isFunction };
export function isPrimitive(flag) {
  return flag === null || typeof flag === "boolean" || typeof flag === "number" || typeof flag === "string" || typeof flag === "symbol" || typeof flag === "undefined";
}
export { isBuffer };
export const log = function() {
  const format = exports.format;
  const tmp = timestamp();
  log("%s - %s", tmp, format(...arguments));
};
export const inherits = _mod718;
export const _extend = (arg0, arg1) => {
  let tmp6;
  const tmp = arg1;
  if (tmp) {
    if (isObject(arg1)) {
      const _Object = Object;
      const keys = Object.keys(arg1);
      let diff = tmp4 - 1;
      if (+keys.length) {
        do {
          arg0[keys[diff]] = arg1[keys[diff]];
          tmp6 = +diff;
          diff = tmp6 - 1;
        } while (tmp6);
      }
      return arg0;
    }
  }
  return arg0;
};
export function promisify(fn) {
  const value = function fn() {
    let length;
    const items = [];
    let num = 0;
    const promise = new Promise((arg0, arg1) => {
      let closure_0 = arg0;
      closure_1 = arg1;
    });
    if (0 < arguments.length) {
      do {
        let arr = items.push(arguments[num]);
        num = num + 1;
        length = arguments.length;
      } while (num < length);
    }
    items.push((arg0, arg1) => {
      const tmp = arg0;
      if (tmp) {
        closure_1(arg0);
      } else {
        closure_0(arg1);
      }
    });
    try {
      const self = this;
      value.apply(this, items);
      return promise;
    } catch (tmp8) {
      closure_1(tmp8);
    }
  };
  if (typeof fn !== "function") {
    const _TypeError2 = TypeError;
    const prototype2 = TypeError.prototype;
    const self3 = this;
    const self4 = this;
    const typeError = new TypeError("The \"original\" argument must be of type Function");
    throw typeError;
  } else {
    const tmp19 = closure_6;
    if (tmp19) {
      let tmp = closure_6;
      if (fn[closure_6]) {
        const tmp8 = closure_6;
        if (typeof fn[closure_6] !== "function") {
          const _TypeError = TypeError;
          let self = this;
          const self2 = this;
          const typeError1 = new TypeError("The \"util.promisify.custom\" argument must be of type Function");
          throw typeError1;
        } else {
          const _Object5 = Object;
          const obj2 = { value: fn[closure_6], enumerable: false, writable: false, configurable: true };
          Object.defineProperty(fn[closure_6], closure_6, obj2);
          return fn[closure_6];
        }
      }
    }
    let tmp2 = globalThis;
    const _Object = Object;
    const _Object2 = Object;
    Object.setPrototypeOf(value, Object.getPrototypeOf(fn));
    const tmp4 = closure_6;
    if (tmp4) {
      const _Object3 = Object;
      const obj = { value, enumerable: false, writable: false, configurable: true };
      Object.defineProperty(value, closure_6, obj);
    }
    const _Object4 = Object;
    return Object.defineProperties(value, closure_1(fn));
  }
}
export function callbackify(fn) {
  let closure_0 = fn;
  function callbackified() {
    let length;
    const self = this;
    const items = [];
    let num = 0;
    if (0 < arguments.length) {
      do {
        let arr = items.push(arguments[num]);
        num = num + 1;
        length = arguments.length;
      } while (num < length);
    }
    const arr3 = items.pop();
    if (typeof arr3 !== "function") {
      const _TypeError = TypeError;
      const self2 = this;
      const self3 = this;
      const typeError = new TypeError("The last argument must be of type Function");
      throw typeError;
    } else {
      function cb() {
        return arr3(...arguments);
      }
      const applyResult = arr3.apply(self, items);
      applyResult.then((result) => {
        process.nextTick(cb.bind(null, null, result));
      }, (c113) => {
        process.nextTick(callbackifyOnRejected.bind(null, c113, cb));
      });
    }
  }
  if (typeof fn !== "function") {
    let _TypeError = TypeError;
    let self = this;
    let self2 = this;
    let typeError = new TypeError("The \"original\" argument must be of type Function");
    throw typeError;
  } else {
    const _Object = Object;
    const _Object2 = Object;
    Object.setPrototypeOf(callbackified, Object.getPrototypeOf(fn));
    const _Object3 = Object;
    Object.defineProperties(callbackified, closure_1(fn));
    return callbackified;
  }
}
