// Module ID: 214
// Function ID: 3013
// Name: Promise
// Dependencies: []

// Module 214 (Promise)
function noop() {

}
function getThen(_z) {
  let closure_0;
  try {
    return _z.then;
  } catch (tmp) {
    c0 = tmp;
    return closure_1;
  }
}
function tryCallOne(fn, arg1) {
  let closure_0;
  try {
    return fn(arg1);
  } catch (tmp3) {
    c0 = tmp3;
    return closure_1;
  }
}
function tryCallTwo(fn, arg1, arg2) {
  let closure_0;
  try {
    fn(arg1, arg2);
  } catch (tmp5) {
    c0 = tmp5;
    return closure_1;
  }
}
class Promise {
  constructor(self) {
    self = this;
    if (typeof this !== "object") {
      const _TypeError2 = TypeError;
      const prototype2 = TypeError.prototype;
      const self4 = this;
      const self5 = this;
      const typeError = new TypeError("Promises must be constructed via new");
      throw typeError;
    } else if (typeof self !== "function") {
      const _TypeError = TypeError;
      const self2 = this;
      const self3 = this;
      const typeError1 = new TypeError("Promise constructor's argument is not a function");
      throw typeError1;
    } else {
      self._x = 0;
      self._y = 0;
      self._z = null;
      self._A = null;
      if (self !== noop) {
        doResolve(self, self);
      }
    }
  }
  then(fn, fn2) {
    const self = this;
    if (this.constructor !== Promise) {
      return safeThen(self, fn, fn2);
    } else {
      const prototype = Promise.prototype;
      const self2 = this;
      const self3 = this;
      const tmp3 = new Promise(noop);
      const prototype2 = Handler.prototype;
      const self4 = this;
      const self5 = this;
      const tmp10 = new Handler(fn, fn2, tmp3);
      handle(self, tmp10);
      return tmp3;
    }
  }
}
function safeThen(self, fn, fn2) {
  let closure_0 = self;
  closure_1 = fn;
  let closure_2 = fn2;
  const constructor = new self.constructor((arg0, arg1) => {
    const promise = new Promise(fn2);
    promise.then(arg0, arg1);
    const tmp2 = new Handler(closure_1, fn2, promise);
    handle(closure_0, tmp2);
  });
  return constructor;
}
function handle(_y, _A) {
  let tmp = _y;
  let tmp2 = _y;
  if (_y._y === 3) {
    do {
      let _z = tmp._z;
      tmp = _z;
      tmp2 = _z;
      _y = _z._y;
    } while (_y === 3);
  }
  if (Promise._B) {
    Promise._B(tmp2);
  }
  if (tmp2._y === 0) {
    if (tmp2._x === 0) {
      tmp2._x = 1;
      tmp2._A = _A;
    } else if (tmp2._x === 1) {
      tmp2._x = 2;
      const items = [tmp2._A, _A];
      tmp2._A = items;
    } else {
      _A = tmp2._A;
      _A.push(_A);
    }
  } else {
    handleResolved(tmp2, _A);
  }
}
function handleResolved(_y, _A) {
  setImmediate(() => {
    let onRejected;
    if (_y._y === 1) {
      onRejected = _A.onFulfilled;
    } else {
      onRejected = _A.onRejected;
    }
    if (onRejected === null) {
      if (_y._y === 1) {
        resolve(_A.promise, _y._z);
      } else {
        reject(_A.promise, _y._z);
      }
    } else {
      const tmp5 = tryCallOne(onRejected, _y._z);
      if (tmp5 === _A) {
        reject(_A.promise, _y);
      } else {
        resolve(_A.promise, tmp5);
      }
    }
  });
}
function resolve(self, _z) {
  if (_z === self) {
    const _TypeError = TypeError;
    self = this;
    const self2 = this;
    const typeError = new TypeError("A promise cannot be resolved with itself.");
    reject(self, typeError);
  } else {
    if (_z) {
      if (typeof _z === "object") {
        const obj = getThen(_z);
        if (obj === closure_1) {
          reject(self, c0);
        } else {
          if (obj === self.then) {
            if (_z instanceof Promise) {
              self._y = 3;
              self._z = _z;
              finale(self);
            }
          }
          if (typeof obj === "function") {
            doResolve(obj.bind(_z), self);
          }
        }
      }
    }
    self._y = 1;
    self._z = _z;
    finale(self);
  }
}
function reject(_x, _z) {
  _x._y = 2;
  _x._z = _z;
  if (Promise._C) {
    Promise._C(_x, _z);
  }
  finale(_x);
}
function finale(_x) {
  let length;
  if (_x._x === 1) {
    handle(_x, _x._A);
    _x._A = null;
  }
  if (_x._x === 2) {
    let num = 0;
    if (0 < _x._A.length) {
      do {
        let tmp5 = handle(_x, _x._A[num]);
        num = num + 1;
        length = _x._A.length;
      } while (num < length);
    }
    _x._A = null;
  }
}
function Handler(fn, fn2, promise) {
  const self = this;
  let tmp = null;
  if (typeof fn === "function") {
    tmp = fn;
  }
  self.onFulfilled = tmp;
  let tmp2 = null;
  if (typeof fn2 === "function") {
    tmp2 = fn2;
  }
  self.onRejected = tmp2;
  self.promise = promise;
}
function doResolve(self, self2) {
  let tmp;
  let closure_0 = self;
  let c1 = false;
  const tmp2 = c1;
  if (!tmp2) {
    if (tmp === c1) {
      c1 = true;
      reject(self, closure_0);
    }
  }
}
let c0 = null;
let closure_1 = {};
Promise._B = null;
Promise._C = null;
Promise._D = noop;

export default Promise;
