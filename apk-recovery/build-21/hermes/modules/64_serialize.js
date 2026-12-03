// Module ID: 64
// Function ID: 1199
// Name: serialize
// Dependencies: [38, 63]
// Exports: serialize

// Module 64 (serialize)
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
const toString = {}.toString;
function typeOf(name) {
  if (typeof name === "object") {
    if (name) {
      const callResult = toString.call(name);
      const substr = callResult.slice(8, -1);
      if ("Array" === substr) {
        const items = [closure_3, ""];
        return items;
      } else if ("Object" === substr) {
        const items1 = [closure_4, ""];
        return items1;
      } else if ("Date" === substr) {
        const items2 = [closure_5, ""];
        return items2;
      } else if ("RegExp" === substr) {
        const items3 = [closure_6, ""];
        return items3;
      } else if ("Map" === substr) {
        const items4 = [closure_7, ""];
        return items4;
      } else if ("Set" === substr) {
        const items5 = [closure_8, ""];
        return items5;
      } else if ("DataView" === substr) {
        const items6 = [closure_3, substr];
        return items6;
      } else if (substr.includes("Array")) {
        const items7 = [closure_3, substr];
        return items7;
      } else {
        const _Error = Error;
        if (name instanceof Error) {
          const items8 = [closure_9, name.name || "Error"];
          return items8;
        } else {
          const items9 = [closure_4, substr];
          return items9;
        }
      }
    }
  }
  const items10 = [closure_2, typeof name];
  return items10;
}
function shouldSkip(arg0) {
  let tmp3 = closure_0(arg0, 2)[0] === closure_2;
  const tmp = closure_0(arg0, 2);
  if (tmp3) {
    tmp3 = tmp2 === "function" || tmp2 === "symbol";
    const tmp4 = tmp2 === "function" || tmp2 === "symbol";
  }
  return tmp3;
}
function serializer(arg0, arg1, arg2, arg3) {
  closure_0 = arg0;
  let closure_1 = arg1;
  let closure_2 = arg2;
  let closure_3 = arg3;
  function as(arg0, arg1) {
    const diff = closure_3.push(arg0) - 1;
    const result = closure_2.set(arg1, diff);
    return diff;
  }
  function pair(item10172) {
    let tmp29;
    let tmp30;
    if (closure_2.has(item10172)) {
      return closure_2.get(item10172);
    } else {
      const tmp4 = closure_0(typeOf(item10172), 2);
      const first = tmp4[0];
      if (closure_2 === first) {
        let tmp93;
        let str1;
        if ("bigint" === tmp4[1]) {
          tmp93 = closure_1_10;
          str1 = item10172.toString();
        } else if ("number" === tmp4[1]) {
          tmp93 = first;
          str1 = item10172;
          if (!str1) {
            tmp93 = first;
            str1 = item10172;
            if (is(item10172, -0)) {
              return closure_3.push(["-0"]) - 1;
            }
          }
        } else {
          if ("function" !== tmp4[1]) {
            if ("symbol" !== tmp4[1]) {
              tmp93 = first;
              str1 = item10172;
              if ("undefined" === tmp4[1]) {
                const items = [closure_1];
                return as(items, item10172);
              }
            }
          }
          str1 = null;
          tmp93 = first;
          if (closure_0) {
            const _TypeError = TypeError;
            const prototype3 = TypeError.prototype;
            const self4 = this;
            const self5 = this;
            const typeError = new TypeError("unable to serialize " + tmp6);
            throw typeError;
          }
        }
        const items1 = [tmp93, str1];
        return as(items1, item10172);
      } else if (closure_3 === first) {
        if (tmp4[1]) {
          let uint8Array = item10172;
          if (tmp4[1] === "DataView") {
            const _Uint8Array2 = Uint8Array;
            const prototype2 = Uint8Array.prototype;
            const self3 = this;
            let self2 = this;
            uint8Array = new Uint8Array(item10172.buffer);
          } else if (tmp4[1] === "ArrayBuffer") {
            const _Uint8Array = Uint8Array;
            const self = this;
            self2 = this;
            uint8Array = new Uint8Array(item10172);
          }
          const items2 = [tmp4[1], ];
          const items3 = [];
          HermesBuiltin.arraySpread(items3, uint8Array, 0);
          items2[1] = items3;
          return as(items2, item10172);
        } else {
          const items4 = [];
          const items5 = [first, items4];
          const arr18 = items4;
          const tmp77 = as(items5, item10172);
          for (const item10172 of item10172) {
            let arr = arr18.push(pair(item10172));
            continue;
          }
          return tmp77;
        }
      } else if (as === first) {
        if (tmp4[1]) {
          if ("BigInt" === tmp4[1]) {
            const items6 = [tmp4[1], item10172.toString()];
            return as(items6, item10172);
          } else {
            const items7 = [tmp4[1], item10172.valueOf()];
            return as(items7, item10172);
          }
        }
        const tmp50 = closure_1;
        if (tmp50) {
          if ("toJSON" in item10172) {
            return pair(item10172.toJSON());
          }
        }
        const items8 = [];
        const items9 = [first, items8];
        const tmp54 = as(items9, item10172);
        const arr12 = items8;
        const tmp56 = keys(item10172);
        for (const item10125 of tmp56) {
          let tmp58 = item10125;
          let tmp59 = closure_0;
          if (tmp59) {
            let push2 = arr12.push;
            let items10 = [pair(tmp58), ];
            items10[1] = pair(item10172[tmp58]);
            let push2Result = push2(items10);
          }
          continue;
        }
        return tmp54;
      } else if (pair === first) {
        const items11 = [first, ];
        const _isNaN = isNaN;
        let str = "";
        const tmp45 = as;
        if (!isNaN(item10172.getTime())) {
          str = item10172.toISOString();
        }
        items11[1] = str;
        return tmp45(items11, item10172);
      } else if (closure_1_6 === first) {
        const items12 = [first, ];
        const obj3 = {};
        ({ source: obj2.source, flags: obj2.flags } = item10172);
        items12[1] = obj3;
        return as(items12, item10172);
      } else if (closure_1_7 === first) {
        const items13 = [];
        const items14 = [first, items13];
        const arr6 = items13;
        const tmp25 = as(items14, item10172);
        for (const item10063 of item10172) {
          let tmp28 = closure_0(item10063, 2);
          [tmp29, tmp30] = tmp28;
          let tmp31 = closure_0;
          if (tmp31) {
            let push = arr6.push;
            let items15 = [pair(tmp29), ];
            items15[1] = pair(tmp30);
            let arr2 = push(items15);
          }
          continue;
        }
        return tmp25;
      } else if (closure_1_8 === first) {
        const items16 = [];
        const items17 = [first, items16];
        const arr3 = items16;
        const tmp12 = as(items17, item10172);
        for (const item10039 of item10172) {
          let tmp14 = item10039;
          let tmp15 = closure_0;
          if (tmp15) {
            let arr4 = arr3.push(pair(tmp14));
          }
          continue;
        }
        return tmp12;
      } else {
        const items18 = [first, ];
        const obj = { name: tmp4[1], message: item10172.message };
        items18[1] = obj;
        return as(items18, item10172);
      }
    }
  }
  return pair;
}

export function serialize(arg0) {
  if (arguments.length > 1) {
    let obj;
    if (arguments[1] !== undefined) {
      obj = arguments[1];
    }
    const json = obj.json;
    const items = [];
    let lossy = json;
    const tmp = serializer;
    if (!json) {
      lossy = obj.lossy;
    }
    const _Map = Map;
    const self = this;
    const self2 = this;
    const tmp2 = !lossy;
    const tmp3 = !json;
    const map = new Map();
    tmp(tmp2, !tmp3, map, items)(arg0);
    return items;
  }
  obj = {};
}
