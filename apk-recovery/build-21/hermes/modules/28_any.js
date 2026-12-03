// Module ID: 28
// Function ID: 760
// Name: any
// Dependencies: []
// Exports: ArrayBuffer, ArrayBufferView, BufferSource, ByteString, DOMString, DataView, Function, USVString, VoidFunction, any, boolean, double, float, object, unrestricted double, unrestricted float, void

// Module 28 (any)
let name;

function _(arr, context) {
  let str = "Value";
  if (context) {
    str = "Value";
    if (context.context) {
      str = context.context;
    }
  }
  return "" + str + " " + arr + ".";
}
function type(arg0) {
  if (arg0 === null) {
    return "Null";
  } else if ("undefined" === typeof arg0) {
    return "Undefined";
  } else if ("boolean" === typeof arg0) {
    return "Boolean";
  } else if ("number" === typeof arg0) {
    return "Number";
  } else if ("string" === typeof arg0) {
    return "String";
  } else if ("symbol" === typeof arg0) {
    return "Symbol";
  } else {
    return "Object";
  }
}
function evenRound(arg0) {
  if (arg0 > 0) {
    const _Math = Math;
    return censorNegativeZero(Math.floor(arg0));
  }
  return censorNegativeZero(Math.round(arg0));
}
function integerPart(arg0) {
  return censorNegativeZero(Math.trunc(arg0));
}
function sign(arg0) {
  let num = 1;
  if (arg0 < 0) {
    num = -1;
  }
  return num;
}
function modulo(arg0, arg1) {
  const result = arg0 % arg1;
  const tmp2 = sign(arg1);
  if (tmp2 !== sign(result)) {
    return result + arg1;
  } else {
    return result;
  }
}
function censorNegativeZero(arg0) {
  let num = 0;
  if (arg0 !== 0) {
    num = arg0;
  }
  return num;
}
function createIntegerConversion(arg0, unsigned) {
  let tmp = !unsigned.unsigned;
  let closure_0 = tmp;
  if (arg0 === 64) {
    const _Math4 = Math;
    let closure_2 = Math.pow(2, 53) - 1;
    let num9 = 0;
    if (tmp) {
      const _Math5 = Math;
      num9 = -Math.pow(2, 53) + 1;
    }
    let c1 = num9;
  } else if (tmp) {
    let _Math2 = Math;
    const diff = arg0 - 1;
    c1 = -Math.pow(2, diff);
    const _Math3 = Math;
    closure_2 = Math.pow(2, diff) - 1;
  } else {
    c1 = 0;
    let _Math = Math;
    closure_2 = Math.pow(2, arg0) - 1;
  }
  let closure_3 = Math.pow(2, arg0);
  let closure_4 = Math.pow(2, arg0 - 1);
  return function(arg0, arg1) {
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const tmp = censorNegativeZero(+arg0);
    const _Number = Number;
    if (obj.enforceRange) {
      if (_Number.isFinite(tmp)) {
        const tmp19 = integerPart(tmp);
        if (tmp19 >= c1) {
          if (tmp19 <= closure_2) {
            return tmp19;
          }
        }
        const _TypeError2 = TypeError;
        const _HermesInternal = HermesInternal;
        const prototype2 = TypeError.prototype;
        const self3 = this;
        const self4 = this;
        const typeError = new TypeError(closure_3("is outside the accepted range of " + c1 + " to " + closure_2 + ", inclusive", obj));
        throw typeError;
      } else {
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError1 = new TypeError(closure_3("is not a finite number", obj));
        throw typeError1;
      }
    } else {
      if (!_Number.isNaN(tmp)) {
        if (obj.clamp) {
          const _Math = Math;
          const _Math2 = Math;
          return evenRound(Math.min(Math.max(tmp, c1), closure_2));
        }
      }
      const _Number2 = Number;
      if (Number.isFinite(tmp)) {
        if (tmp !== 0) {
          const tmp6 = integerPart(tmp);
          if (tmp6 >= c1) {
            if (tmp6 <= closure_2) {
              return tmp6;
            }
          }
          const tmp11 = modulo(tmp6, closure_3);
          const tmp12 = closure_0;
          if (tmp12) {
            if (tmp11 >= closure_4) {
              return tmp11 - closure_3;
            }
          }
          return tmp11;
        }
      }
      return 0;
    }
  };
}
function convertCallbackFunction(fn, arg1) {
  if (typeof fn !== "function") {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a function", arg1));
    throw typeError;
  } else {
    return fn;
  }
}
function isArrayBuffer(arr) {
  try {
    get.call(arr);
    return true;
  } catch (err) {
    return false;
  }
}
Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
const get = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
let items = [Int8Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array, Uint8ClampedArray, Float32Array, Float64Array];
const item = items.forEach((name) => {
  name = name.name;
  let str = "a";
  const obj = /^[AEIOU]/;
  if (obj.test(name)) {
    str = "an";
  }
  name[name] = (arg0, arg1) => {
    if (ArrayBuffer.isView(arg0)) {
      if (arg0.constructor.name === name) {
        return arg0;
      }
    }
    const typeError = new TypeError(closure_1_3("is not " + str + " " + name + " object", arg1));
    throw typeError;
  };
});

export const any = (arg0) => arg0;
const void_export = () => {

};
export { void_export as void };
export const boolean = (arg0) => arg0;
export const byte = createIntegerConversion(8, { unsigned: false });
export const octet = createIntegerConversion(8, { unsigned: true });
export const short = createIntegerConversion(16, { unsigned: false });
const unsigned_short_export = createIntegerConversion(16, { unsigned: true });
export { unsigned_short_export as "unsigned short" };
export const long = createIntegerConversion(32, { unsigned: false });
const unsigned_long_export = createIntegerConversion(32, { unsigned: true });
export { unsigned_long_export as "unsigned long" };
const long_long_export = createIntegerConversion(64, { unsigned: false });
export { long_long_export as "long long" };
const unsigned_long_long_export = createIntegerConversion(64, { unsigned: true });
export { unsigned_long_long_export as "unsigned long long" };
export const double = function(arg0, arg1) {
  if (Number.isFinite(+arg0)) {
    return +arg0;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a finite floating-point value", arg1));
    throw typeError;
  }
};
const unrestricted_double_export = (arg0) => +arg0;
export { unrestricted_double_export as "unrestricted double" };
export const float = function(arg0, arg1) {
  if (Number.isFinite(+arg0)) {
    const _Object = Object;
    if (Object.is(+arg0, -0)) {
      return +arg0;
    } else {
      const _Math = Math;
      const froundResult = Math.fround(+arg0);
      const _Number = Number;
      if (Number.isFinite(froundResult)) {
        return froundResult;
      } else {
        const _TypeError2 = TypeError;
        const prototype2 = TypeError.prototype;
        const self3 = this;
        const self4 = this;
        const typeError = new TypeError(_("is outside the range of a single-precision floating-point value", arg1));
        throw typeError;
      }
    }
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError1 = new TypeError(_("is not a finite floating-point value", arg1));
    throw typeError1;
  }
};
const unrestricted_float_export = (arg0) => {
  if (isNaN(+arg0)) {
    return +arg0;
  } else {
    const _Object = Object;
    if (Object.is(+arg0, -0)) {
      return +arg0;
    } else {
      const _Math = Math;
      return Math.fround(+arg0);
    }
  }
};
export { unrestricted_float_export as "unrestricted float" };
export const DOMString = function(arg0, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  if (obj.treatNullAsEmptyString) {
    if (arg0 === null) {
      return "";
    }
  }
  if (typeof arg0 === "symbol") {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is a symbol, which cannot be converted to a string", obj));
    throw typeError;
  } else {
    const _String = String;
    return String(arg0);
  }
};
export const ByteString = function(arg0, arg1) {
  const DOMStringResult = exports.DOMString(arg0, arg1);
  let num = 0;
  let codePointAtResult = DOMStringResult.codePointAt(0);
  if (codePointAtResult !== undefined) {
    while (codePointAtResult <= 255) {
      let sum = num + 1;
      codePointAtResult = DOMStringResult.codePointAt(sum);
      num = sum;
    }
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a valid ByteString", arg1));
    throw typeError;
  }
  return DOMStringResult;
};
export const USVString = (arg0, arg1) => {
  let tmp;
  const DOMStringResult = exports.DOMString(arg0, arg1);
  const items = [];
  let num = 0;
  if (0 < DOMStringResult.length) {
    while (true) {
      let charCodeAtResult = DOMStringResult.charCodeAt(num);
      if (charCodeAtResult >= 55296) {
        let sum;
        let tmp8;
        if (charCodeAtResult <= 57343) {
          if (56320 <= charCodeAtResult) {
            if (charCodeAtResult <= 57343) {
              let _String4 = String;
              let arr = items.push(String.fromCodePoint(65533));
              sum = num;
              tmp8 = tmp;
            }
          }
          if (num === length - 1) {
            let _String3 = String;
            let arr2 = items.push(String.fromCodePoint(65533));
            sum = num;
            tmp8 = tmp;
          } else {
            let charCodeAtResult1 = DOMStringResult.charCodeAt(num + 1);
            if (56320 <= charCodeAtResult1) {
              if (charCodeAtResult1 <= 57343) {
                let _String2 = String;
                let arr7 = items.push(String.fromCodePoint(65536 + 1024 * (charCodeAtResult & 1023) + (charCodeAtResult1 & 1023)));
                sum = num + 1;
                tmp8 = charCodeAtResult1;
              }
            }
            let _String = String;
            let arr8 = items.push(String.fromCodePoint(65533));
            sum = num;
            tmp8 = charCodeAtResult1;
          }
        }
        num = sum + 1;
        tmp = tmp8;
        if (num >= length) {
          break;
        }
      }
      let _String5 = String;
      let arr9 = items.push(String.fromCodePoint(charCodeAtResult));
      sum = num;
      tmp8 = tmp;
    }
  }
  return items.join("");
};
export const object = function(arg0, arg1) {
  if (type(arg0) !== "Object") {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not an object", arg1));
    throw typeError;
  } else {
    return arg0;
  }
};
export const ArrayBuffer = function(arg0, arg1) {
  if (isArrayBuffer(arg0)) {
    return arg0;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a view on an ArrayBuffer object", arg1));
    throw typeError;
  }
};
export const DataView = function(arr, arg1) {
  try {
    get.call(arr);
    return arr;
  } catch (err) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a view on an DataView object", arg1));
    throw typeError;
  }
};
export const ArrayBufferView = function(arg0, arg1) {
  if (ArrayBuffer.isView(arg0)) {
    return arg0;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError(_("is not a view on an ArrayBuffer object", arg1));
    throw typeError;
  }
};
export const BufferSource = function(arg0, arg1) {
  if (!ArrayBuffer.isView(arg0)) {
    if (!isArrayBuffer(arg0)) {
      const _TypeError = TypeError;
      const self = this;
      const self2 = this;
      const typeError = new TypeError(_("is not an ArrayBuffer object or a view on one", arg1));
      throw typeError;
    }
  }
  return arg0;
};
export const DOMTimeStamp = exports["unsigned long long"];
export const Function = convertCallbackFunction;
export const VoidFunction = convertCallbackFunction;
