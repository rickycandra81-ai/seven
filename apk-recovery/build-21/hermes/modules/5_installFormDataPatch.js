// Module ID: 5
// Function ID: 621
// Name: installFormDataPatch
// Dependencies: []
// Exports: installFormDataPatch

// Module 5 (installFormDataPatch)
function ensureMinArgCount(c5, arg1, arr) {
  if (arg1.length < arr) {
    let str = "argument";
    if (arr === 2) {
      str = "arguments";
    }
    const _TypeError = TypeError;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Failed to execute '" + c5 + "' on 'FormData': " + arr + " " + str + " required, but only " + arg1.length + " present.");
    throw typeError;
  }
}
function normalizeArgs(arg0, name, arg2) {
  let StringResult;
  let str = arg2;
  if (name instanceof Blob) {
    const _Object = Object;
    const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(name, "name");
    if (ownPropertyDescriptor) {
      if (ownPropertyDescriptor.writable) {
        if (str == null) {
          str = name.name;
        }
        if (str == null) {
          str = "blob";
        }
        name.name = str;
        StringResult = name;
      }
    }
    StringResult = name;
    if (!ownPropertyDescriptor) {
      const _Object2 = Object;
      StringResult = name;
      if (Object.isExtensible(name)) {
        let str4 = str;
        if (str == null) {
          str4 = "blob";
        }
        name.name = str4;
        StringResult = name;
      }
    }
  } else {
    StringResult = name;
    if (typeof name !== "object") {
      const _String = String;
      StringResult = String(name);
    }
  }
  const items = [String(arg0), StringResult];
  return items;
}

export function installFormDataPatch(FormData) {
  FormData.prototype.append = function append() {
    let num;
    const length = arguments.length;
    const array = new Array(length);
    for (let num = 0; num < length; num = num + 1) {
      array[num] = arguments[num];
    }
    ensureMinArgCount("append", array, 2);
    const _parts = this._parts;
    _parts.push(normalizeArgs(array[0], array[1], array[2]));
  };
  FormData.prototype.set = function set() {
    let num;
    const self = this;
    const length = arguments.length;
    const array = new Array(length);
    for (let num = 0; num < length; num = num + 1) {
      array[num] = arguments[num];
    }
    ensureMinArgCount("set", array, 2);
    const tmp3 = normalizeArgs(array[0], array[1], array[2]);
    let flag = false;
    let num2 = 0;
    let flag2 = false;
    if (0 < self._parts.length) {
      do {
        let flag3 = flag;
        let diff = num2;
        if (self._parts[num2][0] === tmp3[0]) {
          let _parts = self._parts;
          if (flag) {
            let spliceResult = _parts.splice(num2, 1);
            diff = num2 - 1;
            flag3 = flag;
          } else {
            _parts[num2] = tmp3;
            flag3 = true;
            diff = num2;
          }
        }
        num2 = diff + 1;
        flag = flag3;
        flag2 = flag3;
      } while (num2 < self._parts.length);
    }
    if (!flag2) {
      const _parts1 = self._parts;
      _parts1.push(tmp3);
    }
  };
  let prototype = FormData.prototype;
  if (prototype.delete == null) {
    prototype.delete = function() {
      let num;
      const self = this;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      ensureMinArgCount("delete", array, 1);
      let num2 = 0;
      if (0 < self._parts.length) {
        do {
          let diff = num2;
          if (self._parts[num2][0] === tmp3) {
            let _parts = self._parts;
            let spliceResult = _parts.splice(num2, 1);
            diff = num2 - 1;
          }
          num2 = diff + 1;
        } while (num2 < self._parts.length);
      }
    };
  }
  const prototype2 = FormData.prototype;
  if (prototype2.get == null) {
    prototype2.get = function() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      ensureMinArgCount("get", array, 1);
      const StringResult = String(array[0]);
      const _parts = this._parts;
      for (const item10029 of _parts) {
        if (item10029[0] === StringResult) {
          let tmp6 = item10029[1];
          obj.return();
          return tmp6;
        }
      }
      return null;
    };
  }
  const prototype3 = FormData.prototype;
  if (prototype3.has == null) {
    prototype3.has = function() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      ensureMinArgCount("has", array, 1);
      const StringResult = String(array[0]);
      const _parts = this._parts;
      for (const item10028 of _parts) {
        if (item10028[0] === StringResult) {
          obj.return();
          let flag = true;
          return true;
        }
      }
      return false;
    };
  }
  const prototype1 = FormData.prototype;
  if (prototype1.forEach == null) {
    prototype1.forEach = function forEach() {
      let num;
      const self = this;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      ensureMinArgCount("forEach", array, 1);
      const first = array[0];
      if (typeof first !== "function") {
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("Failed to execute 'forEach' on 'FormData': parameter 1 is not of type 'Function'.");
        throw typeError;
      } else {
        const _parts = self._parts;
        for (const item10030 of _parts) {
          let callResult = obj.call(tmp4, item10030[1], item10030[0], self);
          continue;
        }
      }
    };
  }
  const prototype4 = FormData.prototype;
  if (prototype4.entries == null) {
    prototype4.entries = function* entries() {
      const _parts = this._parts;
      for (const item10005 of _parts) {
        let tmp = yield item10005;
        continue;
      }
    };
  }
  const prototype5 = FormData.prototype;
  if (prototype5.keys == null) {
    prototype5.keys = function* keys() {
      const iter = this._parts[Symbol.iterator]();
      while (iter !== undefined) {
        let tmp = yield iter.next()[0];
        continue;
      }
    };
  }
  const prototype6 = FormData.prototype;
  if (prototype6.values == null) {
    prototype6.values = function* values() {
      const iter = this._parts[Symbol.iterator]();
      while (iter !== undefined) {
        let tmp = yield iter.next()[1];
        continue;
      }
    };
  }
  FormData.prototype[Symbol.iterator] = FormData.prototype.entries;
  return FormData;
}
