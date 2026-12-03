// Module ID: 12
// Function ID: 671
// Name: toPrimitive
// Dependencies: [11]

// Module 12 (toPrimitive)
import _typeof from "_typeof" /* 11 */;

let closure_0 = _typeof.default;

export default function toPrimitive(key, string) {
  let str = string;
  if ("object" == closure_0(key)) {
    if (key) {
      const _Symbol = Symbol;
      if (undefined !== key[Symbol.toPrimitive]) {
        const call = tmp2.call;
        if (!str) {
          str = "default";
        }
        const callResult = call(key, str);
        if ("object" != closure_0(callResult)) {
          return callResult;
        } else {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        return "string" === str ? String : Number(key);
      }
    }
  }
  return key;
};
