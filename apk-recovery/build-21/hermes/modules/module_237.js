// Module ID: 237
// Function ID: 3332
// Dependencies: [8, 9, 234]

// Module 237
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_4 = (() => {
  class Blob {
    constructor() {
      const self = this;
      if (arguments.length > 0) {
        if (arguments[0] !== undefined) {
          const first = arguments[0];
        }
        let tmp2;
        if (arguments.length > 1) {
          tmp2 = arguments[1];
        }
        _classCallCheck.default(self, Blob);
        const _default = Blob(dependencyMap[2]).default;
        self.data = _default.createFromParts([], tmp2).data;
      }
    }
  }
  let obj = {
    key: "data",
    get() {
      if (this._data) {
        return this._data;
      } else {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Blob has been closed and is no longer available");
        throw error;
      }
    },
    set(_data) {
      this._data = _data;
    }
  };
  const items = [obj, , , , ];
  const entry = {
    key: "slice",
    value: function slice(arg0, num) {
      let offset;
      let size;
      let tmp = arg0;
      const self = this;
      let str = "";
      if (arguments.length > 2) {
        str = "";
        if (arguments[2] !== undefined) {
          str = arguments[2];
        }
      }
      ({ offset, size } = self.data);
      let tmp2 = offset;
      let diff = size;
      const _default = Blob(dependencyMap[2]).default;
      if (typeof tmp === "number") {
        if (tmp > size) {
          tmp = size;
        }
        const sum = offset + tmp;
        diff = size - tmp;
        tmp2 = sum;
        if (typeof num === "number") {
          let size2 = num;
          if (num < 0) {
            size2 = self.size + num;
          }
          if (size2 > self.size) {
            size2 = self.size;
          }
          diff = size2 - tmp;
          tmp2 = sum;
        }
      }
      const obj = { blobId: self.data.blobId, offset: tmp2, size: diff, type: str, __collector: self.data.__collector };
      return _default.createFromOptions(obj);
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "close",
    value: function close() {
      const _default = Blob(dependencyMap[2]).default;
      _default.release(this.data.blobId);
      this.data = null;
    }
  };
  items[2] = entry1;
  const obj2 = {
    key: "size",
    get() {
      return this.data.size;
    }
  };
  items[3] = obj2;
  const obj3 = {
    key: "type",
    get() {
      return this.data.type || "";
    }
  };
  items[4] = obj3;
  return _createClass.default(Blob, items);
})();

export default closure_4;
