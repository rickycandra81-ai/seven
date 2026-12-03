// Module ID: 45
// Function ID: 1076
// Dependencies: [8, 9, 37]

// Module 45
import _classCallCheck from "_classCallCheck" /* 8 */;
import _createClass from "_createClass" /* 9 */;
import module_37 from "module_37" /* 37 */;

function stableSortBy(arr, arg1) {
  closure_0 = arg1;
  const mapped = arr.map((item, index) => ({ item, index }));
  const sorted = mapped.sort((item, item2) => {
    const tmp = closure_0(item.item, item2.item) || item.index - item2.index;
    return tmp;
  });
  return sorted.map((item) => item.item);
}
let closure_0 = _classCallCheck.default;
let closure_1 = _createClass.default;

export const implementation = (() => {
  class URLSearchParamsImpl {
    constructor(self, URLSearchParamsImpl, arg2) {
      self = this;
      const doNotStripQMark = arg2.doNotStripQMark;
      let flag = false;
      if (doNotStripQMark !== undefined) {
        flag = doNotStripQMark;
      }
      URLSearchParamsImpl(self, URLSearchParamsImpl);
      let first = URLSearchParamsImpl[0];
      self._list = [];
      self._url = null;
      if (!flag) {
        if (typeof first === "string") {
          if (first[0] === "?") {
            first = first.slice(1);
          }
        }
      }
      if (Array.isArray(first)) {
        const iter = tmp5[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp16 = nextResult;
          if (nextResult.length !== 2) {
            let _TypeError = TypeError;
            let self2 = this;
            let str4 = "Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.";
            let self3 = this;
            let typeError = new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.");
            throw typeError;
          } else {
            let _list = self._list;
            let items = [, ];
            [arr6[0], arr6[1]] = tmp16;
            let arr = _list.push(items);
            continue;
          }
        }
      } else {
        if (typeof first === "object") {
          const _Object = Object;
          if (Object.getPrototypeOf(first) === null) {
            const _Object2 = Object;
            const keys = Object.keys(first);
            for (const item10046 of keys) {
              let _list1 = self._list;
              let items1 = [item10046, first[item10046]];
              let arr2 = _list1.push(items1);
              continue;
            }
          }
        }
        self._list = module_37.parseUrlencoded(first);
      }
    }
  }
  const entry = {
    key: "_updateSteps",
    value: function _updateSteps() {
      const self = this;
      if (this._url !== null) {
        let serializeUrlencodedResult = module_37.serializeUrlencoded(self._list);
        if (serializeUrlencodedResult === "") {
          serializeUrlencodedResult = null;
        }
        self._url._url.query = serializeUrlencodedResult;
      }
    }
  };
  let items = [entry, , , , , , , , , ];
  const entry1 = {
    key: "append",
    value: function append(arg0, arg1) {
      const _list = this._list;
      const items = [arg0, arg1];
      _list.push(items);
      this._updateSteps();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "delete",
    value: function _delete(arg0) {
      let sum;
      const self = this;
      let num = 0;
      if (0 < this._list.length) {
        do {
          if (self._list[num][0] === arg0) {
            let _list = self._list;
            let spliceResult = _list.splice(num, 1);
            sum = num;
          } else {
            sum = num + 1;
          }
          num = sum;
        } while (sum < self._list.length);
      }
      self._updateSteps();
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "get",
    value: function get(arg0) {
      const iter = this._list[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        if (nextResult[0] === arg0) {
          let tmp5 = tmp2[1];
          iter.return();
          return tmp5;
        }
      }
      return null;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getAll",
    value: function getAll(arg0) {
      const items = [];
      const iter = this._list[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        if (nextResult[0] === arg0) {
          let arr = items.push(tmp2[1]);
        }
        continue;
      }
      return items;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "has",
    value: function has(arg0) {
      const iter = this._list[Symbol.iterator]();
      while (iter !== undefined) {
        if (iter.next()[0] === arg0) {
          iter.return();
          let flag = true;
          return true;
        }
      }
      return false;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "set",
    value: function set(arg0, arg1) {
      let sum;
      const self = this;
      let flag = false;
      let num = 0;
      let flag2 = false;
      if (0 < this._list.length) {
        do {
          let flag3;
          if (self._list[num][0] === arg0) {
            let _list = self._list;
            if (flag) {
              let spliceResult = _list.splice(num, 1);
              flag3 = flag;
              sum = num;
            } else {
              _list[num][1] = arg1;
              sum = num + 1;
              flag3 = true;
            }
          } else {
            sum = num + 1;
            flag3 = flag;
          }
          flag = flag3;
          num = sum;
          flag2 = flag3;
        } while (sum < self._list.length);
      }
      if (!flag2) {
        const _list1 = self._list;
        const items = [arg0, arg1];
        _list1.push(items);
      }
      self._updateSteps();
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "sort",
    value: function sort() {
      this._list = stableSortBy(this._list, (arg0, arg1) => arg0[0] > arg1[0]);
      this._updateSteps();
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: Symbol.iterator,
    value() {
      const _list = this._list;
      return _list[Symbol.iterator]();
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "toString",
    value: function toString() {
      return module_37.serializeUrlencoded(this._list);
    }
  };
  items[9] = entry9;
  return closure_1(URLSearchParamsImpl, items);
})();
