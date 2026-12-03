// Module ID: 57
// Function ID: 1174
// Name: invariant
// Dependencies: [51]
// Exports: createStringifySafeWithLimits

// Module 57 (invariant)
import invariant_mod from "invariant" /* 51 */;

let tmp4;
function createStringifySafeWithLimits(maxDepth) {
  function replacer(arg0, str) {
    const self = this;
    if (closure_4.length) {
      if (self !== closure_4[0]) {
        closure_4.shift();
        while (closure_4.length) {
          if (self === closure_4[0]) {
            break;
          }
        }
      }
    }
    if (typeof str === "string") {
      if (str.length > POSITIVE_INFINITY2 + "...(truncated)...".length) {
        return str.substring(0, POSITIVE_INFINITY2) + "...(truncated)...";
      } else {
        return str;
      }
    } else {
      if (typeof str === "object") {
        if (str !== null) {
          let combined = str;
          const _Array = Array;
          if (Array.isArray(str)) {
            if (closure_4.length >= POSITIVE_INFINITY) {
              const _HermesInternal3 = HermesInternal;
              combined = "[ ... array with " + str.length + " values ... ]";
            } else if (str.length > POSITIVE_INFINITY3) {
              const substr = str.slice(0, POSITIVE_INFINITY3);
              const _HermesInternal2 = HermesInternal;
              const concat = substr.concat;
              const items = ["... extra " + str.length - POSITIVE_INFINITY3 + " values truncated ..."];
              combined = concat(items);
            }
          } else {
            POSITIVE_INFINITY.default(typeof str === "object", "This was already found earlier");
            const _Object = Object;
            const keys = Object.keys(str);
            if (closure_4.length >= POSITIVE_INFINITY) {
              const _HermesInternal = HermesInternal;
              combined = "{ ... object with " + keys.length + " keys ... }";
            } else if (keys.length > POSITIVE_INFINITY4) {
              combined = { "...(truncated keys)...": keys.length - POSITIVE_INFINITY4 };
              const substr1 = keys.slice(0, POSITIVE_INFINITY4);
              for (const item10034 of substr1) {
                combined[item10034] = str[item10034];
                continue;
              }
            }
          }
          closure_4.unshift(combined);
          return combined;
        }
      }
      return str;
    }
  }
  let POSITIVE_INFINITY = maxDepth.maxDepth;
  if (POSITIVE_INFINITY === undefined) {
    const _Number = Number;
    POSITIVE_INFINITY = Number.POSITIVE_INFINITY;
  }
  let POSITIVE_INFINITY2 = maxDepth.maxStringLimit;
  if (POSITIVE_INFINITY2 === undefined) {
    const _Number2 = Number;
    POSITIVE_INFINITY2 = Number.POSITIVE_INFINITY;
  }
  let POSITIVE_INFINITY3 = maxDepth.maxArrayLimit;
  if (POSITIVE_INFINITY3 === undefined) {
    const _Number3 = Number;
    POSITIVE_INFINITY3 = Number.POSITIVE_INFINITY;
  }
  let POSITIVE_INFINITY4 = maxDepth.maxObjectKeysLimit;
  if (POSITIVE_INFINITY4 === undefined) {
    const _Number4 = Number;
    POSITIVE_INFINITY4 = Number.POSITIVE_INFINITY;
  }
  let closure_4 = [];
  return function stringifySafe(name) {
    if (name === undefined) {
      return "undefined";
    } else if (name === null) {
      return "null";
    } else if (typeof name === "function") {
      try {
        return name.toString();
      } catch (err) {
        return "[function unknown]";
      }
    } else {
      const _Error = Error;
      if (name instanceof Error) {
        return name.name + ": " + name.message;
      } else {
        try {
          const _JSON = JSON;
          const json = JSON.stringify(name, replacer);
          if (json === undefined) {
            return "[\"" + typeof name + "\" failed to stringify]";
          } else {
            return json;
          }
        } catch (err) {
          if (typeof name.toString !== "function") {
            return "[\"" + typeof name + "\" failed to stringify]";
          } else {
            try {
              return name.toString();
            } catch (err) {
            }
          }
        }
      }
    }
  };
}
let invariant = invariant_mod;
if (!invariant) {
  tmp4 = { default: invariant };
  const obj2 = { default: invariant };
} else {
  tmp4 = invariant;
}
invariant = tmp4;
let closure_1 = createStringifySafeWithLimits({ maxDepth: 10, maxStringLimit: 100, maxArrayLimit: 50, maxObjectKeysLimit: 50 });

export default closure_1;
export { createStringifySafeWithLimits };
