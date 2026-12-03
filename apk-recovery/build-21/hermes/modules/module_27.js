// Module ID: 27
// Function ID: 724
// Dependencies: [8, 9, 28, 29, 30]

// Module 27
import _classCallCheck from "_classCallCheck" /* 8 */;
import _createClass from "_createClass" /* 9 */;
import any from "any" /* 28 */;
import module_29 from "module_29" /* 29 */;
import implementation_mod from "implementation" /* 30 */;

let _exports;

let closure_5;
let closure_6;
let closure_1 = _classCallCheck.default;
let closure_2 = _createClass.default;
({ implSymbol: closure_5, ctorRegistrySymbol: closure_6 } = module_29);
exports = {
  _mixedIntoPredicates: [],
  is(arr) {
    const tmp = arr;
    if (tmp) {
      if (module_29.hasOwn(arr, closure_5)) {
        if (arr[closure_5] instanceof implementation.implementation) {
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
      _exports = module.exports;
      if (_exports.is(arg0)) {
        return module_29.implForWrapper(arg0);
      } else {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("" + str + " is not of type 'URL'.");
        throw typeError;
      }
    }
  },
  create(arg0, arg1, arg2) {
    if (arg0[closure_6] === undefined) {
      const _Error2 = Error;
      const prototype2 = Error.prototype;
      const self3 = this;
      const self4 = this;
      const error = new Error("Internal error: invalid global object");
      throw error;
    } else {
      const _URL = arg0[closure_6].URL;
      if (_URL === undefined) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error1 = new Error("Internal error: constructor URL is not installed on the passed global object");
        throw error1;
      } else {
        const _Object = Object;
        return obj.setup(Object.create(_URL.prototype), arg0, arg1, arg2);
      }
    }
  },
  createImpl(arg0, arg1, arg2) {
    return module_29.implForWrapper(obj.create(arg0, arg1, arg2));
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
        obj._internalSetup(wrapper);
        const _Object = Object;
        implementation = implementation.implementation;
        const prototype = implementation.prototype;
        const self = this;
        const self2 = this;
        const obj2 = { value: implementation1, configurable: true };
        implementation1 = new implementation(arg1, items, obj);
        defineProperty(wrapper, closure_5, obj2);
        wrapper[closure_5][module_29.wrapperSymbol] = wrapper;
        if (implementation.init) {
          implementation.init(wrapper[closure_5], obj);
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
      let _URL;
      class URL {
        constructor(arg0) {
          closure_2_1(this, URL);
          if (arguments.length < 1) {
            const _TypeError = TypeError;
            const self = this;
            const self2 = this;
            const typeError = new TypeError("Failed to construct 'URL': 1 argument required, but only " + arguments.length + " present.");
            throw typeError;
          } else {
            const items = [];
            const obj2 = { context: "Failed to construct 'URL': parameter 1" };
            items.push(any.USVString(arguments[0], obj2));
            const tmp13 = arguments[1];
            let USVStringResult = tmp13;
            if (tmp13 !== undefined) {
              const obj = { context: "Failed to construct 'URL': parameter 2" };
              USVStringResult = any.USVString(tmp13, obj);
            }
            items.push(USVStringResult);
            const _Object = Object;
            return exports.setup(Object.create(this.constructor.prototype), URL, items);
          }
        }
      }
      const entry = {
        key: "toJSON",
        value: function toJSON() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = self[closure_2_5];
              return obj.toJSON();
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      let items = [entry, , , , , , , , , , , , , ];
      let obj = {
        key: "href",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].href;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'href' property on 'URL': The provided value" };
              self[closure_2_5].href = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[1] = obj;
      const entry1 = {
        key: "toString",
        value: function toString() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].href;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[2] = entry1;
      let obj2 = {
        key: "origin",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].origin;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[3] = obj2;
      const obj3 = {
        key: "protocol",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].protocol;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'protocol' property on 'URL': The provided value" };
              self[closure_2_5].protocol = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[4] = obj3;
      const obj4 = {
        key: "username",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].username;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'username' property on 'URL': The provided value" };
              self[closure_2_5].username = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[5] = obj4;
      const obj5 = {
        key: "password",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].password;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'password' property on 'URL': The provided value" };
              self[closure_2_5].password = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[6] = obj5;
      const obj6 = {
        key: "host",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].host;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'host' property on 'URL': The provided value" };
              self[closure_2_5].host = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[7] = obj6;
      const obj7 = {
        key: "hostname",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].hostname;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'hostname' property on 'URL': The provided value" };
              self[closure_2_5].hostname = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[8] = obj7;
      const obj8 = {
        key: "port",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].port;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'port' property on 'URL': The provided value" };
              self[closure_2_5].port = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[9] = obj8;
      const obj9 = {
        key: "pathname",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].pathname;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'pathname' property on 'URL': The provided value" };
              self[closure_2_5].pathname = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[10] = obj9;
      const obj10 = {
        key: "search",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].search;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'search' property on 'URL': The provided value" };
              self[closure_2_5].search = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[11] = obj10;
      const obj11 = {
        key: "searchParams",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return module_29.getSameObject(self, "searchParams", () => module_29.tryWrapperForImpl(self[closure_3_5].searchParams));
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[12] = obj11;
      const obj12 = {
        key: "hash",
        get() {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              return self[closure_2_5].hash;
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        },
        set(arg0) {
          const self = this;
          if (self) {
            _exports = _URL.exports;
            if (_exports.is(self)) {
              const obj = { context: "Failed to set the 'hash' property on 'URL': The provided value" };
              self[closure_2_5].hash = any.USVString(arg0, obj);
            }
          }
          const typeError = new TypeError("Illegal invocation");
          throw typeError;
        }
      };
      items[13] = obj12;
      return closure_1_2(URL, items);
    })();
    Object.defineProperties(tmp.prototype, { toJSON: { enumerable: true }, href: { enumerable: true }, toString: { enumerable: true }, origin: { enumerable: true }, protocol: { enumerable: true }, username: { enumerable: true }, password: { enumerable: true }, host: { enumerable: true }, hostname: { enumerable: true }, port: { enumerable: true }, pathname: { enumerable: true }, search: { enumerable: true }, searchParams: { enumerable: true }, hash: { enumerable: true }, [Symbol.toStringTag]: { value: "URL", configurable: true } });
    if (exports[closure_6] === undefined) {
      let _Object = Object;
      exports[closure_6] = Object.create(null);
    }
    exports[closure_6].URL = tmp;
    let obj = { configurable: true, writable: true, value: tmp };
    Object.defineProperty(exports, "URL", obj);
  }
};
let implementation = implementation_mod;

export default exports;
