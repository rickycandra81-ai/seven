// Module ID: 662
// Function ID: 8015
// Dependencies: [661, 663]

// Module 662
import ok from "ok" /* 661 */;
import _mod663 from "module_663" /* 663 */;

let closure_3, closure_4;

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
function _defineProperties(exports, arg1) {
  let num;
  for (let num = 0; num < undefined.length; num = num + 1) {
    let tmp = undefined[num];
    let flag = tmp.enumerable;
    if (!flag) {
      flag = false;
    }
    tmp.enumerable = flag;
    tmp.configurable = true;
    if ("value" in tmp) {
      tmp.writable = true;
    }
    let _Object = Object;
    let definePropertyResult = Object.defineProperty(exports, _toPropertyKey(tmp.key), tmp);
  }
}
function _createClass(exports, arg1, arg2) {
  Object.defineProperty(exports, "prototype", { writable: false });
  return exports;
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
function _inherits(value, fn) {
  if (typeof fn !== "function") {
    if (fn !== null) {
      const _TypeError = TypeError;
      const prototype2 = TypeError.prototype;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Super expression must either be null or a function");
      throw typeError;
    }
  }
  let prototype = fn;
  const _Object = Object;
  if (fn) {
    prototype = fn.prototype;
  }
  const obj = { value, writable: true, configurable: true };
  value.prototype = create(prototype, { constructor: obj });
  Object.defineProperty(value, "prototype", { writable: false });
  if (fn) {
    _setPrototypeOf(value, fn);
  }
}
function _setPrototypeOf(arg0, arg1) {
  if (Object.setPrototypeOf) {
    const _Object = Object;
    _setPrototypeOf = setPrototypeOf.bind();
  } else {
    _setPrototypeOf = function _setPrototypeOf(arg0, arg1) {
      arg0.__proto__ = arg1;
      return arg0;
    };
  }
  return _setPrototypeOf(arg0, arg1);
}
function _createSuper(arg0) {
  let closure_0 = arg0;
  let closure_1 = _isNativeReflectConstruct();
  return function _createSuperInternal() {
    let constructResult;
    const self = this;
    const obj = _getPrototypeOf(closure_0);
    const tmp = closure_1;
    if (tmp) {
      const _Reflect = Reflect;
      constructResult = Reflect.construct(obj, arguments, _getPrototypeOf(self).constructor);
    } else {
      constructResult = obj(...arguments);
    }
    return _possibleConstructorReturn(self, constructResult);
  };
}
function _possibleConstructorReturn(arg0, fn) {
  const tmp = fn;
  if (tmp) {
    return fn;
  }
  if (fn !== undefined) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Derived constructors may only return object or undefined");
    throw typeError;
  } else {
    _assertThisInitialized(arg0);
    return arg0;
  }
}
function _assertThisInitialized(arg0) {
  if (arg0 === undefined) {
    const _ReferenceError = ReferenceError;
    const self = this;
    const self2 = this;
    const referenceError = new ReferenceError("this hasn't been initialised - super() hasn't been called");
    throw referenceError;
  } else {
    return arg0;
  }
}
function _isNativeReflectConstruct() {
  if (typeof Reflect !== "undefined") {
    const _Reflect3 = Reflect;
    if (Reflect.construct) {
      const _Reflect = Reflect;
      if (Reflect.construct.sham) {
        return false;
      } else {
        const _Proxy = Proxy;
        if (typeof Proxy === "function") {
          return true;
        } else {
          try {
            const _Boolean = Boolean;
            const _Reflect2 = Reflect;
            const _Boolean2 = Boolean;
            valueOf.call(Reflect.construct(Boolean, [], () => {

            }));
            return true;
          } catch (err) {
            return false;
          }
        }
      }
    }
  }
  return false;
}
function _getPrototypeOf(arg0) {
  if (Object.setPrototypeOf) {
    let _Object = Object;
    _getPrototypeOf = getPrototypeOf.bind();
  } else {
    _getPrototypeOf = function _getPrototypeOf(arg0) {
      let __proto__ = arg0.__proto__;
      if (!__proto__) {
        const _Object = Object;
        __proto__ = Object.getPrototypeOf(arg0);
      }
      return __proto__;
    };
  }
  return _getPrototypeOf(arg0);
}
function createErrorType(ERR_AMBIGUOUS_ARGUMENT, arg1, TypeError) {
  let _Error = TypeError;
  let code = ERR_AMBIGUOUS_ARGUMENT;
  let closure_1 = arg1;
  function getMessage(arg0, arg1, arg2) {
    if (typeof closure_1 === "string") {
      return closure_1;
    } else {
      return closure_1(arg0, arg1, arg2);
    }
  }
  if (!TypeError) {
    const tmp = globalThis;
    _Error = Error;
  }
  getMessage[ERR_AMBIGUOUS_ARGUMENT] = ((_Error) => {
    class NodeError {
      constructor(arg0, arg1, arg2) {
        tmp = closure_2_10(this, NodeError);
        callResult = closure_0.call(this, closure_1_2(_Error, arg1, arg2));
        callResult.code = closure_0;
        return callResult;
      }
    }
    _inherits(NodeError, _Error);
    code = _createSuper(NodeError);
    _createClass(NodeError);
    return NodeError;
  })(_Error);
}
function oneOf(replaced, type) {
  if (Array.isArray(replaced)) {
    const mapped = replaced.map((item) => String(item));
    if (replaced.length > 2) {
      const concat4 = "one of ".concat;
      const combined = "one of ".concat("type", " ");
      const concat5 = combined.concat;
      const substr = mapped.slice(0, length - 1);
      return concat5(substr.join(", "), ", or ") + mapped[replaced.length - 1];
    } else if (replaced.length === 2) {
      const concat3 = "one of ".concat;
      const combined1 = "one of ".concat("type", " ");
      const combined2 = combined1.concat(mapped[0], " or ");
      return combined2.concat(mapped[1]);
    } else {
      const concat2 = "of ".concat;
      const combined3 = "of ".concat("type", " ");
      return combined3.concat(mapped[0]);
    }
  } else {
    const concat = "of ".concat;
    const combined4 = "of ".concat("type", " ");
    const _String = String;
    return combined4.concat(String(replaced));
  }
}
function startsWith(ANDROID_EMBEDDED_URL_BASE_RESOURCE, arg1, arg2) {
  return ANDROID_EMBEDDED_URL_BASE_RESOURCE.substr(0, "not ".length) === "not ";
}
function endsWith(str, arg1, arg2) {
  return str.substring(str.length - " argument".length, str.length) === " argument";
}
function includes(arr, arg1, arg2) {
  let num;
  if (typeof undefined !== "number") {
    num = 0;
  }
  if (num + ".".length > arr.length) {
    return false;
  } else {
    return arr.indexOf(".", num) !== -1;
  }
}
const codes = {};
const errorType = createErrorType("ERR_AMBIGUOUS_ARGUMENT", "The \"%s\" argument is ambiguous. %s", TypeError);
const errorType1 = createErrorType("ERR_INVALID_ARG_TYPE", (c5, ANDROID_EMBEDDED_URL_BASE_RESOURCE, arg2) => {
  let combined2;
  if (closure_3 === undefined) {
    closure_3 = ok;
  }
  closure_3(typeof c5 === "string", "'name' must be a string");
  let replaced = ANDROID_EMBEDDED_URL_BASE_RESOURCE;
  let str = "must be";
  if (typeof ANDROID_EMBEDDED_URL_BASE_RESOURCE === "string") {
    replaced = ANDROID_EMBEDDED_URL_BASE_RESOURCE;
    str = "must be";
    if (startsWith(ANDROID_EMBEDDED_URL_BASE_RESOURCE, "not ")) {
      replaced = ANDROID_EMBEDDED_URL_BASE_RESOURCE.replace(/^not /, "");
      str = "must not be";
    }
  }
  if (endsWith(c5, " argument")) {
    const concat2 = "The ".concat;
    const combined = "The ".concat(c5, " ");
    const combined1 = combined.concat(str, " ");
    combined2 = combined1.concat(oneOf(replaced, "type"));
  } else {
    let str5 = "argument";
    if (includes(c5, ".")) {
      str5 = "property";
    }
    const concat = "The \"".concat;
    const combined3 = "The \"".concat(c5, "\" ");
    const combined4 = combined3.concat(str5, " ");
    const combined5 = combined4.concat(str, " ");
    combined2 = combined5.concat(oneOf(replaced, "type"));
  }
  return combined2 + ". Received type ".concat(_typeof(arg2));
}, TypeError);
const errorType2 = createErrorType("ERR_INVALID_ARG_VALUE", function(c5, arg1) {
  let str = "is invalid";
  if (arguments.length > 2) {
    str = "is invalid";
    if (arguments[2] !== undefined) {
      str = arguments[2];
    }
  }
  if (closure_4 === undefined) {
    closure_4 = _mod663;
  }
  const inspectResult = closure_4.inspect(arg1);
  let combined = inspectResult;
  if (inspectResult.length > 128) {
    const concat = "".concat;
    combined = "".concat(inspectResult.slice(0, 128), "...");
  }
  const combined1 = "The argument '".concat(c5, "' ");
  const combined2 = combined1.concat(str, ". Received ");
  return combined2.concat(combined);
}, TypeError, undefined);
const errorType3 = createErrorType("ERR_INVALID_RETURN_VALUE", (c5, c52, arg2) => {
  const tmp = arg2;
  if (tmp) {
    if (arg2.constructor) {
      let combined;
      if (arg2.constructor.name) {
        const concat = "instance of ".concat;
        combined = "instance of ".concat(arg2.constructor.name);
      }
      const concat2 = "Expected ".concat;
      const combined1 = "Expected ".concat(c5, " to be returned from the \"");
      const concat3 = " function but got ".concat;
      const combined2 = combined1.concat(c5, "\"");
      return combined2 + " function but got ".concat(combined, ".");
    }
  }
  combined = "type ".concat(_typeof(arg2));
}, TypeError);
const errorType4 = createErrorType("ERR_MISSING_ARGS", function() {
  let num;
  let text;
  const length = arguments.length;
  const arr = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    arr[num] = arguments[num];
  }
  if (closure_3 === undefined) {
    closure_3 = ok;
  }
  closure_3(arr.length > 0, "At least one arg needs to be specified");
  const mapped = arr.map((item) => "\"".concat(item, "\""));
  if (1 === arr.length) {
    const concat3 = "".concat;
    text = `The ${"".concat(arr2[0], " argument")}`;
  } else if (2 === arr.length) {
    const concat2 = "".concat;
    const combined = "".concat(mapped[0], " and ");
    text = `The ${obj2.concat(arr2[1], " arguments")}`;
  } else {
    const substr = mapped.slice(0, length2 - 1);
    const concat = ", and ".concat;
    const text1 = `The ${obj.join(", ")}`;
    text = `The ${obj.join(", ")}${", and ".concat(arr2[length2 - 1], " arguments")}`;
  }
  return "".concat(text, " must be specified");
}, TypeError);
module.exports.codes = codes;
