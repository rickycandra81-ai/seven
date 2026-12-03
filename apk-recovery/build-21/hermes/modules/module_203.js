// Module ID: 203
// Function ID: 2910
// Dependencies: [8, 9, 108, 109, 167]

// Module 203
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_167 from "module_167" /* 167 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("name");
const field2 = _classPrivateFieldKey.default("entryType");
const field3 = _classPrivateFieldKey.default("startTime");
const field4 = _classPrivateFieldKey.default("duration");
const tmp3 = (() => {
  class PerformanceEntry {
    constructor(arg0) {
      PerformanceEntry.default(this, PerformanceEntry);
      Object.defineProperty(this, closure_1_3, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_4, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_5, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_6, { writable: true, value: undefined });
      ({ name: closure_1_2.default(undefined, this, closure_1_3)[closure_1_3], entryType: closure_1_2.default(undefined, this, closure_1_4)[closure_1_4], startTime: closure_1_2.default(undefined, this, closure_1_5)[closure_1_5], duration: closure_1_2.default(undefined, this, closure_1_6)[closure_1_6] } = arg0);
    }
  }
  let obj = {
    key: "name",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
    }
  };
  const items = [obj, , , , ];
  const obj2 = {
    key: "entryType",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "startTime",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "duration",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  items[3] = obj4;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      const obj = { name: _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3], entryType: _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4], startTime: _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5], duration: _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6] };
      return obj;
    }
  };
  items[4] = entry;
  return _createClass.default(PerformanceEntry, items);
})();
let closure_7 = tmp3;
module_167.setPlatformObject(tmp3);
const PerformanceEntry_export = closure_7;

export { PerformanceEntry_export as PerformanceEntry };
