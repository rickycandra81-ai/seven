// Module ID: 708
// Function ID: 8243
// Dependencies: []

// Module 708
let toString;

let apply = typeof Reflect === "object";
if (apply) {
  const _Reflect = Reflect;
  let tmp2 = null;
  apply = Reflect !== null;
}
if (apply) {
  const _Reflect2 = Reflect;
  apply = Reflect.apply;
}
let tmp3 = apply;
let c1 = apply;
if (typeof apply === "function") {
  const _Object = Object;
  if (typeof Object.defineProperty === "function") {
    let tmp;
    try {
      const _Object2 = Object;
      let obj = {
        get() {
                throw obj2;
              }
      };
      const obj2 = {};
      tmp = obj2;
      const definePropertyResult = Object.defineProperty({}, "length", obj);
      tmp3(() => {
        throw 42;
      }, null, definePropertyResult);
    } catch (tmp8) {
      if (tmp8 !== tmp) {
        const tmp9 = null;
        tmp3 = null;
        c1 = null;
      }
    }
  }
  const re4 = /^\s*class\b/;
  function isES6ClassFunction(fn) {
    try {
      return regex.test(toString.call(fn));
    } catch (err) {
      return false;
    }
  }
  function tryFunctionToStr(fn) {
    try {
      if (isES6ClassFunction(fn)) {
        return false;
      } else {
        toString.call(fn);
        return true;
      }
    } catch (err) {
      return false;
    }
  }
  const _Object3 = Object;
  toString = Object.prototype.toString;
  let c8 = "[object Object]";
  let c9 = "[object Function]";
  let c10 = "[object GeneratorFunction]";
  let c11 = "[object HTMLAllCollection]";
  let c12 = "[object HTML document.all class]";
  let c13 = "[object HTMLCollection]";
  const _Symbol = Symbol;
  let toStringTag = typeof Symbol === "function";
  if (toStringTag) {
    const _Symbol2 = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  const items = [];
  items.length = 1;
  let closure_15 = !(0 in items);
  function isDocumentDotAll() {
    return false;
  }
  const _document = document;
  if (typeof document === "object") {
    const _document2 = document;
    const _document3 = document;
    let callResult = toString.call(document.all);
    if (callResult === toString.call(document.all)) {
      isDocumentDotAll = function isDocumentDotAll(arr) {
        const tmp = closure_15;
        if (tmp) {
          try {
            const callResult = toString.call(arr);
            let tmp11 = callResult === c11;
            if (!tmp11) {
              tmp11 = tmp8 === c12;
            }
            const tmp17 = tmp11 || tmp8 === c13 || callResult === c8;
            const tmp19 = tmp17 && arr("") == null;
            return tmp19;
          } catch (err) {
          }
        }
        return false;
      };
    }
  }
  module.exports = tmp3 ? (function isCallable(fn) {
    if (isDocumentDotAll(fn)) {
      return true;
    } else {
      const tmp = fn;
      if (tmp) {
        if (typeof fn !== "function") {
          if (typeof fn !== "object") {
            return false;
          }
        }
        try {
          _null(fn, null, closure_2);
          let tmp14 = !isES6ClassFunction(fn);
          !isES6ClassFunction(fn);
          if (tmp14) {
            tmp14 = tryFunctionToStr(fn);
          }
          return tmp14;
        } catch (tmp9) {
          if (tmp9 !== obj2) {
            return false;
          }
        }
      } else {
        return false;
      }
    }
  }) : (function isCallable(arr) {
    if (isDocumentDotAll(arr)) {
      return true;
    } else if (arr) {
      if (typeof arr !== "function") {
        if (typeof arr !== "object") {
          return false;
        }
      }
      const tmp2 = toStringTag;
      if (tmp2) {
        return tryFunctionToStr(arr);
      } else if (isES6ClassFunction(arr)) {
        return false;
      } else {
        const callResult = toString.call(arr);
        if (callResult !== c9) {
          if (callResult !== c10) {
            const obj = /^\[object HTML/;
            if (!obj.test(callResult)) {
              return false;
            }
          }
        }
        return tryFunctionToStr(arr);
      }
    } else {
      return false;
    }
  });
}
tmp3 = null;
c1 = null;
