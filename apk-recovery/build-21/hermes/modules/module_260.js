// Module ID: 260
// Function ID: 3621
// Dependencies: [38, 8, 9]

// Module 260
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;

const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_3 = (() => {
  class URLSearchParams {
    constructor(str) {
      const self = this;
      let defaultResult = _classCallCheck.default(this, self);
      this._searchParams = new Map();
      new Map();
      if (str !== null) {
        if (typeof str === "string") {
          const str3 = str.replace(/^\?/, "");
          let parts = str3.split("&");
          const item = parts.forEach((item) => {
            const tmp = item;
            if (tmp) {
              const parts = item.split("=");
              const defaultResult = URLSearchParams.default(parts.map((item) => decodeURIComponent(item.replace(/\+/g, " "))), 2);
              self.append(defaultResult[0], defaultResult[1]);
            }
          });
        } else {
          const _Array = Array;
          if (Array.isArray(str)) {
            const item1 = str.forEach((item) => {
              const defaultResult = URLSearchParams.default(item, 2);
              return self.append(defaultResult[0], defaultResult[1]);
            });
          } else if (typeof str === "object") {
            const _Object = Object;
            const entries = Object.entries(str);
            const item2 = entries.forEach((item) => {
              const defaultResult = URLSearchParams.default(item, 2);
              return self.append(defaultResult[0], defaultResult[1]);
            });
          }
        }
      }
    }
  }
  let items = [, , , , , , , , , , , , , ];
  const obj = {
    key: "size",
    get() {
      return this._searchParams.size;
    }
  };
  items[0] = obj;
  const entry = {
    key: "append",
    value: function append(arg0, arg1) {
      let _searchParams;
      let _searchParams2;
      ({ _searchParams, _searchParams: _searchParams2 } = this);
      if (_searchParams.has(arg0)) {
        const value = _searchParams2.get(arg0);
        if (value != null) {
          value.push(arg1);
        }
      } else {
        const items = [arg1];
        const result = _searchParams2.set(arg0, items);
      }
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "delete",
    value: function _delete(arg0) {
      const _searchParams = this._searchParams;
      _searchParams.delete(arg0);
    }
  };
  items[2] = entry1;
  const entry2 = {
    key: "get",
    value: function get(arg0) {
      const _searchParams = this._searchParams;
      const value = _searchParams.get(arg0);
      let first = null;
      if (value) {
        first = value[0];
      }
      return first;
    }
  };
  items[3] = entry2;
  const entry3 = {
    key: "getAll",
    value: function getAll(arg0) {
      const _searchParams = this._searchParams;
      let items = _searchParams.get(arg0);
      if (items == null) {
        items = [];
      }
      return items;
    }
  };
  items[4] = entry3;
  const entry4 = {
    key: "has",
    value: function has(arg0) {
      const _searchParams = this._searchParams;
      return _searchParams.has(arg0);
    }
  };
  items[5] = entry4;
  const entry5 = {
    key: "set",
    value: function set(arg0, arg1) {
      const _searchParams = this._searchParams;
      const items = [arg1];
      const result = _searchParams.set(arg0, items);
    }
  };
  items[6] = entry5;
  const entry6 = {
    key: "keys",
    value: function keys() {
      const _searchParams = this._searchParams;
      return _searchParams.keys();
    }
  };
  items[7] = entry6;
  const entry7 = {
    key: "values",
    value: function values() {
      function* generateValues(_searchParams) {
        const values = _searchParams.values();
        for (const item10006 of values) {
          for (const item10010 of item10006) {
            let tmp3 = yield item10010;
            continue;
          }
          continue;
        }
      }
      return generateValues(this._searchParams);
    }
  };
  items[8] = entry7;
  const entry8 = {
    key: "entries",
    value: function entries() {
      function* generateEntries(_searchParams) {
        let tmp5;
        let tmp6;
        const tmp = _searchParams[Symbol.iterator]();
        while (tmp !== undefined) {
          let defaultResult = URLSearchParams.default(tmp2, 2);
          [tmp5, tmp6] = defaultResult;
          for (const item10016 of tmp6) {
            let items = [tmp5, item10016];
            let tmp9 = yield items;
            continue;
          }
          continue;
        }
      }
      return generateEntries(this._searchParams);
    }
  };
  items[9] = entry8;
  const entry9 = {
    key: "forEach",
    value: function forEach(fn) {
      let tmp5;
      let tmp6;
      const tmp = this._searchParams[Symbol.iterator]();
      while (tmp !== undefined) {
        let defaultResult = URLSearchParams.default(tmp2, 2);
        [tmp5, tmp6] = defaultResult;
        for (const item10019 of tmp6) {
          let tmp10 = fn(item10019, tmp5, this);
          continue;
        }
        continue;
      }
    }
  };
  items[10] = entry9;
  const entry10 = {
    key: "sort",
    value: function sort() {
      const f3646 = (arg0, arg1) => {
        const first = URLSearchParams.default(arg0, 1)[0];
        return first.localeCompare(URLSearchParams.default(arg1, 1)[0]);
      };
      const _searchParams = this._searchParams;
      const items = [..._searchParams.entries()];
      this._searchParams = new Map(items.sort(f3646));
      new Map(items.sort(f3646));
    }
  };
  items[11] = entry10;
  const entry11 = {
    key: Symbol.iterator,
    value() {
      let tmp5;
      let tmp6;
      const items = [];
      const tmp = this._searchParams[Symbol.iterator]();
      while (tmp !== undefined) {
        let defaultResult = URLSearchParams.default(tmp2, 2);
        [tmp5, tmp6] = defaultResult;
        for (const item10019 of tmp6) {
          let items1 = [tmp5, item10019];
          let arr = items.push(items1);
          continue;
        }
        continue;
      }
      return items[Symbol.iterator]();
    }
  };
  items[12] = entry11;
  const entry12 = {
    key: "toString",
    value: function toString() {
      const _searchParams = this._searchParams;
      let arr = Array.from(_searchParams.entries());
      let mapped = arr.map((item) => {
        const defaultResult = URLSearchParams.default(item, 2);
        let closure_0 = defaultResult[0];
        const arr = defaultResult[1];
        const mapped = arr.map((item) => {
          const str = encodeURIComponent(closure_0);
          const replaced = str.replace(/%20/g, "+");
          const str2 = encodeURIComponent(item);
          return "" + replaced + "=" + str2.replace(/%20/g, "+");
        });
        return mapped.join("&");
      });
      return mapped.join("&");
    }
  };
  items[13] = entry12;
  return _createClass.default(URLSearchParams, items);
})();
const URLSearchParams_export = closure_3;

export { URLSearchParams_export as URLSearchParams };
