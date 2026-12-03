// Module ID: 44
// Function ID: 1051
// Dependencies: [8, 9, 38, 28, 29, 45]

// Module 44
import _classCallCheck from "_classCallCheck" /* 8 */;
import _createClass from "_createClass" /* 9 */;
import _slicedToArray from "_slicedToArray" /* 38 */;
import any from "any" /* 28 */;
import module_29 from "module_29" /* 29 */;
import implementation_mod from "module_45" /* 45 */;

let closure_6;
let closure_7;
let closure_1 = _classCallCheck.default;
let closure_2 = _createClass.default;
let closure_3 = _slicedToArray.default;
({ implSymbol: closure_6, ctorRegistrySymbol: closure_7 } = module_29);
let obj = {
  value: function next() {
    let index;
    let kind;
    let tmp6;
    let tmp7;
    ({ kind, index } = this[module_29.iterInternalSymbol]);
    const arr = Array.from(this[module_29.iterInternalSymbol].target[closure_6]);
    if (index >= arr.length) {
      return { value: undefined, done: true };
    } else {
      let tmp2;
      this[module_29.iterInternalSymbol].index = index + 1;
      [tmp6, tmp7] = closure_3(arr[index].map(module_29.tryWrapperForImpl), 2);
      closure_3(arr[index].map(module_29.tryWrapperForImpl), 2);
      if ("key" === kind) {
        tmp2 = tmp6;
      } else if ("value" === kind) {
        tmp2 = tmp7;
      } else if ("key+value" === kind) {
        const items = [tmp6, tmp7];
        tmp2 = items;
      }
      return { value: tmp2, done: false };
    }
  },
  writable: true,
  enumerable: true,
  configurable: true
};
let closure_8 = Object.create(module_29.IteratorPrototype, { next: obj, [Symbol.toStringTag]: { value: "URLSearchParams Iterator", configurable: true } });
let obj2 = {
  _mixedIntoPredicates: [],
  is(arr) {
    const tmp = arr;
    if (tmp) {
      if (module_29.hasOwn(arr, closure_6)) {
        if (arr[closure_6] instanceof implementation.implementation) {
          return true;
        }
      }
      const _mixedIntoPredicates = module.exports._mixedIntoPredicates;
      for (const item10019 of _mixedIntoPredicates) {
        if (item10019(arr)) {
          obj.return();
          let flag = true;
          return true;
        }
      }
    }
    return false;
  },
  isImpl(searchParams) {
    if (searchParams) {
      if (searchParams instanceof implementation.implementation) {
        return true;
      } else {
        const wrapperForImplResult = module_29.wrapperForImpl(searchParams);
        const _mixedIntoPredicates = module.exports._mixedIntoPredicates;
        for (const item10014 of _mixedIntoPredicates) {
          if (item10014(wrapperForImplResult)) {
            obj.return();
            let flag = true;
            return true;
          }
        }
      }
    }
    return false;
  },
  convert(arg0) {
    if (arguments.length > 1) {
      const context = {}.context;
      let str = "The provided value";
      if (context !== undefined) {
        str = context;
      }
      const _exports = module.exports;
      if (_exports.is(arg0)) {
        return module_29.implForWrapper(arg0);
      } else {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("" + str + " is not of type 'URLSearchParams'.");
        throw typeError;
      }
    }
  },
  createDefaultIterator(self, key) {
    obj2 = Object.create(closure_8);
    const obj = { target: self, kind: key, index: 0 };
    Object.defineProperty(obj2, module_29.iterInternalSymbol, { value: obj, configurable: true });
    return obj2;
  },
  create(arg0, arg1, arg2) {
    if (arg0[closure_7] === undefined) {
      const _Error2 = Error;
      const prototype2 = Error.prototype;
      const self3 = this;
      const self4 = this;
      const error = new Error("Internal error: invalid global object");
      throw error;
    } else {
      const _URLSearchParams = arg0[closure_7].URLSearchParams;
      if (_URLSearchParams === undefined) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error1 = new Error("Internal error: constructor URLSearchParams is not installed on the passed global object");
        throw error1;
      } else {
        const _Object = Object;
        return obj2.setup(Object.create(_URLSearchParams.prototype), arg0, arg1, arg2);
      }
    }
  },
  createImpl(arg0, arg1, arg2) {
    return module_29.implForWrapper(obj2.create(arg0, arg1, arg2));
  },
  _internalSetup(arg0) {

  },
  setup(wrapper, arg1) {
    let implementation1;
    if (arguments.length > 2) {
      let items;
      if (arguments[2] !== undefined) {
        items = arguments[2];
      }
      if (arguments.length > 3) {
        let obj;
        if (arguments[3] !== undefined) {
          obj = arguments[3];
        }
        obj.wrapper = wrapper;
        obj2._internalSetup(wrapper);
        const _Object = Object;
        obj2 = { value: implementation1, configurable: true };
        implementation = implementation.implementation;
        const prototype = implementation.prototype;
        const self = this;
        const self2 = this;
        implementation1 = new implementation(arg1, items, obj);
        defineProperty(wrapper, closure_6, obj2);
        wrapper[closure_6][module_29.wrapperSymbol] = wrapper;
        if (implementation.init) {
          implementation.init(wrapper[closure_6], obj);
        }
        return wrapper;
      }
      obj = {};
    }
    items = [];
  },
  install(exports) {
    let closure_0 = exports;
    const tmp = (() => {
      let _URLSearchParams;
      class URLSearchParams {
        constructor() {
          let str;
          closure_2_1(this, URLSearchParams);
          const items = [];
          const first = arguments[0];
          if (first !== undefined) {
            if (module_29.isObject(first)) {
              const _Symbol = Symbol;
              if (first[Symbol.iterator] !== undefined) {
                if (module_29.isObject(first)) {
                  const items1 = [];
                  const iter2 = first[Symbol.iterator]();
                  const nextResult = iter2.next();
                  while (iter2 !== undefined) {
                    if (module_29.isObject(nextResult)) {
                      let items2 = [];
                      for (const item10106 of nextResult) {
                        obj2 = { context: "Failed to construct 'URLSearchParams': parameter 1 sequence's element's element" };
                        let arr = items2.push(any.USVString(item10106, obj2));
                        continue;
                      }
                      let arr2 = items1.push(items2);
                      continue;
                    } else {
                      let _TypeError3 = TypeError;
                      let prototype3 = TypeError.prototype;
                      let self5 = this;
                      let str8 = "Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object.";
                      let self6 = this;
                      let typeError = new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object.");
                      throw typeError;
                    }
                  }
                  str = items1;
                } else {
                  const _TypeError2 = TypeError;
                  const prototype2 = TypeError.prototype;
                  const self3 = this;
                  const self4 = this;
                  const typeError1 = new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence is not an iterable object.");
                  throw typeError1;
                }
              } else if (module_29.isObject(first)) {
                const _Object = Object;
                const obj3 = Object.create(null);
                const _Reflect = Reflect;
                const ownKeysResult = Reflect.ownKeys(first);
                const iter = ownKeysResult[Symbol.iterator]();
                const nextResult1 = iter.next();
                while (iter !== undefined) {
                  let tmp19 = nextResult1;
                  let _Object2 = Object;
                  let ownPropertyDescriptor = Object.getOwnPropertyDescriptor(tmp3, nextResult1);
                  if (ownPropertyDescriptor) {
                    if (tmp22.enumerable) {
                      let obj4 = { context: "Failed to construct 'URLSearchParams': parameter 1 record's key" };
                      let obj8 = { context: "Failed to construct 'URLSearchParams': parameter 1 record's value" };
                      let USVStringResult = any.USVString(tmp19, obj4);
                      obj3[USVStringResult] = any.USVString(tmp3[tmp19], obj8);
                    }
                  }
                  continue;
                }
                str = obj3;
              } else {
                const _TypeError = TypeError;
                const self = this;
                const self2 = this;
                const typeError2 = new TypeError("Failed to construct 'URLSearchParams': parameter 1 record is not an object.");
                throw typeError2;
              }
            } else {
              const obj = { context: "Failed to construct 'URLSearchParams': parameter 1" };
              str = any.USVString(tmp3, obj);
            }
          } else {
            str = "";
          }
          items.push(str);
          return closure_2_9.setup(Object.create(this.constructor.prototype), URLSearchParams, items);
        }
      }
      const entry = {
        key: "append",
        value: function append(arg0, arg1) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 2) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'append' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                obj2 = { context: "Failed to execute 'append' on 'URLSearchParams': parameter 2" };
                items.push(any.USVString(arguments[1], obj2));
                const append = tmp11.append;
                const items1 = [];
                HermesBuiltin.arraySpread(items1, items, 0);
                return HermesBuiltin.apply(append, items1, self[closure_2_6]);
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      let items = [entry, , , , , , , , , , , ];
      const entry1 = {
        key: "delete",
        value: function _delete(arg0) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 1) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                const _delete = tmp7.delete;
                const items1 = [];
                HermesBuiltin.arraySpread(items1, items, 0);
                return HermesBuiltin.apply(_delete, items1, self[closure_2_6]);
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      items[1] = entry1;
      const entry2 = {
        key: "get",
        value: function get(arg0) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 1) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'get' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                const get = tmp7.get;
                const items1 = [];
                HermesBuiltin.arraySpread(items1, items, 0);
                return HermesBuiltin.apply(get, items1, self[closure_2_6]);
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      items[2] = entry2;
      const entry3 = {
        key: "getAll",
        value: function getAll(arg0) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 1) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                const getAll = tmp8.getAll;
                const items1 = [];
                const tryWrapperForImpl = module_29.tryWrapperForImpl;
                HermesBuiltin.arraySpread(items1, items, 0);
                return tryWrapperForImpl(HermesBuiltin.apply(getAll, items1, self[closure_2_6]));
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      items[3] = entry3;
      const entry4 = {
        key: "has",
        value: function has(arg0) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 1) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'has' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                const has = tmp7.has;
                const items1 = [];
                HermesBuiltin.arraySpread(items1, items, 0);
                return HermesBuiltin.apply(has, items1, self[closure_2_6]);
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      items[4] = entry4;
      const entry5 = {
        key: "set",
        value: function set(arg0, arg1) {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 2) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only " + arguments.length + " present.");
                throw typeError;
              } else {
                const items = [];
                const obj = { context: "Failed to execute 'set' on 'URLSearchParams': parameter 1" };
                items.push(any.USVString(arguments[0], obj));
                obj2 = { context: "Failed to execute 'set' on 'URLSearchParams': parameter 2" };
                items.push(any.USVString(arguments[1], obj2));
                const items1 = [];
                HermesBuiltin.arraySpread(items1, items, 0);
                return HermesBuiltin.apply(self[closure_2_6].set, items1, self[closure_2_6]);
              }
            }
          }
          const typeError1 = new TypeError("Illegal invocation");
          throw typeError1;
        }
      };
      items[5] = entry5;
      const entry6 = {
        key: "sort",
        value: function sort() {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              const obj = self[closure_2_6];
              return obj.sort();
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[6] = entry6;
      const entry7 = {
        key: "toString",
        value: function toString() {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              const str = self[closure_2_6];
              return str.toString();
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[7] = entry7;
      const entry8 = {
        key: "keys",
        value: function keys() {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              const _exports2 = _URLSearchParams.exports;
              return _exports2.createDefaultIterator(self, "key");
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[8] = entry8;
      const entry9 = {
        key: "values",
        value: function values() {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              const _exports2 = _URLSearchParams.exports;
              return _exports2.createDefaultIterator(self, "value");
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[9] = entry9;
      const entry10 = {
        key: "entries",
        value: function entries() {
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              const _exports2 = _URLSearchParams.exports;
              return _exports2.createDefaultIterator(self, "key+value");
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[10] = entry10;
      const entry11 = {
        key: "forEach",
        value: function forEach(call) {
          let length;
          const self = this;
          if (self) {
            const _exports = _URLSearchParams.exports;
            if (_exports.is(self)) {
              if (arguments.length < 1) {
                const _TypeError2 = TypeError;
                const prototype2 = TypeError.prototype;
                const self4 = this;
                const self5 = this;
                const typeError = new TypeError("Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present.");
                throw typeError;
              } else if (typeof call !== "function") {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError1 = new TypeError("Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1 is not a function.");
                throw typeError1;
              } else {
                const tmp18 = arguments[1];
                const _Array2 = Array;
                const arr2 = Array.from(self[closure_2_6]);
                let tmp11 = arr2;
                let num2 = 0;
                if (0 < arr2.length) {
                  do {
                    let arr = tmp11[num2];
                    let tmp5 = closure_2_3(arr.map(module_29.tryWrapperForImpl), 2);
                    let callResult = call.call(tmp18, tmp5[1], tmp5[0], self);
                    let _Array = Array;
                    let arr3 = Array.from(self[closure_2_6]);
                    num2 = num2 + 1;
                    tmp11 = arr3;
                    length = arr3.length;
                  } while (num2 < length);
                }
              }
            }
          }
          const typeError2 = new TypeError("Illegal invocation");
          throw typeError2;
        }
      };
      items[11] = entry11;
      return closure_1_2(URLSearchParams, items);
    })();
    let obj = { value: tmp.prototype.entries, configurable: true, writable: true };
    Object.defineProperties(tmp.prototype, { append: { enumerable: true }, delete: { enumerable: true }, get: { enumerable: true }, getAll: { enumerable: true }, has: { enumerable: true }, set: { enumerable: true }, sort: { enumerable: true }, toString: { enumerable: true }, keys: { enumerable: true }, values: { enumerable: true }, entries: { enumerable: true }, forEach: { enumerable: true }, [Symbol.toStringTag]: { value: "URLSearchParams", configurable: true }, [Symbol.iterator]: obj });
    if (exports[closure_7] === undefined) {
      let tmp3 = closure_7;
      let _Object = Object;
      let tmp4 = null;
      exports[closure_7] = Object.create(null);
    }
    exports[closure_7].URLSearchParams = tmp;
    obj2 = { configurable: true, writable: true, value: tmp };
    Object.defineProperty(exports, "URLSearchParams", obj2);
  }
};
let implementation = implementation_mod;

export default obj2;
