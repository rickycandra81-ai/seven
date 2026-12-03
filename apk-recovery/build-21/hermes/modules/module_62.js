// Module ID: 62
// Function ID: 1192
// Dependencies: [38, 63]
// Exports: deserialize

// Module 62
import _slicedToArray from "_slicedToArray" /* 38 */;
import VOID from "VOID" /* 63 */;

let closure_1;
let closure_10;
let closure_2;
let closure_3;
let closure_4;
let closure_5;
let closure_6;
let closure_7;
let closure_8;
let closure_9;
let closure_0 = _slicedToArray.default;
({ VOID: closure_1, PRIMITIVE: closure_2, ARRAY: closure_3, OBJECT: closure_4, DATE: closure_5, REGEXP: closure_6, MAP: closure_7, SET: closure_8, ERROR: closure_9, BIGINT: closure_10 } = VOID);
let closure_12 = typeof self === "object" ? self : globalThis;
function guard(arg0, arg1) {
  if ("Function" !== arg0) {
    if ("SharedWorker" !== arg0) {
      if ("Worker" !== arg0) {
        if ("eval" !== arg0) {
          if ("setInterval" !== arg0) {
            if ("setTimeout" !== arg0) {
              const prototype = tmp2.prototype;
              const self = this;
              const self2 = this;
              const tmp22 = new closure_12[arg0](arg1);
              return tmp22;
            }
          }
        }
      }
    }
  }
  const typeError = new TypeError("unable to deserialize " + arg0);
  throw typeError;
}
function deserializer(map, arg1) {
  let closure_1 = arg1;
  function as(arg0, arg1) {
    const result = map.set(arg1, arg0);
    return arg0;
  }
  function unpair(item10096) {
    let message;
    let name;
    if (map.has(item10096)) {
      return map.get(item10096);
    } else {
      const tmp3 = map(closure_1[item10096], 2);
      const first = tmp3[0];
      if (as !== first) {
        if (closure_1 !== first) {
          if (unpair === first) {
            const items = [];
            as(items, item10096);
            const arr2 = items;
            for (const item10183 of tmp5) {
              let arr = arr2.push(unpair(item10183));
              continue;
            }
            return items;
          } else if (closure_1_4 === first) {
            const obj2 = {};
            as(obj2, item10096);
            const tmp78 = tmp3[1][Symbol.iterator]();
            while (tmp78 !== undefined) {
              let tmp82 = map(tmp79, 2);
              let tmp83 = tmp82[1];
              let tmp85 = unpair(tmp82[0]);
              let tmp86 = tmp85;
              let tmp87 = unpair(tmp83);
              if (tmp85 === "__proto__") {
                let obj3 = { value: tmp87, configurable: true, enumerable: true, writable: true };
                let tmp95 = defineProperty(tmp76, tmp86, obj3);
              } else {
                tmp76[tmp86] = tmp87;
              }
              continue;
            }
            return obj2;
          } else if (closure_1_5 === first) {
            const _Date = Date;
            const prototype8 = Date.prototype;
            const self15 = this;
            const self16 = this;
            const date = new Date(tmp3[1]);
            as(date, item10096);
            return date;
          } else if (closure_1_6 === first) {
            const _RegExp = RegExp;
            const prototype7 = RegExp.prototype;
            const self13 = this;
            const self14 = this;
            const regExp = new RegExp(tmp5.source, tmp5.flags);
            as(regExp, item10096);
            return regExp;
          } else if (closure_1_7 === first) {
            const _Map = Map;
            const prototype6 = Map.prototype;
            const self11 = this;
            const self12 = this;
            map = new Map();
            as(map, item10096);
            const tmp54 = map;
            for (const item10116 of tmp5) {
              let tmp57 = map(item10116, 2);
              let tmp58 = tmp57[1];
              let set = tmp54.set;
              let tmp61 = unpair(tmp57[0]);
              let result = set(tmp61, unpair(tmp58));
              continue;
            }
            return map;
          } else if (closure_1_8 === first) {
            const _Set = Set;
            const prototype5 = Set.prototype;
            const self9 = this;
            const self10 = this;
            const set1 = new Set();
            as(set1, item10096);
            const obj = set1;
            for (const item10096 of tmp5) {
              let addResult = obj.add(unpair(item10096));
              continue;
            }
            return set1;
          } else if (closure_1_9 === first) {
            let error;
            ({ name, message } = tmp3[1]);
            const tmp33 = as;
            if (typeof closure_1_12[name] === "function") {
              error = guard(name, message);
            } else {
              const _Error = Error;
              const prototype4 = Error.prototype;
              const self7 = this;
              const self8 = this;
              error = new Error(message);
            }
            tmp33(error, item10096);
            return error;
          } else if (closure_1_10 === first) {
            const _BigInt2 = BigInt;
            const BigIntResult = BigInt(tmp3[1]);
            as(BigIntResult, item10096);
            return BigIntResult;
          } else if ("BigInt" === first) {
            const _Object = Object;
            const _BigInt = BigInt;
            const ObjectResult = Object(BigInt(tmp3[1]));
            as(ObjectResult, item10096);
            return ObjectResult;
          } else if ("ArrayBuffer" === first) {
            const _Uint8Array2 = Uint8Array;
            const prototype3 = Uint8Array.prototype;
            const self5 = this;
            const self6 = this;
            const uint8Array = new Uint8Array(tmp5);
            const buffer = uint8Array.buffer;
            as(buffer, tmp3[1]);
            return buffer;
          } else if ("DataView" === first) {
            const _Uint8Array = Uint8Array;
            const self = this;
            const self2 = this;
            const uint8Array1 = new Uint8Array(tmp5);
            const _DataView = DataView;
            const prototype2 = DataView.prototype;
            const self3 = this;
            const self4 = this;
            const dataView = new DataView(uint8Array1.buffer);
            as(dataView, tmp3[1]);
            return dataView;
          } else if ("-0" === first) {
            return -0;
          } else {
            const tmp9 = guard(first, tmp3[1]);
            as(tmp9, item10096);
            return tmp9;
          }
        }
      }
      as(tmp3[1], item10096);
      return tmp3[1];
    }
  }
  return unpair;
}

export function deserialize(arg0) {
  const map = new Map();
  return deserializer(map, arg0)(0);
}
