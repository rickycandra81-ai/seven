// Module ID: 213
// Function ID: 2986
// Dependencies: [214]

// Module 213
import Promise from "Promise" /* 214 */;

function valuePromise(_z) {
  const tmp = new Promise(Promise._D);
  tmp._y = 1;
  tmp._z = _z;
  return tmp;
}
function onSettledFulfill(value) {
  return { status: "fulfilled", value };
}
function onSettledReject(reason) {
  return { status: "rejected", reason };
}
function mapAllSettled(promise) {
  const tmp = promise;
  if (tmp) {
    if (typeof promise === "object") {
      if (promise instanceof Promise) {
        if (promise.then === Promise.prototype.then) {
          return promise.then(onSettledFulfill, onSettledReject);
        }
      }
      const then = promise.then;
      if (typeof then === "function") {
        const prototype = Promise.prototype;
        const self = this;
        const self2 = this;
        promise = new Promise(then.bind(promise));
        return promise.then(onSettledFulfill, onSettledReject);
      }
    }
  }
  return onSettledFulfill(promise);
}
function getAggregateError(errors) {
  if (typeof globalThis.AggregateError === "function") {
    const prototype2 = globalThis.AggregateError.prototype;
    const self3 = this;
    const self4 = this;
    const aggregateError = new globalThis.AggregateError(errors, "All promises were rejected");
    return aggregateError;
  } else {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("All promises were rejected");
    error.name = "AggregateError";
    error.errors = errors;
    return error;
  }
}
let closure_1 = valuePromise(true);
let closure_2 = valuePromise(false);
let closure_3 = valuePromise(null);
let closure_4 = valuePromise(undefined);
let closure_5 = valuePromise(0);
let closure_6 = valuePromise("");
class tmp {
  static resolve(self) {
    let closure_0;
    if (self instanceof Promise) {
      return self;
    } else if (self === null) {
      return closure_3;
    } else if (self === undefined) {
      return closure_4;
    } else if (self === true) {
      return closure_1;
    } else if (self === false) {
      return closure_2;
    } else if (self === 0) {
      return closure_5;
    } else if (self === "") {
      return closure_6;
    } else {
      if (typeof self === "object") {
        try {
          const then = self.then;
          const obj = then;
          if (typeof then === "function") {
            const prototype = Promise.prototype;
            self = this;
            const self2 = this;
            const tmp8 = new Promise(obj.bind(self));
            return tmp8;
          }
        } catch (tmp10) {
          const prototype2 = Promise.prototype;
          const self3 = this;
          const self4 = this;
          const tmp12 = new tmp10((arg0, fn) => {
            fn(closure_0);
          });
          return tmp12;
        }
      }
      return valuePromise(self);
    }
  }
  static all(arg0) {
    let closure_0 = iterableToArray(arg0);
    let tmp = new closure_0((fn, arg1) => {
      closure_0 = fn;
      closure_1 = arg1;
      function res(arg0, _z) {
        let _y;
        closure_0 = arg0;
        if (_z) {
          const tmp = typeof _z;
          if (tmp === "object") {
            if (_z instanceof closure_0) {
              if (_z.then === closure_0.prototype.then) {
                let tmp12 = _z;
                let promise2 = _z;
                if (_z._y === 3) {
                  do {
                    _z = tmp12._z;
                    tmp12 = _z;
                    promise2 = _z;
                    _y = _z._y;
                  } while (_y === 3);
                }
                if (promise2._y === 1) {
                  return res(arg0, promise2._z);
                } else {
                  if (promise2._y === 2) {
                    closure_1(promise2._z);
                  }
                  promise2.then((result) => {
                    res(closure_0, result);
                  }, closure_1);
                }
              }
            }
            const then = _z.then;
            if (typeof then === "function") {
              const prototype = closure_0.prototype;
              const self = this;
              const self2 = this;
              const promise = new closure_0(then.bind(_z));
              promise.then((result) => {
                res(closure_0, result);
              }, closure_1);
            }
          }
        }
        closure_0[arg0] = _z;
        const diff = length - 1;
        length = diff;
        if (diff === 0) {
          closure_0(closure_0);
        }
      }
      if (closure_0.length === 0) {
        return fn([]);
      } else {
        let tmp = closure_0;
        let length = closure_0.length;
        let num = 0;
        if (0 < closure_0.length) {
          do {
            let resResult = res(num, closure_0[num]);
            num = num + 1;
            length = closure_0.length;
          } while (num < length);
        }
      }
    });
    return tmp;
  }
  static allSettled(arg0) {
    const all = Promise.all;
    const arr = iterableToArray(arg0);
    return all(arr.map(mapAllSettled));
  }
  static reject(arg0) {
    let closure_0 = arg0;
    const tmp = new closure_0((arg0, fn) => {
      fn(closure_0);
    });
    return tmp;
  }
  static race(arg0) {
    let closure_0 = arg0;
    const tmp = new closure_0((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      const arr = iterableToArray(closure_0);
      const item = arr.forEach((item) => {
        const resolveResult = closure_0.resolve(item);
        resolveResult.then(closure_0, closure_1);
      });
    });
    return tmp;
  }
  catch(arg0) {
    return this.then(null, arg0);
  }
  static any(arg0) {
    let closure_0 = arg0;
    let tmp = new closure_0((arg0, fn) => {
      closure_0 = arg0;
      closure_1 = fn;
      function resolveOnce(arg0) {
        const tmp = c3;
        if (!tmp) {
          c3 = true;
          closure_0(arg0);
        }
      }
      function rejectionCheck(arg0) {
        arr = items.push(arg0);
        if (items.length === arr.length) {
          closure_1(getAggregateError(items));
        }
      }
      let arr = iterableToArray(closure_0);
      let c3 = false;
      const items = [];
      if (arr.length === 0) {
        fn(getAggregateError(items));
      } else {
        const item = arr.forEach((item) => {
          const resolveResult = closure_0.resolve(item);
          resolveResult.then(resolveOnce, rejectionCheck);
        });
      }
    });
    return tmp;
  }
}
function iterableToArray(arr) {
  if (typeof Array.from === "function") {
    const _Array2 = Array;
    iterableToArray = Array.from;
    const _Array3 = Array;
    return Array.from(arr);
  } else {
    iterableToArray = function iterableToArray(arr) {
      return slice.call(arr);
    };
    const _Array = Array;
    return slice.call(arr);
  }
}

export default Promise;
