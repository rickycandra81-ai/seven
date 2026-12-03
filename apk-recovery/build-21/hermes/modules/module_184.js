// Module ID: 184
// Function ID: 2290
// Dependencies: [8, 9, 108, 109, 173, 167]
// Exports: createNodeList

// Module 184
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_173 from "module_173" /* 173 */;
import module_167 from "module_167" /* 167 */;

let obj = {
  enumerable: true,
  get() {
    return closure_5;
  }
};
let definePropertyResult1 = Object.defineProperty(exports, "default", obj);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("length");
let tmp3 = (() => {
  class NodeList {
    constructor(arg0) {
      let length;
      const self = this;
      NodeList.default(this, NodeList);
      Object.defineProperty(this, closure_1_4, { writable: true, value: undefined });
      let num = 0;
      if (0 < arg0.length) {
        do {
          let _Object = Object;
          let obj = { value: arg0[num], writable: false };
          let definePropertyResult1 = Object.defineProperty(self, num, obj);
          num = num + 1;
          length = arg0.length;
        } while (num < length);
      }
      _classPrivateFieldBase.default(self, closure_1_4)[closure_1_4] = arg0.length;
    }
  }
  let obj = {
    key: "length",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  const items = [obj, , , , , , ];
  const entry = {
    key: "item",
    value: function item(arg0) {
      const self = this;
      if (arg0 >= 0) {
        if (arg0 < _classPrivateFieldBase.default(self, closure_1_4)[closure_1_4]) {
          return self[arg0];
        }
      }
      return null;
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "entries",
    value: function entries() {
      return module_173.createEntriesIterator(this);
    }
  };
  items[2] = entry1;
  const entry2 = {
    key: "forEach",
    value: function forEach(call, arr) {
      const self = this;
      let num = 0;
      if (0 < _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4]) {
        do {
          if (arr == null) {
            let tmp7 = call(self[num], num, self);
          } else {
            let callResult = call.call(arr, self[num], tmp, self);
          }
          num = num + 1;
        } while (num < _classPrivateFieldBase.default(self, closure_1_4)[closure_1_4]);
      }
    }
  };
  items[3] = entry2;
  const entry3 = {
    key: "keys",
    value: function keys() {
      return module_173.createKeyIterator(this);
    }
  };
  items[4] = entry3;
  const entry4 = {
    key: "values",
    value: function values() {
      return module_173.createValueIterator(this);
    }
  };
  items[5] = entry4;
  const entry5 = {
    key: Symbol.iterator,
    value() {
      return module_173.createValueIterator(this);
    }
  };
  items[6] = entry5;
  return _createClass.default(NodeList, items);
})();
let closure_5 = tmp3;
module_167.setPlatformObject(tmp3);

export function createNodeList(arg0) {
  const tmp = new closure_5(arg0);
  return tmp;
}
