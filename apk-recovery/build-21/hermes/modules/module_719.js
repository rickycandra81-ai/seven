// Module ID: 719
// Function ID: 8274
// Dependencies: [663, 662]

// Module 719
import _mod662 from "module_662" /* 662 */;
import _mod663 from "module_663" /* 663 */;

let notStrictEqualObject;

function ownKeys(arg0, arg1) {
  let closure_0 = arg0;
  const keys = Object.keys(arg0);
  if (Object.getOwnPropertySymbols) {
    const _Object = Object;
    const ownPropertySymbols = Object.getOwnPropertySymbols(arg0);
    let found = ownPropertySymbols;
    if (arg1) {
      found = ownPropertySymbols.filter((item) => Object.getOwnPropertyDescriptor(closure_0, item).enumerable);
    }
    const push = keys.push;
    push.apply(keys, found);
  }
  return keys;
}
function _objectSpread(prototype) {
  let num;
  let closure_0 = prototype;
  for (let num = 1; num < arguments.length; num = num + 1) {
    let tmp2 = null != arguments[num] ? arguments[num] : {};
    let closure_1 = tmp2;
    if (num % 2) {
      let _Object5 = Object;
      let arr2 = ownKeys(Object(tmp2), true);
      let item = arr2.forEach((item) => {
        _defineProperty(closure_0, item, closure_1[item]);
      });
    } else {
      let _Object = Object;
      if (Object.getOwnPropertyDescriptors) {
        let _Object3 = Object;
        let _Object4 = Object;
        let definePropertiesResult = Object.defineProperties(prototype, Object.getOwnPropertyDescriptors(tmp2));
      } else {
        let _Object2 = Object;
        let arr = ownKeys(Object(tmp2));
        let item1 = arr.forEach((item) => {
          Object.defineProperty(closure_0, item, Object.getOwnPropertyDescriptor(closure_1, item));
        });
      }
    }
  }
  return prototype;
}
function _defineProperty(exports, arg1, value) {
  const tmp = _toPropertyKey(arg1);
  if (tmp in exports) {
    const _Object = Object;
    const obj = { value, enumerable: true, configurable: true, writable: true };
    Object.defineProperty(exports, tmp, obj);
  } else {
    exports[tmp] = value;
  }
  return exports;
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
function _defineProperties(exports, ownPropertyDescriptor) {
  let num;
  for (let num = 0; num < ownPropertyDescriptor.length; num = num + 1) {
    let tmp = ownPropertyDescriptor[num];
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
  const tmp = arg1;
  if (tmp) {
    _defineProperties(exports.prototype, arg1);
  }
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
    return closure_1_18(self, constructResult);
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
function _wrapNativeSuper(Error) {
  let map;
  if (typeof Map === "function") {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map();
  }
  _wrapNativeSuper = function _wrapNativeSuper(Error) {
    let closure_0 = Error;
    class Wrapper {
      constructor() {
        return closure_2_21(closure_0, arguments, closure_2_25(this).constructor);
      }
    }
    if (Error !== null) {
      class Wrapper {
        constructor() {
          return closure_2_21(closure_0, arguments, closure_2_25(this).constructor);
        }
      }
    }
    return Error;
  };
  return _wrapNativeSuper(Error);
}
function _construct(arg0, arg1, arg2) {
  if (_isNativeReflectConstruct()) {
    const _Reflect = Reflect;
    _construct = construct.bind();
  } else {
    _construct = function _construct(arg0, arg1, arg2) {
      const items = [null];
      const push = items.push;
      push.apply(items, arg1);
      const applyResult1 = bind.apply(arg0, items);
      const applyResult11 = new applyResult1();
      if (arg2) {
        _setPrototypeOf(applyResult11, arg2.prototype);
      }
      return applyResult11;
    };
  }
  return _construct(...arguments);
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
function _isNativeFunction(arr) {
  const callResult = toString.call(arr);
  return callResult.indexOf("[native code]") !== -1;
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
function endsWith(str, arg1, arg2) {
  return str.substring(str.length - ",".length, str.length) === ",";
}
function repeat(arg0, arg1) {
  const rounded = Math.floor(arg1);
  if (" ".length != 0) {
    if (rounded != 0) {
      const _Math = Math;
      const _Math2 = Math;
      const result = " ".length * rounded;
      const _Math3 = Math;
      const logResult = Math.log(rounded);
      let floorResult = floor(logResult / Math.log(2));
      let str = " ";
      let str2 = " ";
      while (floorResult) {
        str = ` ${` `}`;
        floorResult = floorResult - 1;
        str2 = str;
      }
      return str2 + str2.substring(0, result - str2.length);
    }
  }
  return "";
}
function copyError(message) {
  const keys = Object.keys(message);
  const obj2 = Object.create(Object.getPrototypeOf(message));
  const item = keys.forEach((item) => {
    obj2[item] = message[item];
  });
  const obj = { value: message.message };
  Object.defineProperty(obj2, "message", obj);
  return obj2;
}
function inspectValue(arg0) {
  const obj = { compact: false, customInspect: false, depth: 1000, maxArrayLength: Infinity, showHidden: false, breakLength: Infinity, showProxy: false, sorted: true, getters: true };
  return inspect(arg0, obj);
}
function createErrDiff(arg0, arg1, arg2) {
  let length;
  let str26;
  let sum12;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp5;
  let tmp6;
  const str = inspectValue(arg0);
  const parts = str.split("\n");
  const str2 = inspectValue(arg1);
  const parts1 = str2.split("\n");
  let str3 = arg2;
  if (arg2 === "strictEqual") {
    str3 = arg2;
    if (_typeof(arg0) === "object") {
      str3 = arg2;
      if (_typeof(arg1) === "object") {
        str3 = arg2;
        if (arg0 !== null) {
          str3 = arg2;
          if (arg1 !== null) {
            str3 = "strictEqualObject";
          }
        }
      }
    }
  }
  let num = 0;
  let str5 = "";
  if (parts.length === 1) {
    num = 0;
    str5 = "";
    if (parts1.length === 1) {
      num = 0;
      str5 = "";
      if (parts[0] !== parts1[0]) {
        const sum = parts[0].length + parts1[0].length;
        if (sum <= c7) {
          if (_typeof(arg0) !== "object") {
            if (_typeof(arg1) !== "object") {
              if (arg0 === 0) {
                num = 0;
                str5 = "";
              }
              const concat27 = "".concat;
              const concat28 = "".concat;
              const combined = "".concat(closure_6[str3], "\n\n");
              const combined1 = "".concat(parts[0], " !== ");
              return combined + combined1.concat(parts1[0], "\n");
            } else {
              num = 0;
              str5 = "";
            }
          } else {
            num = 0;
            str5 = "";
          }
        } else {
          num = 0;
          str5 = "";
          if (str3 !== "strictEqualObject") {
            const _process3 = process;
            let num2 = 80;
            if (process.stderr) {
              const _process = process;
              num2 = 80;
              if (process.stderr.isTTY) {
                const _process2 = process;
                num2 = process.stderr.columns;
              }
            }
            num = 0;
            str5 = "";
            if (sum < num2) {
              let num3 = 0;
              let num4 = 0;
              if (parts[0][0] === parts1[0][0]) {
                do {
                  let sum1 = num3 + 1;
                  num3 = sum1;
                  num4 = sum1;
                  tmp5 = parts[0][sum1];
                  tmp6 = parts1[0][sum1];
                } while (tmp5 === tmp6);
              }
              str5 = "";
              num = num4;
              if (num4 > 2) {
                const concat = "\n  ".concat;
                str5 = "\n  ".concat(repeat(" ", num4), "^");
                num = 0;
              }
            }
          }
        }
      }
    }
  }
  let tmp13 = num;
  let str10 = "";
  let str11 = "";
  let str12 = "";
  let str13 = "";
  let tmp14 = num;
  if (parts[parts.length - 1] === parts1[parts1.length - 1]) {
    while (true) {
      let tmp15 = +tmp13;
      let sum2 = tmp15 + 1;
      let tmp20 = tmp12;
      let combined3 = str11;
      if (tmp15 < 2) {
        let concat2 = "\n  ".concat;
        let combined2 = "\n  ".concat(tmp12);
        combined3 = combined2.concat(``);
        tmp20 = str10;
      }
      let arr = parts.pop();
      let arr3 = parts1.pop();
      str12 = tmp20;
      str13 = combined3;
      tmp14 = sum2;
      if (parts.length === 0) {
        break;
      } else {
        str12 = tmp20;
        str13 = combined3;
        tmp14 = sum2;
        if (parts1.length === 0) {
          break;
        } else {
          str10 = tmp20;
          str11 = combined3;
          tmp13 = sum2;
          str12 = tmp20;
          str13 = combined3;
          tmp14 = sum2;
          if (parts[parts.length - 1] !== parts1[parts1.length - 1]) {
            break;
          }
        }
      }
    }
  }
  const bound = Math.max(parts.length, parts1.length);
  if (bound === 0) {
    const parts2 = str.split("\n");
    if (parts2.length > 30) {
      const concat25 = "".concat;
      const combined4 = "".concat(c2, "...");
      parts2[26] = combined4.concat(c5);
      if (parts2.length > 27) {
        do {
          let arr8 = parts2.pop();
          length = parts2.length;
        } while (length > 27);
      }
    }
    const concat26 = "".concat;
    const combined5 = "".concat(closure_6.notIdentical, "\n\n");
    return combined5.concat(parts2.join("\n"), "\n");
  } else {
    let combined8 = str13;
    let flag = false;
    if (tmp14 > 3) {
      const concat3 = "\n".concat;
      const combined6 = "\n".concat(c2, "...");
      const combined7 = combined6.concat(c5);
      combined8 = combined7.concat(str13);
      flag = true;
    }
    let combined10 = combined8;
    let str15 = str12;
    if (str12 !== "") {
      const concat4 = "\n  ".concat;
      const combined9 = "\n  ".concat(str12);
      combined10 = combined9.concat(combined8);
      str15 = "";
    }
    const concat5 = "\n".concat;
    const tmp30 = closure_6[str3];
    const combined11 = "\n".concat(c3, "+ actual");
    const combined12 = combined11.concat(c5, " ");
    const combined13 = combined12.concat(c4, "- expected");
    const sum3 = tmp30 + combined13.concat(c5);
    const concat6 = " ".concat;
    const combined14 = " ".concat(c2, "...");
    const combined15 = combined14.concat(c5, " Lines skipped");
    let tmp39 = str15;
    let str24 = "";
    let num9 = 0;
    let tmp40 = flag;
    let num10 = 0;
    let num11 = 0;
    let tmp44 = str15;
    let str25 = "";
    let tmp45 = flag;
    if (0 < bound) {
      while (true) {
        let sum7;
        let tmp65;
        let tmp64;
        let tmp67;
        let tmp68;
        let tmp69;
        let diff = num10 - num9;
        if (parts.length < num10 + 1) {
          let sum5 = str24;
          let tmp91 = tmp40;
          let sum6 = num11;
          if (diff > 1) {
            sum5 = str24;
            tmp91 = tmp40;
            sum6 = num11;
            if (num10 > 2) {
              let text;
              let flag5;
              let sum4;
              if (diff > 4) {
                let concat18 = "\n".concat;
                let combined16 = "\n".concat(c2, "...");
                text = `${obj17.concat(c5)}`;
                flag5 = true;
                sum4 = num11;
              } else {
                text = str24;
                flag5 = tmp40;
                sum4 = num11;
                if (diff > 3) {
                  let concat17 = "\n  ".concat;
                  text = `${"\n  ".concat(arr2[num10 - 2])}`;
                  sum4 = num11 + 1;
                  flag5 = tmp40;
                }
              }
              let concat19 = "\n  ".concat;
              sum5 = text + "\n  ".concat(parts1[num10 - 1]);
              sum6 = sum4 + 1;
              tmp91 = flag5;
            }
          }
          let concat20 = "\n".concat;
          let combined17 = "\n".concat(c4, "-");
          let combined18 = combined17.concat(c5, " ");
          str26 = tmp39 + combined18.concat(parts1[num10]);
          sum7 = sum6 + 1;
          sum12 = sum5;
          tmp65 = tmp91;
          tmp64 = num10;
          tmp67 = tmp41;
          tmp68 = tmp42;
          tmp69 = tmp43;
        } else if (parts1.length < num10 + 1) {
          let sum10 = str24;
          let tmp82 = tmp40;
          let sum11 = num11;
          if (diff > 1) {
            sum10 = str24;
            tmp82 = tmp40;
            sum11 = num11;
            if (num10 > 2) {
              let sum8;
              let flag4;
              let sum9;
              if (diff > 4) {
                let concat14 = "\n".concat;
                let combined19 = "\n".concat(c2, "...");
                sum8 = str24 + combined19.concat(c5);
                flag4 = true;
                sum9 = num11;
              } else {
                sum8 = str24;
                flag4 = tmp40;
                sum9 = num11;
                if (diff > 3) {
                  let concat13 = "\n  ".concat;
                  sum8 = str24 + "\n  ".concat(parts[num10 - 2]);
                  sum9 = num11 + 1;
                  flag4 = tmp40;
                }
              }
              let concat15 = "\n  ".concat;
              sum10 = sum8 + "\n  ".concat(parts[num10 - 1]);
              sum11 = sum9 + 1;
              tmp82 = flag4;
            }
          }
          let concat16 = "\n".concat;
          let combined20 = "\n".concat(c3, "+");
          let combined21 = combined20.concat(c5, " ");
          sum12 = sum10 + combined21.concat(parts[num10]);
          sum7 = sum11 + 1;
          tmp65 = tmp82;
          str26 = tmp39;
          tmp64 = num10;
          tmp67 = tmp41;
          tmp68 = tmp42;
          tmp69 = tmp43;
        } else {
          let arr4 = parts1[num10];
          let arr5 = parts[num10];
          let tmp59 = arr5 !== arr4;
          if (tmp59) {
            let tmp57 = endsWith(arr5, ",");
            let tmp58 = !tmp57;
            if (tmp57) {
              tmp58 = arr5.slice(0, -1) !== arr4;
            }
            tmp59 = tmp58;
          }
          let text1 = arr5;
          let flag2 = tmp59;
          if (flag2) {
            text1 = arr5;
            flag2 = tmp59;
            if (endsWith(arr4, ",")) {
              text1 = arr5;
              flag2 = tmp59;
              if (arr4.slice(0, -1) === arr5) {
                text1 = `${arr5},`;
                flag2 = false;
              }
            }
          }
          if (flag2) {
            let sum15 = str24;
            let tmp71 = tmp40;
            let sum16 = num11;
            if (diff > 1) {
              sum15 = str24;
              tmp71 = tmp40;
              sum16 = num11;
              if (num10 > 2) {
                let sum13;
                let flag3;
                let sum14;
                if (diff > 4) {
                  let concat9 = "\n".concat;
                  let combined22 = "\n".concat(c2, "...");
                  sum13 = str24 + combined22.concat(c5);
                  flag3 = true;
                  sum14 = num11;
                } else {
                  sum13 = str24;
                  flag3 = tmp40;
                  sum14 = num11;
                  if (diff > 3) {
                    let concat8 = "\n  ".concat;
                    sum13 = str24 + "\n  ".concat(parts[num10 - 2]);
                    sum14 = num11 + 1;
                    flag3 = tmp40;
                  }
                }
                let concat10 = "\n  ".concat;
                sum15 = sum13 + "\n  ".concat(parts[num10 - 1]);
                sum16 = sum14 + 1;
                tmp71 = flag3;
              }
            }
            let concat11 = "\n".concat;
            let combined23 = "\n".concat(c3, "+");
            let combined24 = combined23.concat(c5, " ");
            sum12 = sum15 + combined24.concat(text1);
            let concat12 = "\n".concat;
            let combined25 = "\n".concat(c4, "-");
            let combined26 = combined25.concat(c5, " ");
            str26 = tmp39 + combined26.concat(arr4);
            sum7 = sum16 + 2;
            tmp65 = tmp71;
            tmp64 = num10;
            tmp67 = arr4;
            tmp68 = text1;
            tmp69 = flag2;
          } else {
            let sum17 = str24 + tmp39;
            if (diff === 1) {
              let concat7 = "\n  ".concat;
              sum12 = sum17 + "\n  ".concat(text1);
              sum7 = num11 + 1;
              str26 = "";
              tmp64 = num9;
              tmp65 = tmp40;
              tmp67 = arr4;
              tmp68 = text1;
              tmp69 = flag2;
            } else {
              str26 = "";
              sum12 = sum17;
              tmp64 = num9;
              tmp65 = tmp40;
              sum7 = num11;
              tmp67 = arr4;
              tmp68 = text1;
              tmp69 = flag2;
            }
          }
        }
        if (sum7 > 20) {
          if (num10 < bound - 2) {
            break;
          }
        }
        num10 = num10 + 1;
        tmp39 = str26;
        str24 = sum12;
        num9 = tmp64;
        tmp40 = tmp65;
        num11 = sum7;
        tmp41 = tmp67;
        tmp42 = tmp68;
        tmp43 = tmp69;
        tmp44 = str26;
        str25 = sum12;
        tmp45 = tmp65;
      }
      const concat23 = "".concat;
      const combined27 = "".concat(sum3);
      const combined28 = combined27.concat(combined15, "\n");
      const combined29 = combined28.concat(sum12, "\n");
      const combined30 = combined29.concat(c2, "...");
      const combined31 = combined30.concat(c5);
      const concat24 = "".concat;
      const combined32 = combined31.concat(str26, "\n");
      const combined33 = "".concat(c2, "...");
      return combined32 + combined33.concat(c5);
    }
    const concat21 = "".concat;
    const combined34 = "".concat(sum3);
    let str27 = "";
    const concat22 = combined34.concat;
    if (tmp45) {
      str27 = combined15;
    }
    const concat22Result = concat22(str27, "\n");
    const combined35 = concat22Result.concat(str25);
    const combined36 = combined35.concat(tmp44);
    const combined37 = combined36.concat(combined10);
    return combined37.concat(str5);
  }
}
let inspect = _mod663.inspect;
const ERR_INVALID_ARG_TYPE = _mod662.codes.ERR_INVALID_ARG_TYPE;
let c2 = "";
let c3 = "";
let c4 = "";
let c5 = "";
let closure_6 = { deepStrictEqual: "Expected values to be strictly deep-equal:", strictEqual: "Expected values to be strictly equal:", strictEqualObject: "Expected \"actual\" to be reference-equal to \"expected\":", deepEqual: "Expected values to be loosely deep-equal:", equal: "Expected values to be loosely equal:", notDeepStrictEqual: "Expected \"actual\" not to be strictly deep-equal to:", notStrictEqual: "Expected \"actual\" to be strictly unequal to:", notStrictEqualObject: "Expected \"actual\" not to be reference-equal to \"expected\":", notDeepEqual: "Expected \"actual\" not to be loosely deep-equal to:", notEqual: "Expected \"actual\" to be loosely unequal to:", notIdentical: "Values identical but not reference-equal:" };
let c7 = 10;

export default ((arg0, custom) => {
  let closure_0;
  class AssertionError {
    constructor(options) {
      let actual;
      let expected;
      let length;
      let message;
      let operator;
      const self = this;
      _classCallCheck(this, AssertionError);
      if (_typeof(options) === "object") {
        if (options !== null) {
          let callResult;
          let tmp13;
          let tmp14;
          ({ message, operator, actual, expected } = options);
          const _Error6 = Error;
          const _Error7 = Error;
          Error.stackTraceLimit = 0;
          const stackStartFn = options.stackStartFn;
          if (message != null) {
            const _String = String;
            callResult = closure_0.call(self, String(message));
            tmp13 = actual;
            tmp14 = expected;
          } else {
            const _process5 = process;
            if (process.stderr) {
              const _process = process;
              if (process.stderr.isTTY) {
                const _process2 = process;
                if (process.stderr) {
                  const _process3 = process;
                  if (process.stderr.getColorDepth) {
                    const _process4 = process;
                    if (stderr.getColorDepth() !== 1) {
                      c2 = "\u001B[34m";
                      c3 = "\u001B[32m";
                      c5 = "\u001B[39m";
                      c4 = "\u001B[31m";
                    }
                  }
                }
                c2 = "";
                c3 = "";
                c5 = "";
                c4 = "";
              }
            }
            let tmp3 = actual;
            let tmp4 = expected;
            if (_typeof(actual) === "object") {
              tmp3 = actual;
              tmp4 = expected;
              if (actual !== null) {
                tmp3 = actual;
                tmp4 = expected;
                if (_typeof(expected) === "object") {
                  tmp3 = actual;
                  tmp4 = expected;
                  if (expected !== null) {
                    tmp3 = actual;
                    tmp4 = expected;
                    if ("stack" in actual) {
                      const _Error = Error;
                      tmp3 = actual;
                      tmp4 = expected;
                      if (actual instanceof Error) {
                        tmp3 = actual;
                        tmp4 = expected;
                        if ("stack" in expected) {
                          const _Error2 = Error;
                          tmp3 = actual;
                          tmp4 = expected;
                          if (expected instanceof Error) {
                            tmp3 = copyError(actual);
                            tmp4 = copyError(expected);
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            if (operator !== "deepStrictEqual") {
              if (operator !== "strictEqual") {
                if (operator !== "notDeepStrictEqual") {
                  if (operator !== "notStrictEqual") {
                    let combined5;
                    let str13;
                    const arr3 = inspectValue(tmp3);
                    if (operator !== "notDeepEqual") {
                      if (operator !== "notEqual") {
                        const concat11 = "".concat;
                        const combined = "".concat(inspectValue(tmp4));
                        let combined1 = arr3;
                        if (arr3.length > 512) {
                          const concat = "".concat;
                          combined1 = "".concat(arr3.slice(0, 509), "...");
                        }
                        let combined2 = combined;
                        if (combined.length > 512) {
                          const concat2 = "".concat;
                          combined2 = "".concat(combined.slice(0, 509), "...");
                        }
                        if (operator !== "deepEqual") {
                          if (operator !== "equal") {
                            const concat3 = " ".concat;
                            const combined3 = " ".concat(operator, " ");
                            str13 = combined3.concat(combined2);
                            combined5 = combined1;
                          }
                        }
                        const concat4 = "".concat;
                        const combined4 = "".concat(tmp40, "\n\n");
                        combined5 = combined4.concat(combined1, "\n\nshould equal\n\n");
                        str13 = combined2;
                      }
                      const concat7 = "".concat;
                      const call = closure_0.call;
                      const combined6 = "".concat(combined5);
                      callResult = call(self, combined6.concat(str13));
                      tmp13 = tmp3;
                      tmp14 = tmp4;
                    }
                    const concat5 = "".concat;
                    const combined7 = "".concat(notStrictEqualObject[operator], "\n\n");
                    const combined8 = combined7.concat(arr3);
                    combined5 = combined8;
                    str13 = "";
                    if (combined8.length > 1024) {
                      const concat6 = "".concat;
                      combined5 = "".concat(combined8.slice(0, 1021), "...");
                      str13 = "";
                    }
                  }
                }
                const str20 = inspectValue(tmp3);
                const parts = str20.split("\n");
                notStrictEqualObject = tmp16;
                if (operator === "notStrictEqual") {
                  notStrictEqualObject = tmp16;
                  if (_typeof(tmp3) === "object") {
                    notStrictEqualObject = tmp16;
                    if (tmp3 !== null) {
                      notStrictEqualObject = notStrictEqualObject.notStrictEqualObject;
                    }
                  }
                }
                if (parts.length > 30) {
                  const concat8 = "".concat;
                  const combined9 = "".concat(c2, "...");
                  parts[26] = combined9.concat(c5);
                  if (parts.length > 27) {
                    do {
                      let arr = parts.pop();
                      length = parts.length;
                    } while (length > 27);
                  }
                }
                if (parts.length === 1) {
                  const concat10 = "".concat;
                  const call3 = closure_0.call;
                  const combined10 = "".concat(notStrictEqualObject, " ");
                  callResult = call3(self, combined10.concat(parts[0]));
                  tmp13 = tmp3;
                  tmp14 = tmp4;
                } else {
                  const concat9 = "".concat;
                  const call2 = closure_0.call;
                  const combined11 = "".concat(notStrictEqualObject, "\n\n");
                  callResult = call2(self, combined11.concat(parts.join("\n"), "\n"));
                  tmp13 = tmp3;
                  tmp14 = tmp4;
                }
              }
            }
            callResult = closure_0.call(self, createErrDiff(tmp3, tmp4, operator));
            tmp13 = tmp3;
            tmp14 = tmp4;
          }
          const _Error3 = Error;
          Error.stackTraceLimit = stackTraceLimit;
          callResult.generatedMessage = !message;
          const _Object = Object;
          _assertThisInitialized(callResult);
          defineProperty(callResult, "name", { value: "AssertionError [ERR_ASSERTION]", enumerable: false, writable: true, configurable: true });
          callResult.code = "ERR_ASSERTION";
          callResult.actual = tmp13;
          callResult.expected = tmp14;
          callResult.operator = operator;
          const _Error4 = Error;
          if (Error.captureStackTrace) {
            const _Error5 = Error;
            _assertThisInitialized(callResult);
            captureStackTrace(callResult, stackStartFn);
          }
          const stack = callResult.stack;
          callResult.name = "AssertionError";
          return closure_1_18(callResult);
        }
      }
      const tmp35 = new AssertionError("options", "Object", options);
      throw tmp35;
    }
  }
  _inherits(AssertionError, arg0);
  inspect = _createSuper(AssertionError);
  const entry = {
    key: "toString",
    value: function toString() {
      const combined = "".concat(this.name, " [");
      const combined1 = combined.concat(this.code, "]: ");
      return combined1.concat(this.message);
    }
  };
  const items = [entry, ];
  const entry1 = {
    key: custom,
    value(arg0, arg1) {
      const obj = {};
      _objectSpread(obj, arg1);
      _objectSpread(obj, {}, { customInspect: false, depth: 0 });
      return closure_0(this, obj);
    }
  };
  items[1] = entry1;
  _createClass(AssertionError, items);
  return AssertionError;
})(_wrapNativeSuper(Error), inspect.custom);
