// Module ID: 137
// Function ID: 1847
// Name: register
// Dependencies: [51]
// Exports: get, register

// Module 137 (register)
import invariant_mod from "invariant" /* 51 */;

let tmp5;
function processEventTypes(value1Result) {
  let bubblingEventTypes;
  let directEventTypes;
  ({ bubblingEventTypes, directEventTypes } = value1Result);
  if (bubblingEventTypes != null) {
    for (const key10006 in bubblingEventTypes) {
      if (closure_1[key10006] != null) {
        continue;
      } else {
        closure_1[key10006] = bubblingEventTypes[key10006];
        continue;
      }
      continue;
    }
  }
  if (directEventTypes != null) {
    for (const key10011 in directEventTypes) {
      if (closure_2[key10011] != null) {
        continue;
      } else {
        closure_2[key10011] = directEventTypes[key10011];
        continue;
      }
      continue;
    }
  }
}
let invariant = invariant_mod;
if (!invariant) {
  tmp5 = { default: invariant };
  const obj3 = { default: invariant };
} else {
  tmp5 = invariant;
}
invariant = tmp5;
let closure_1 = {};
let closure_2 = {};
const map = new Map();
const map1 = new Map();

export const customBubblingEventTypes = closure_1;
export const customDirectEventTypes = closure_2;
export function register(items2, arg1) {
  invariant.default(!map.has(items2), "Tried to register two views with the same name %s", items2);
  let str = "null";
  const _default = invariant.default;
  if (arg1 !== null) {
    str = tmp2;
  }
  _default(typeof arg1 === "function", "View config getter callback for component `%s` must be a function (received `%s`)", items2, str);
  const result = map.set(items2, arg1);
  return items2;
}
export function get(items2) {
  let value = map1.get(items2);
  if (value == null) {
    const value2 = map.get(items2);
    if (typeof value2 !== "function") {
      let str = "null";
      const _default = invariant.default;
      if (value2 !== null) {
        str = tmp18;
      }
      let str4 = "";
      if (typeof items2[0] === "string") {
        str4 = "";
        const obj = /[a-z]/;
        if (obj.test(items2[0])) {
          str4 = " Make sure to start component names with a capital letter.";
        }
      }
      _default(false, "View config getter callback for component `%s` must be a function (received `%s`).%s", items2, str, str4);
    }
    const value1Result = value2();
    invariant.default(value1Result, "View config not found for component `%s`", items2);
    processEventTypes(value1Result);
    const result = map1.set(items2, value1Result);
    const result1 = map.set(items2, null);
    value = value1Result;
  }
  return value;
}
