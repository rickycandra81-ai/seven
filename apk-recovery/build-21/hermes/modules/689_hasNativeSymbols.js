// Module ID: 689
// Function ID: 8189
// Name: hasNativeSymbols
// Dependencies: [667]

// Module 689 (hasNativeSymbols)
import hasSymbols from "hasSymbols" /* 667 */;

let closure_0 = typeof Symbol !== "undefined" && Symbol;

export default function hasNativeSymbols() {
  if (typeof closure_0 !== "function") {
    return false;
  } else {
    const _Symbol = Symbol;
    if (typeof Symbol !== "function") {
      return false;
    } else if (typeof closure_0("foo") !== "symbol") {
      return false;
    } else {
      const _Symbol2 = Symbol;
      if (typeof Symbol("bar") !== "symbol") {
        return false;
      } else {
        return hasSymbols();
      }
    }
  }
};
