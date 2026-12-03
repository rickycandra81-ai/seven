// Module ID: 227
// Function ID: 3122
// Dependencies: []

// Module 227
let v1;

let tmp = ((arg0) => {
  let closure_0 = arg0;
  function define(exports, __esModule, value) {
    const obj = { value, enumerable: true, configurable: true, writable: true };
    Object.defineProperty(exports, __esModule, obj);
    return exports[__esModule];
  }
  let tmp = define;
  let define2 = define;
  function wrap(arg0, fn, arg2, arg3) {
    let tmp = fn;
    let items = arg3;
    if (!fn) {
      tmp = Generator;
    }
    const obj2 = Object.create(tmp.prototype);
    const tmp4 = Context;
    if (!items) {
      items = [];
    }
    const tmp42 = new tmp4(items);
    const obj = { value: makeInvokeMethod(arg0, arg2, tmp42) };
    fn(obj2, "_invoke", obj);
    return obj2;
  }
  function tryCatch(call, iterator, baseState) {
    try {
      const obj = { type: "normal", arg: call.call(iterator, baseState) };
      return obj;
    } catch (tmp2) {
      return { type: "throw", arg: tmp2 };
    }
  }
  class Generator {
    constructor() {

    }
  }
  class GeneratorFunction {
    constructor() {

    }
  }
  class GeneratorFunctionPrototype {
    constructor() {

    }
  }
  function defineIteratorMethods(prototype) {
    closure_0 = prototype;
    const items = ["next", "throw", "return"];
    const item = items.forEach((item) => {
      closure_0 = item;
      define2(closure_0, item, function(arg0) {
        return this._invoke(closure_0, arg0);
      });
    });
  }
  class AsyncIterator {
    constructor(arg0, arg1) {
      closure_0 = arg0;
      closure_1 = arg1;
      invoke = function invoke(arg0, arg1, arg2, fn) {
        closure_0 = arg2;
        const tmp = tryCatch(closure_0[arg0], closure_0, arg1);
        if (tmp.type === "throw") {
          fn(tmp.arg);
        } else {
          const iter = tmp.arg;
          const value = iter.value;
          if (value) {
            if (typeof value === "object") {
              if (fn.call(value, "__await")) {
                const resolveResult = fn.resolve(value.__await);
                return resolveResult.then((result) => {
                  invoke("next", result, closure_0, closure_1);
                }, (arg0) => {
                  invoke("throw", arg0, closure_0, closure_1);
                });
              }
            }
          }
          const resolveResult1 = fn.resolve(value);
          return resolveResult1.then((value) => {
            iter.value = value;
            closure_0(iter);
          }, (arg0) => invoke("throw", arg0, closure_0, closure_1));
        }
      };
      obj = {
        value: function enqueue(arg0, arg1) {
              let nextPromise;
              closure_0 = arg0;
              let closure_1 = arg1;
              function callInvokeWithMethodAndArg() {
                const tmp = new closure_1((arg0, arg1) => {
                  invoke(closure_1_0, closure_1_1, arg0, arg1);
                });
                return tmp;
              }
              let tmp = nextPromise;
              if (tmp) {
                nextPromise = nextPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg);
              } else {
                nextPromise = callInvokeWithMethodAndArg();
              }
              return nextPromise;
            }
      };
      tmp = f3151(this, "_invoke", obj);
      return;
    }
  }
  function makeInvokeMethod(arg0, arg1, arg2) {
    closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    closure_3 = suspendedStart;
    return function invoke(method, arg) {
      let tmp24;
      if (closure_3 === executing) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Generator is already running");
        throw error;
      } else if (closure_3 === completed) {
        if (method === "throw") {
          throw arg;
        } else {
          return doneResult();
        }
      } else {
        closure_2.method = method;
        closure_2.arg = arg;
        while (true) {
          let delegate = closure_2.delegate;
          let tmp2 = tmp24;
          if (delegate) {
            let tmp5 = maybeInvokeDelegate(delegate, closure_2);
            tmp2 = tmp5;
            if (tmp2) {
              tmp24 = tmp5;
              if (tmp5 === closure_1_9) {
                continue;
              } else {
                return tmp5;
              }
            }
          }
          if (closure_2.method === "next") {
            arg = closure_2.arg;
            closure_2._sent = arg;
            closure_2.sent = arg;
          } else if (closure_2.method === "throw") {
            if (closure_3 === suspendedStart) {
              break;
            } else {
              let dispatchExceptionResult = closure_2.dispatchException(closure_2.arg);
            }
          } else if (closure_2.method === "return") {
            let abruptResult = closure_2.abrupt("return", closure_2.arg);
          }
          closure_3 = executing;
          let tmp23 = tryCatch(closure_0, closure_1, closure_2);
          if (tmp23.type === "normal") {
            closure_3 = closure_2.done ? completed : suspendedYield;
            tmp24 = tmp2;
            if (tmp23.arg === closure_1_9) {
              continue;
            } else {
              let obj = { value: tmp23.arg, done: closure_2.done };
              return obj;
            }
          } else {
            tmp24 = tmp2;
            if (tmp23.type !== "throw") {
              continue;
            } else {
              closure_3 = completed;
              closure_2.method = "throw";
              closure_2.arg = tmp23.arg;
              tmp24 = tmp2;
              continue;
            }
            continue;
          }
          continue;
        }
        closure_3 = completed;
        throw closure_2.arg;
      }
    };
  }
  function maybeInvokeDelegate(iterator, method) {
    method = method.method;
    if (iterator.iterator[method] === undefined) {
      method.delegate = null;
      if (method === "throw") {
        if (iterator.iterator.return) {
          method.method = "return";
          method.arg = undefined;
          maybeInvokeDelegate(iterator, method);
          if (method.method === "throw") {
            return closure_9;
          }
        }
      }
      if (method !== "return") {
        method.method = "throw";
        const _TypeError2 = TypeError;
        const prototype2 = TypeError.prototype;
        const self3 = this;
        const self4 = this;
        const typeError = new TypeError("The iterator does not provide a '" + method + "' method");
        method.arg = typeError;
      }
      return closure_9;
    } else {
      const tmp20 = tryCatch(iterator.iterator[method], iterator.iterator, method.arg);
      if (tmp20.type === "throw") {
        method.method = "throw";
        method.arg = tmp20.arg;
        method.delegate = null;
        return closure_9;
      } else if (tmp20.arg) {
        if (tmp20.arg.done) {
          method[iterator.resultName] = tmp20.arg.value;
          method.next = iterator.nextLoc;
          if (method.method !== "return") {
            method.method = "next";
            method.arg = undefined;
          }
          method.delegate = null;
          return closure_9;
        } else {
          return tmp20.arg;
        }
      } else {
        method.method = "throw";
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError1 = new TypeError("iterator result is not an object");
        method.arg = typeError1;
        method.delegate = null;
        return closure_9;
      }
    }
  }
  function pushTryEntry(tryLoc) {
    const obj = { tryLoc: tryLoc[0] };
    if (1 in tryLoc) {
      obj.catchLoc = tryLoc[1];
    }
    if (2 in tryLoc) {
      obj.finallyLoc = tryLoc[2];
      obj.afterLoc = tryLoc[3];
    }
    const tryEntries = this.tryEntries;
    tryEntries.push(obj);
  }
  function resetTryEntry(completion) {
    const tmp = completion.completion || {};
    tmp.type = "normal";
    delete tmp.arg;
    completion.completion = tmp;
  }
  class Context {
    constructor(arr) {
      const items = [{ tryLoc: "root" }];
      this.tryEntries = items;
      const item = arr.forEach(pushTryEntry, this);
      this.reset(true);
    }
  }
  let tmp2 = Context;
  function values(next) {
    if (next) {
      if (next[closure_3]) {
        return next[closure_3].call(next);
      } else if (typeof next.next === "function") {
        return next;
      } else {
        const _isNaN = isNaN;
        if (!isNaN(next.length)) {
          let c1 = -1;
          next = function next() {
            const sum = v1 + 1;
            v1 = sum;
            if (sum < next.length) {
              while (!v1.call(next, v1)) {
                let sum1 = v1 + 1;
                v1 = sum1;
              }
              next.value = next[v1];
              next.done = false;
              return next;
            }
            next.value = undefined;
            next.done = true;
            return next;
          };
          next.next = next;
          return next;
        }
      }
    }
    return { next: doneResult };
  }
  function doneResult() {
    return { value: undefined, done: true };
  }
  const hasOwnProperty = prototype.hasOwnProperty;
  let obj = hasOwnProperty;
  const fn = Object.defineProperty || ((arg0, arg1, value) => {
    arg0[arg1] = value.value;
  });
  let tmp3 = fn;
  let tmp4 = typeof Symbol === "function" ? Symbol : {};
  let tmp5 = tmp4.iterator || "@@iterator";
  let tmp6 = tmp5;
  let closure_3 = tmp5;
  let tmp7 = tmp4.asyncIterator || "@@asyncIterator";
  const toStringTag = tmp4.toStringTag;
  const str = toStringTag || "@@toStringTag";
  try {
    let tmp8 = tmp;
    tmp({}, "");
    let tmp10 = arg0;
    arg0.wrap = wrap;
    const suspendedStart = "suspendedStart";
    let str4 = "suspendedYield";
    const suspendedYield = "suspendedYield";
    const executing = "executing";
    const completed = "completed";
    let closure_9 = {};
    let obj2 = {};
    let tmp11 = obj2;
    let tmp12 = tmp;
    let tmp13 = tmp5;
    tmp(obj2, tmp6, function() {
      return this;
    });
    let _Object = Object;
    class Generator {
      constructor() {

      }
    }
    let tmp17 = tmp15;
    class GeneratorFunction {
      constructor() {

      }
    }
    let tmp18 = tmp17;
    if (tmp18) {
      let tmp19 = tmp17;
      if (tmp18 !== prototype) {
        let tmp20 = hasOwnProperty;
        let tmp21 = tmp17;
        let tmp22 = tmp5;
        if (obj.call(tmp18, tmp6)) {
          tmp11 = tmp17;
        }
      }
    }
    class GeneratorFunctionPrototype {
      constructor() {

      }
    }
    const obj3 = Object.create(tmp11);
    Generator.prototype = obj3;
    GeneratorFunctionPrototype.prototype = obj3;
    class AsyncIterator {
      constructor(arg0, arg1) {
        closure_0 = arg0;
        closure_1 = arg1;
        invoke = function invoke(arg0, arg1, arg2, fn) {
          closure_0 = arg2;
          const tmp = tryCatch(closure_0[arg0], closure_0, arg1);
          if (tmp.type === "throw") {
            fn(tmp.arg);
          } else {
            const iter = tmp.arg;
            const value = iter.value;
            if (value) {
              if (typeof value === "object") {
                if (fn.call(value, "__await")) {
                  const resolveResult = fn.resolve(value.__await);
                  return resolveResult.then((result) => {
                    invoke("next", result, closure_0, closure_1);
                  }, (arg0) => {
                    invoke("throw", arg0, closure_0, closure_1);
                  });
                }
              }
            }
            const resolveResult1 = fn.resolve(value);
            return resolveResult1.then((value) => {
              iter.value = value;
              closure_0(iter);
            }, (arg0) => invoke("throw", arg0, closure_0, closure_1));
          }
        };
        obj = {
          value: function enqueue(arg0, arg1) {
                  let nextPromise;
                  closure_0 = arg0;
                  let closure_1 = arg1;
                  function callInvokeWithMethodAndArg() {
                    const tmp = new closure_1((arg0, arg1) => {
                      invoke(closure_1_0, closure_1_1, arg0, arg1);
                    });
                    return tmp;
                  }
                  let tmp = nextPromise;
                  if (tmp) {
                    nextPromise = nextPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg);
                  } else {
                    nextPromise = callInvokeWithMethodAndArg();
                  }
                  return nextPromise;
                }
        };
        tmp = f3151(this, "_invoke", obj);
        return;
      }
    }
    GeneratorFunction.prototype = GeneratorFunctionPrototype;
    let tmp24 = fn;
    let flag = true;
    const obj4 = { value: GeneratorFunctionPrototype, configurable: true };
    class Context {
      constructor(arr) {
        const items = [{ tryLoc: "root" }];
        this.tryEntries = items;
        const item = arr.forEach(pushTryEntry, this);
        this.reset(true);
      }
    }
    tmp3(obj3, "constructor", obj4);
    const obj5 = { value: GeneratorFunction, configurable: true };
    tmp3(GeneratorFunctionPrototype, "constructor", obj5);
    GeneratorFunction.displayName = tmp(GeneratorFunctionPrototype, str, "GeneratorFunction");
    arg0.isGeneratorFunction = (fn) => {
      let flag = false;
      if (typeof fn === "function" && fn.constructor) {
        let tmp3 = tmp === GeneratorFunction;
        if (!tmp3) {
          tmp3 = ((typeof fn === "function" && fn.constructor).displayName || (typeof fn === "function" && fn.constructor).name) === "GeneratorFunction";
        }
        flag = tmp3;
      }
      return flag;
    };
    arg0.mark = (arg0) => {
      if (Object.setPrototypeOf) {
        const _Object = Object;
        Object.setPrototypeOf(arg0, GeneratorFunctionPrototype);
      } else {
        arg0.__proto__ = GeneratorFunctionPrototype;
        define2(arg0, "GeneratorFunction", "GeneratorFunction");
      }
      arg0.prototype = Object.create(closure_10);
      return arg0;
    };
    arg0.awrap = (__await) => ({ __await });
    const result = defineIteratorMethods(AsyncIterator.prototype);
    let tmp28 = tmp7;
    tmp(AsyncIterator.prototype, tmp7, function() {
      return this;
    });
    arg0.AsyncIterator = AsyncIterator;
    arg0.async = (arg0, fn, arg2, arg3, arg4) => {
      let _Promise = arg4;
      if (arg4 === undefined) {
        _Promise = Promise;
      }
      const iter = new AsyncIterator(wrap(arg0, fn, arg2, arg3), _Promise);
      let nextPromise = iter;
      if (!iter.isGeneratorFunction(fn)) {
        let nextResult = iter.next();
        nextPromise = nextResult.then((done) => {
          let nextResult;
          if (done.done) {
            nextResult = done.value;
          } else {
            nextResult = iter.next();
          }
          return nextResult;
        });
      }
      return nextPromise;
    };
    const result1 = defineIteratorMethods(obj3);
    tmp(obj3, str, "Generator");
    tmp(obj3, tmp6, function() {
      return this;
    });
    tmp(obj3, "toString", () => "[object Generator]");
    arg0.keys = (arg0) => {
      const ObjectResult = Object(arg0);
      closure_0 = ObjectResult;
      const items = [];
      for (const key10008 in ObjectResult) {
        let arr = items.push(key10008);
        continue;
      }
      const reversed = items.reverse();
      function next() {
        if (items.length) {
          const arr = items.pop();
          while (!(arr in closure_0)) {}
          next.value = arr;
          next.done = false;
          return next;
        }
        next.done = true;
        return next;
      }
      return next;
    };
    arg0.values = values;
    const obj10 = {
      constructor: tmp2,
      reset(arg0) {
          const self = this;
          this.prev = 0;
          this.next = 0;
          this._sent = undefined;
          this.sent = undefined;
          this.done = false;
          this.delegate = null;
          this.method = "next";
          this.arg = undefined;
          const tryEntries = this.tryEntries;
          const item = tryEntries.forEach(resetTryEntry);
          const tmp2 = arg0;
          if (!tmp2) {
            for (const key10016 in self) {
              if (key10016.charAt(0) !== "t") {
                continue;
              } else {
                if (!hasOwnProperty.call(self, key10016)) {
                  continue;
                } else {
                  let _isNaN = isNaN;
                  if (isNaN(+key10016.slice(1))) {
                    continue;
                  } else {
                    self[key10016] = undefined;
                    continue;
                  }
                  continue;
                }
                continue;
              }
              continue;
            }
          }
        },
      stop() {
          this.done = true;
          const completion = this.tryEntries[0].completion;
          if (completion.type === "throw") {
            throw completion.arg;
          } else {
            return tmp.rval;
          }
        },
      dispatchException(arg) {
          let tmp2;
          let tmp3;
          const self = this;
          function handle(catchLoc, arg1) {
            completion.type = "throw";
            completion.arg = arg;
            self.next = catchLoc;
            if (arg1) {
              self.method = "next";
              self.arg = undefined;
            }
            return arg1;
          }
          if (this.done) {
            throw arg;
          } else {
            let diff = self.tryEntries.length - 1;
            if (diff >= 0) {
              const completion = tmp4.completion;
              let tmp6 = tmp2;
              let tmp7 = tmp3;
              while (self.tryEntries[diff].tryLoc !== "root") {
                if (tmp4.tryLoc <= self.prev) {
                  let callResult = self.call(tmp4, "catchLoc");
                  let callResult1 = self.call(tmp4, "finallyLoc");
                  if (callResult) {
                    if (callResult1) {
                      if (self.prev < tmp4.catchLoc) {
                        let flag2 = true;
                        return handle(tmp4.catchLoc, true);
                      } else {
                        tmp6 = callResult;
                        tmp7 = callResult1;
                        if (self.prev < tmp4.finallyLoc) {
                          return handle(tmp4.finallyLoc);
                        }
                      }
                    }
                  }
                  if (callResult) {
                    tmp6 = callResult;
                    tmp7 = callResult1;
                    if (self.prev < tmp4.catchLoc) {
                      let flag = true;
                      return handle(tmp4.catchLoc, true);
                    }
                  } else if (callResult1) {
                    tmp6 = callResult;
                    tmp7 = callResult1;
                    if (self.prev < tmp4.finallyLoc) {
                      return handle(tmp4.finallyLoc);
                    }
                  } else {
                    let tmp8 = globalThis;
                    let _Error = Error;
                    let self2 = this;
                    let str4 = "try statement without catch or finally";
                    let self3 = this;
                    let error = new Error("try statement without catch or finally");
                    throw error;
                  }
                }
                diff = diff - 1;
                tmp2 = tmp6;
                tmp3 = tmp7;
              }
              return handle("end");
            }
          }
        },
      abrupt(type, arg) {
          const self = this;
          let diff = this.tryEntries.length - 1;
          let tmp2;
          if (diff >= 0) {
            while (true) {
              let tmp3 = self.tryEntries[diff];
              if (tmp3.tryLoc <= self.prev) {
                if (hasOwnProperty.call(tmp3, "finallyLoc")) {
                  tmp2 = tmp3;
                  if (self.prev < tmp3.finallyLoc) {
                    break;
                  }
                }
                break;
              }
              diff = diff - 1;
              if (diff < 0) {
                break;
              }
            }
          }
          let tmp6 = tmp2;
          if (tmp6) {
            if (type === "break") {
              tmp6 = tmp2;
              if (tmp2.tryLoc <= arg) {
                tmp6 = tmp2;
                if (arg <= tmp2.finallyLoc) {
                  tmp6 = null;
                }
              }
            } else {
              tmp6 = tmp2;
            }
          }
          const tmp7 = tmp6 ? tmp6.completion : {};
          tmp7.type = type;
          tmp7.arg = arg;
          if (tmp6) {
            self.method = "next";
            self.next = tmp6.finallyLoc;
            return closure_9;
          } else {
            return self.complete(tmp7);
          }
        },
      complete(completion, afterLoc) {
          const self = this;
          if (completion.type === "throw") {
            throw completion.arg;
          } else {
            if (completion.type !== "break") {
              if (completion.type !== "continue") {
                if (completion.type === "return") {
                  const arg = completion.arg;
                  self.arg = arg;
                  self.rval = arg;
                  self.method = "return";
                  self.next = "end";
                } else if (completion.type === "normal") {
                  if (afterLoc) {
                    self.next = afterLoc;
                  }
                }
              }
              return closure_9;
            }
            self.next = completion.arg;
          }
        },
      finish(arg0) {
          const self = this;
          let diff = this.tryEntries.length - 1;
          if (diff >= 0) {
            while (self.tryEntries[diff].finallyLoc !== arg0) {
              diff = diff - 1;
            }
            self.complete(self.tryEntries[diff].completion, self.tryEntries[diff].afterLoc);
            resetTryEntry(self.tryEntries[diff]);
            return closure_9;
          }
        },
      catch: function(arg0) {
          let diff = this.tryEntries.length - 1;
          if (diff >= 0) {
            while (this.tryEntries[diff].tryLoc !== arg0) {
              diff = diff - 1;
            }
            const completion = tmp2.completion;
            let arg;
            if (completion.type === "throw") {
              arg = completion.arg;
              resetTryEntry(this.tryEntries[diff]);
            }
            return arg;
          }
          const error = new Error("illegal catch attempt");
          throw error;
        },
      delegateYield(arg0, resultName, nextLoc) {
          this.delegate = { iterator: values(arg0), resultName, nextLoc };
          ({ iterator: values(arg0), resultName, nextLoc });
          if (this.method === "next") {
            this.arg = undefined;
          }
          return closure_9;
        }
    };
    tmp2.prototype = obj10;
    return arg0;
  } catch (err) {
    define2 = function define(arg0, arg1, arg2) {
      arg0[arg1] = arg2;
      return arg2;
    };
    tmp = define2;
  }
})(typeof module === "object" ? module.exports : {});
try {
  let tmp2 = tmp;
  let tmp3 = globalThis;
  globalThis.regeneratorRuntime = tmp;
} catch (err) {
  let tmp4 = globalThis;
  const _globalThis = globalThis;
  if (typeof globalThis === "object") {
    const _globalThis2 = globalThis;
    globalThis.regeneratorRuntime = tmp;
  } else {
    const _Function = Function;
    let str = "r";
    const str2 = "regeneratorRuntime = r";
    let tmp5 = tmp;
    let tmp6 = Function("r", "regeneratorRuntime = r")(tmp);
  }
}
