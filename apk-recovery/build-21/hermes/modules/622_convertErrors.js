// Module ID: 622
// Function ID: 7479
// Name: convertErrors
// Dependencies: []
// Exports: checkValidArgs, checkValidInput, convertErrors

// Module 622 (convertErrors)
function convertError(message) {
  const tmp = message;
  if (tmp) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error(message.message);
    error.key = message.key;
    return error;
  } else {
    return null;
  }
}
function ensureArray(arg0) {
  if (Array.isArray(arg0)) {
    let tmp2 = null;
    if (arg0.length !== 0) {
      tmp2 = arg0;
    }
    return tmp2;
  } else if (arg0) {
    const items = [arg0];
    return items;
  } else {
    return null;
  }
}

export function checkValidArgs(items1, fn) {
  if (Array.isArray(items1)) {
    if (items1.length !== 0) {
      const _Array = Array;
      if (Array.isArray(items1[0])) {
        if (fn) {
          if (typeof fn !== "function") {
            const _Array2 = Array;
            const _Error = Error;
            const self = this;
            if (Array.isArray(fn)) {
              const _Error1 = new _Error("[AsyncStorage] Expected function as second argument to multiSet. Did you forget to wrap key-value pairs in an array for the first argument?");
              throw _Error1;
            } else {
              const _Error2 = new _Error("[AsyncStorage] Expected function as second argument to multiSet");
              throw _Error2;
            }
          }
        }
      }
    }
  }
  const error = new Error("[AsyncStorage] Expected array of key-value pairs as first argument to multiSet");
  throw error;
}
export function checkValidInput() {
  let num;
  const length = arguments.length;
  const arr = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    arr[num] = arguments[num];
  }
  const first = arr[0];
  if (typeof first !== "string") {
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.warn("[AsyncStorage] Using " + typeof first + " type for key is not supported. This can lead to unexpected behavior/errors. Use string instead.\nKey passed: " + first + "\n");
  }
  if (arr.length > 1) {
    if (typeof arr[1] !== "string") {
      if (arr[1] == null) {
        const _Error = Error;
        const _HermesInternal3 = HermesInternal;
        const self = this;
        const self2 = this;
        const error = new Error("[AsyncStorage] Passing null/undefined as value is not supported. If you want to remove value, Use .removeItem method instead.\nPassed value: " + tmp2 + "\nPassed key: " + first + "\n");
        throw error;
      } else {
        const _console2 = console;
        const _HermesInternal2 = HermesInternal;
        console.warn("[AsyncStorage] The value for key \"" + first + "\" is not a string. This can lead to unexpected behavior/errors. Consider stringifying it.\nPassed value: " + arr[1] + "\nPassed key: " + first + "\n");
      }
    }
  }
}
export { convertError };
export function convertErrors(arg0) {
  const arr = ensureArray(arg0);
  let mapped = null;
  if (arr) {
    mapped = arr.map((item) => convertError(item));
  }
  return mapped;
}
