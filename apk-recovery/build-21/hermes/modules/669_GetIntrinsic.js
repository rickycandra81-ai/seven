// Module ID: 669
// Function ID: 8159
// Name: GetIntrinsic
// Dependencies: [670, 671, 672, 673, 674, 675, 676, 677, 678, 679, 680, 681, 682, 683, 684, 686, 688, 689, 690, 692, 691, 699, 697, 695, 701]

// Module 669 (GetIntrinsic)
import hasNativeSymbols from "hasNativeSymbols" /* 689 */;
import module_670 from "module_670" /* 670 */;
import module_671 from "module_671" /* 671 */;
import module_672 from "module_672" /* 672 */;
import module_673 from "module_673" /* 673 */;
import module_674 from "module_674" /* 674 */;
import module_675 from "module_675" /* 675 */;
import module_676 from "module_676" /* 676 */;
import module_677 from "module_677" /* 677 */;
import module_678 from "module_678" /* 678 */;
import module_679 from "module_679" /* 679 */;
import module_680 from "module_680" /* 680 */;
import module_681 from "module_681" /* 681 */;
import module_682 from "module_682" /* 682 */;
import module_683 from "module_683" /* 683 */;
import sign from "sign" /* 684 */;
import module_686 from "module_686" /* 686 */;
import flag_mod from "flag" /* 688 */;
import module_690 from "module_690" /* 690 */;
import module_692 from "module_692" /* 692 */;
import module_691 from "module_691" /* 691 */;
import module_699 from "module_699" /* 699 */;
import module_697 from "module_697" /* 697 */;
import "bind";
import bind from "bind" /* 701 */;

function getEvalledConstructor(arg0) {
  try {
    return Function("\"use strict\"; return (" + arg0 + ").constructor;")();
  } catch (err) {
  }
}
const _Function = Function;
function throwTypeError() {
  const tmp = new module_676();
  throw tmp;
}
let flag = flag_mod;
if (module_686) {
  throwTypeError = (function() {
    try {
      return throwTypeError;
    } catch (err) {
      try {
        return module_686(arguments, "callee").get;
      } catch (err) {
        return throwTypeError;
      }
    }
  })();
}
let tmp18 = hasNativeSymbols();
let obj = {};
let tmp20Result;
if (typeof Uint8Array !== "undefined") {
  let tmp26 = module_690;
  if (tmp26) {
    let tmp27 = module_690;
    const _Uint8Array = Uint8Array;
    tmp20Result = module_690(Uint8Array);
  }
}
const obj2 = Object.create(null);
let AggregateError;
if (typeof globalThis.AggregateError !== "undefined") {
  AggregateError = globalThis.AggregateError;
}
obj2["%AggregateError%"] = AggregateError;
obj2["%Array%"] = Array;
let _ArrayBuffer;
if (typeof ArrayBuffer !== "undefined") {
  _ArrayBuffer = ArrayBuffer;
}
obj2["%ArrayBuffer%"] = _ArrayBuffer;
let tmp20Result6;
if (tmp18) {
  let tmp32 = module_690;
  if (tmp32) {
    let tmp33 = module_690;
    let items = [];
    const _Symbol = Symbol;
    tmp20Result6 = module_690(items[Symbol.iterator]());
  }
}
obj2["%ArrayIteratorPrototype%"] = tmp20Result6;
obj2["%AsyncFromSyncIteratorPrototype%"] = undefined;
obj2["%AsyncFunction%"] = obj;
obj2["%AsyncGenerator%"] = obj;
obj2["%AsyncGeneratorFunction%"] = obj;
obj2["%AsyncIteratorPrototype%"] = obj;
let _Atomics;
if (typeof Atomics !== "undefined") {
  _Atomics = Atomics;
}
obj2["%Atomics%"] = _Atomics;
let _BigInt;
if (typeof BigInt !== "undefined") {
  _BigInt = BigInt;
}
obj2["%BigInt%"] = _BigInt;
let _BigInt64Array;
if (typeof BigInt64Array !== "undefined") {
  _BigInt64Array = BigInt64Array;
}
obj2["%BigInt64Array%"] = _BigInt64Array;
let _BigUint64Array;
if (typeof BigUint64Array !== "undefined") {
  _BigUint64Array = BigUint64Array;
}
obj2["%BigUint64Array%"] = _BigUint64Array;
obj2["%Boolean%"] = Boolean;
let _DataView;
if (typeof DataView !== "undefined") {
  _DataView = DataView;
}
obj2["%DataView%"] = _DataView;
obj2["%Date%"] = Date;
obj2["%decodeURI%"] = decodeURI;
obj2["%decodeURIComponent%"] = decodeURIComponent;
obj2["%encodeURI%"] = encodeURI;
obj2["%encodeURIComponent%"] = encodeURIComponent;
obj2["%Error%"] = module_671;
obj2["%eval%"] = globalThis.eval;
obj2["%EvalError%"] = module_672;
let Float16Array;
if (typeof globalThis.Float16Array !== "undefined") {
  Float16Array = globalThis.Float16Array;
}
obj2["%Float16Array%"] = Float16Array;
let _Float32Array;
if (typeof Float32Array !== "undefined") {
  _Float32Array = Float32Array;
}
obj2["%Float32Array%"] = _Float32Array;
let _Float64Array;
if (typeof Float64Array !== "undefined") {
  _Float64Array = Float64Array;
}
obj2["%Float64Array%"] = _Float64Array;
let FinalizationRegistry;
if (typeof globalThis.FinalizationRegistry !== "undefined") {
  FinalizationRegistry = globalThis.FinalizationRegistry;
}
obj2["%FinalizationRegistry%"] = FinalizationRegistry;
obj2["%Function%"] = _Function;
obj2["%GeneratorFunction%"] = obj;
let _Int8Array;
if (typeof Int8Array !== "undefined") {
  _Int8Array = Int8Array;
}
obj2["%Int8Array%"] = _Int8Array;
let _Int16Array;
if (typeof Int16Array !== "undefined") {
  _Int16Array = Int16Array;
}
obj2["%Int16Array%"] = _Int16Array;
let _Int32Array;
if (typeof Int32Array !== "undefined") {
  _Int32Array = Int32Array;
}
obj2["%Int32Array%"] = _Int32Array;
obj2["%isFinite%"] = isFinite;
obj2["%isNaN%"] = isNaN;
let tmp20Result7;
if (tmp18) {
  const tmp47 = module_690;
  if (tmp47) {
    let tmp48 = module_690;
    const items1 = [];
    const _Symbol2 = Symbol;
    tmp20Result7 = module_690(module_690(items1[Symbol.iterator]()));
  }
}
obj2["%IteratorPrototype%"] = tmp20Result7;
let _JSON;
if (typeof JSON === "object") {
  _JSON = JSON;
}
obj2["%JSON%"] = _JSON;
let _Map1;
if (typeof Map !== "undefined") {
  _Map1 = Map;
}
obj2["%Map%"] = _Map1;
let tmp20Result8;
if (typeof Map !== "undefined") {
  if (tmp18) {
    if (module_690) {
      const _Map = Map;
      let self = this;
      let self2 = this;
      const _Symbol3 = Symbol;
      const map = new Map();
      tmp20Result8 = module_690(map[Symbol.iterator]());
    }
  }
}
obj2["%MapIteratorPrototype%"] = tmp20Result8;
obj2["%Math%"] = Math;
obj2["%Number%"] = Number;
obj2["%Object%"] = module_670;
obj2["%Object.getOwnPropertyDescriptor%"] = module_686;
obj2["%parseFloat%"] = parseFloat;
obj2["%parseInt%"] = parseInt;
let _Promise;
if (typeof Promise !== "undefined") {
  _Promise = Promise;
}
obj2["%Promise%"] = _Promise;
let _Proxy;
if (typeof Proxy !== "undefined") {
  _Proxy = Proxy;
}
obj2["%Proxy%"] = _Proxy;
obj2["%RangeError%"] = module_673;
obj2["%ReferenceError%"] = module_674;
let _Reflect;
if (typeof Reflect !== "undefined") {
  _Reflect = Reflect;
}
obj2["%Reflect%"] = _Reflect;
obj2["%RegExp%"] = RegExp;
let _Set1;
if (typeof Set !== "undefined") {
  _Set1 = Set;
}
obj2["%Set%"] = _Set1;
let tmp20Result9;
if (typeof Set !== "undefined") {
  if (tmp18) {
    if (module_690) {
      const _Set = Set;
      let prototype2 = Set.prototype;
      let self3 = this;
      let self4 = this;
      const _Symbol4 = Symbol;
      const set = new Set();
      tmp20Result9 = module_690(set[Symbol.iterator]());
    }
  }
}
obj2["%SetIteratorPrototype%"] = tmp20Result9;
let _SharedArrayBuffer;
if (typeof SharedArrayBuffer !== "undefined") {
  _SharedArrayBuffer = SharedArrayBuffer;
}
obj2["%SharedArrayBuffer%"] = _SharedArrayBuffer;
obj2["%String%"] = String;
let tmp20Result10;
if (tmp18) {
  if (module_690) {
    const _Symbol5 = Symbol;
    const str = "";
    tmp20Result10 = module_690(""[Symbol.iterator]());
  }
}
obj2["%StringIteratorPrototype%"] = tmp20Result10;
let _Symbol1;
if (tmp18) {
  _Symbol1 = Symbol;
}
obj2["%Symbol%"] = _Symbol1;
obj2["%SyntaxError%"] = module_675;
obj2["%ThrowTypeError%"] = throwTypeError;
obj2["%TypedArray%"] = tmp20Result;
obj2["%TypeError%"] = module_676;
let _Uint8Array1;
if (typeof Uint8Array !== "undefined") {
  _Uint8Array1 = Uint8Array;
}
obj2["%Uint8Array%"] = _Uint8Array1;
let _Uint8ClampedArray;
if (typeof Uint8ClampedArray !== "undefined") {
  _Uint8ClampedArray = Uint8ClampedArray;
}
obj2["%Uint8ClampedArray%"] = _Uint8ClampedArray;
let _Uint16Array;
if (typeof Uint16Array !== "undefined") {
  _Uint16Array = Uint16Array;
}
obj2["%Uint16Array%"] = _Uint16Array;
let _Uint32Array;
if (typeof Uint32Array !== "undefined") {
  _Uint32Array = Uint32Array;
}
obj2["%Uint32Array%"] = _Uint32Array;
obj2["%URIError%"] = module_677;
let _WeakMap;
if (typeof WeakMap !== "undefined") {
  _WeakMap = WeakMap;
}
obj2["%WeakMap%"] = _WeakMap;
let _WeakRef;
if (typeof WeakRef !== "undefined") {
  _WeakRef = WeakRef;
}
obj2["%WeakRef%"] = _WeakRef;
let _WeakSet;
if (typeof WeakSet !== "undefined") {
  _WeakSet = WeakSet;
}
obj2["%WeakSet%"] = _WeakSet;
obj2["%Function.prototype.call%"] = module_697;
obj2["%Function.prototype.apply%"] = module_699;
obj2["%Object.defineProperty%"] = flag;
obj2["%Object.getPrototypeOf%"] = module_692;
obj2["%Math.abs%"] = module_678;
obj2["%Math.floor%"] = module_679;
obj2["%Math.max%"] = module_680;
obj2["%Math.min%"] = module_681;
obj2["%Math.pow%"] = module_682;
obj2["%Math.round%"] = module_683;
obj2["%Math.sign%"] = sign;
obj2["%Reflect.getPrototypeOf%"] = module_691;
if (module_690) {
  try {
    const error = null.error;
  } catch (tmp77) {
    obj2["%Error.prototype%"] = module_690(module_690(tmp77));
  }
}
function doEval(text) {
  let prototype;
  if (text === "%AsyncFunction%") {
    prototype = getEvalledConstructor("async function () {}");
  } else if (text === "%GeneratorFunction%") {
    prototype = getEvalledConstructor("function* () {}");
  } else if (text === "%AsyncGeneratorFunction%") {
    prototype = getEvalledConstructor("async function* () {}");
  } else if (text === "%AsyncGenerator%") {
    const tmp4 = doEval("%AsyncGeneratorFunction%");
    if (tmp4) {
      prototype = tmp4.prototype;
    }
  } else if (text === "%AsyncIteratorPrototype%") {
    const tmp9 = doEval("%AsyncGenerator%");
    if (tmp9) {
      if (module_690) {
        prototype = module_690(tmp9.prototype);
      }
    }
  }
  obj2[text] = prototype;
  return prototype;
}
const obj4 = Object.create(null);
obj4["%ArrayBufferPrototype%"] = ["ArrayBuffer", "prototype"];
obj4["%ArrayPrototype%"] = ["Array", "prototype"];
obj4["%ArrayProto_entries%"] = ["Array", "prototype", "entries"];
obj4["%ArrayProto_forEach%"] = ["Array", "prototype", "forEach"];
obj4["%ArrayProto_keys%"] = ["Array", "prototype", "keys"];
obj4["%ArrayProto_values%"] = ["Array", "prototype", "values"];
obj4["%AsyncFunctionPrototype%"] = ["AsyncFunction", "prototype"];
obj4["%AsyncGenerator%"] = ["AsyncGeneratorFunction", "prototype"];
obj4["%AsyncGeneratorPrototype%"] = ["AsyncGeneratorFunction", "prototype", "prototype"];
obj4["%BooleanPrototype%"] = ["Boolean", "prototype"];
obj4["%DataViewPrototype%"] = ["DataView", "prototype"];
obj4["%DatePrototype%"] = ["Date", "prototype"];
obj4["%ErrorPrototype%"] = ["Error", "prototype"];
obj4["%EvalErrorPrototype%"] = ["EvalError", "prototype"];
obj4["%Float32ArrayPrototype%"] = ["Float32Array", "prototype"];
obj4["%Float64ArrayPrototype%"] = ["Float64Array", "prototype"];
obj4["%FunctionPrototype%"] = ["Function", "prototype"];
obj4["%Generator%"] = ["GeneratorFunction", "prototype"];
obj4["%GeneratorPrototype%"] = ["GeneratorFunction", "prototype", "prototype"];
obj4["%Int8ArrayPrototype%"] = ["Int8Array", "prototype"];
obj4["%Int16ArrayPrototype%"] = ["Int16Array", "prototype"];
obj4["%Int32ArrayPrototype%"] = ["Int32Array", "prototype"];
obj4["%JSONParse%"] = ["JSON", "parse"];
obj4["%JSONStringify%"] = ["JSON", "stringify"];
obj4["%MapPrototype%"] = ["Map", "prototype"];
obj4["%NumberPrototype%"] = ["Number", "prototype"];
obj4["%ObjectPrototype%"] = ["Object", "prototype"];
obj4["%ObjProto_toString%"] = ["Object", "prototype", "toString"];
obj4["%ObjProto_valueOf%"] = ["Object", "prototype", "valueOf"];
obj4["%PromisePrototype%"] = ["Promise", "prototype"];
obj4["%PromiseProto_then%"] = ["Promise", "prototype", "then"];
obj4["%Promise_all%"] = ["Promise", "all"];
obj4["%Promise_reject%"] = ["Promise", "reject"];
obj4["%Promise_resolve%"] = ["Promise", "resolve"];
obj4["%RangeErrorPrototype%"] = ["RangeError", "prototype"];
obj4["%ReferenceErrorPrototype%"] = ["ReferenceError", "prototype"];
obj4["%RegExpPrototype%"] = ["RegExp", "prototype"];
obj4["%SetPrototype%"] = ["Set", "prototype"];
obj4["%SharedArrayBufferPrototype%"] = ["SharedArrayBuffer", "prototype"];
obj4["%StringPrototype%"] = ["String", "prototype"];
obj4["%SymbolPrototype%"] = ["Symbol", "prototype"];
obj4["%SyntaxErrorPrototype%"] = ["SyntaxError", "prototype"];
obj4["%TypedArrayPrototype%"] = ["TypedArray", "prototype"];
obj4["%TypeErrorPrototype%"] = ["TypeError", "prototype"];
obj4["%Uint8ArrayPrototype%"] = ["Uint8Array", "prototype"];
obj4["%Uint8ClampedArrayPrototype%"] = ["Uint8ClampedArray", "prototype"];
obj4["%Uint16ArrayPrototype%"] = ["Uint16Array", "prototype"];
obj4["%Uint32ArrayPrototype%"] = ["Uint32Array", "prototype"];
obj4["%URIErrorPrototype%"] = ["URIError", "prototype"];
obj4["%WeakMapPrototype%"] = ["WeakMap", "prototype"];
obj4["%WeakSetPrototype%"] = ["WeakSet", "prototype"];
let closure_12 = bind.call(module_697, Array.prototype.concat);
let closure_13 = bind.call(module_699, Array.prototype.splice);
let closure_14 = bind.call(module_697, String.prototype.replace);
let closure_15 = bind.call(module_697, String.prototype.slice);
let closure_16 = bind.call(module_697, RegExp.prototype.exec);
const re17 = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
const re18 = /\\(\\)?/g;
function stringToPath(arg0) {
  let items;
  let tmp = closure_15(arg0, 0, 1);
  let tmp2 = closure_15(arg0, -1);
  if (tmp === "%") {
    if (tmp2 !== "%") {
      const prototype2 = items.prototype;
      const self3 = this;
      const self4 = this;
      const tmp8 = new items("invalid intrinsic syntax, expected closing `%`");
      throw tmp8;
    }
  }
  if (tmp2 === "%") {
    if (tmp !== "%") {
      const prototype = items.prototype;
      const self = this;
      const self2 = this;
      const tmp5 = new items("invalid intrinsic syntax, expected opening `%`");
      throw tmp5;
    }
  }
  items = [];
  closure_14(arg0, closure_17, (arg0, arg1, arg2, arg3) => {
    let tmp = arg1;
    const length = items.length;
    const tmp2 = items;
    if (arg2) {
      tmp = closure_1_14(arg3, closure_1_18, "$1");
    } else if (!tmp) {
      tmp = arg0;
    }
    tmp2[length] = tmp;
  });
  return items;
}
function getBaseIntrinsic(c113, flag) {
  let tmp2;
  let text = c113;
  if (bind(obj4, c113)) {
    text = `${"%" + tmp4[0]}%`;
    tmp2 = obj4[c113];
  }
  if (bind(obj2, text)) {
    let tmp9 = obj2[text];
    if (tmp9 === obj) {
      tmp9 = doEval(text);
    }
    if (typeof tmp9 === "undefined") {
      const tmp12 = flag;
      if (!tmp12) {
        const prototype2 = module_676.prototype;
        const self3 = this;
        const self4 = this;
        const tmp14 = new module_676("intrinsic " + c113 + " exists, but is not available. Please file an issue!");
        throw tmp14;
      }
    }
    obj = { alias: tmp2, name: text, value: tmp9 };
    return obj;
  } else {
    const prototype = module_675.prototype;
    const self = this;
    const self2 = this;
    const tmp6 = new module_675("intrinsic " + c113 + " does not exist!");
    throw tmp6;
  }
}

export default function GetIntrinsic(str, flag) {
  let alias;
  let name;
  let tmp13;
  let tmp15;
  let tmp9;
  let value;
  if (typeof str === "string") {
    if (str.length !== 0) {
      if (arguments.length > 1) {
        if (typeof flag !== "boolean") {
          const prototype4 = module_676.prototype;
          const self7 = this;
          const self8 = this;
          const tmp48 = new module_676("\"allowMissing\" argument must be a boolean");
          throw tmp48;
        }
      }
      if (closure_16(/^%?[^%]*%?$/, str) === null) {
        const prototype3 = module_675.prototype;
        const self5 = this;
        const self6 = this;
        const tmp45 = new module_675("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        throw tmp45;
      } else {
        const arr = stringToPath(str);
        let str2 = "";
        if (arr.length > 0) {
          str2 = arr[0];
        }
        ({ name, value, alias } = getBaseIntrinsic(`%${str2}%`, flag));
        getBaseIntrinsic(`%${str2}%`, flag);
        if (alias) {
          str2 = alias[0];
          closure_13(arr, closure_12([0, 1], alias));
        }
        let tmp8 = value;
        flag = false;
        let num2 = 1;
        let flag2 = true;
        let tmp10 = value;
        if (1 < arr.length) {
          do {
            let tmp11 = arr[num2];
            tmp13 = closure_15(tmp11, 0, 1);
            tmp15 = closure_15(tmp11, -1);
            let flag3 = flag;
            if (tmp13 !== "\"") {
              if (tmp13 !== "'") {
                if (tmp13 !== "`") {
                  if (tmp15 !== "\"") {
                    let tmp27;
                    let tmp25;
                    let tmp26;
                    if (tmp11 === "constructor") {
                      flag3 = true;
                    }
                    let text = `${str2}.${tmp11}`;
                    let text1 = `${"%" + tmp21}%`;
                    if (bind(obj2, `${"%" + tmp21}%`)) {
                      tmp27 = obj2[`${"%" + tmp21}%`];
                      tmp25 = flag2;
                      tmp26 = tmp9;
                    } else {
                      tmp25 = flag2;
                      tmp26 = tmp9;
                      tmp27 = tmp8;
                      if (tmp8 != null) {
                        if (tmp11 in tmp8) {
                          let tmp31 = module_686;
                          if (tmp31) {
                            if (num2 + 1 >= arr.length) {
                              let tmp36 = module_686(tmp8, tmp11);
                              let tmp37 = !tmp36;
                              let tmp38 = !tmp37;
                              if (tmp38) {
                                if ("get" in tmp36) {
                                  let get;
                                  let tmp33;
                                  let tmp34;
                                  if (!("originalValue" in tmp36.get)) {
                                    get = tmp36.get;
                                    tmp33 = tmp38;
                                    tmp34 = tmp36;
                                  }
                                  tmp27 = get;
                                  tmp26 = tmp34;
                                  tmp25 = tmp33;
                                  if (tmp25) {
                                    tmp27 = get;
                                    tmp25 = tmp33;
                                    tmp26 = tmp34;
                                    if (!flag3) {
                                      obj2[text1] = get;
                                      tmp27 = get;
                                      tmp25 = tmp33;
                                      tmp26 = tmp34;
                                    }
                                  }
                                }
                              }
                              get = tmp8[tmp11];
                              tmp33 = tmp38;
                              tmp34 = tmp36;
                            }
                          }
                          tmp33 = bind(tmp8, tmp11);
                          get = tmp8[tmp11];
                          tmp34 = tmp9;
                        } else if (!flag) {
                          let str11 = "base intrinsic for ";
                          let prototype = module_676.prototype;
                          let self = this;
                          let str12 = " exists, but the property is not available.";
                          let self2 = this;
                          let tmp29 = new module_676("base intrinsic for " + str + " exists, but the property is not available.");
                          throw tmp29;
                        }
                      }
                    }
                    num2 = num2 + 1;
                    tmp8 = tmp27;
                    flag2 = tmp25;
                    tmp9 = tmp26;
                    str2 = text;
                    flag = flag3;
                    tmp10 = tmp27;
                  }
                }
              }
            }
          } while (tmp13 === tmp15);
          const prototype2 = module_675.prototype;
          const self3 = this;
          const self4 = this;
          const tmp42 = new module_675("property names with quotes must have matching quotes");
          throw tmp42;
        }
        return tmp10;
      }
    }
  }
  const tmp50 = new module_676("intrinsic name must be a non-empty string");
  throw tmp50;
};
