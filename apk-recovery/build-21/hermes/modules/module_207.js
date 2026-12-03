// Module ID: 207
// Function ID: 2940
// Dependencies: [8, 9, 14, 104, 19, 108, 109, 203]

// Module 207
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_203 from "module_203" /* 203 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("fetchStart");
const field2 = _classPrivateFieldKey.default("requestStart");
const field3 = _classPrivateFieldKey.default("connectStart");
const field4 = _classPrivateFieldKey.default("connectEnd");
const field5 = _classPrivateFieldKey.default("responseStart");
const field6 = _classPrivateFieldKey.default("responseEnd");
const field7 = _classPrivateFieldKey.default("responseStatus");
let closure_13 = ((PerformanceEntry) => {
  class PerformanceResourceTiming {
    constructor(name) {
      PerformanceResourceTiming.default(this, PerformanceResourceTiming);
      const items = [];
      const obj = { name: name.name, entryType: "resource", startTime: name.startTime, duration: name.duration };
      items[0] = obj;
      const defaultResult1 = _callSuper.default(this, PerformanceResourceTiming, items);
      Object.defineProperty(defaultResult1, closure_1_6, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_7, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_8, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_9, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_10, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_11, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_12, { writable: true, value: undefined });
      ({ fetchStart: closure_1_5.default(undefined, tmp2, closure_1_6)[closure_1_6], requestStart: closure_1_5.default(undefined, tmp2, closure_1_7)[closure_1_7], connectStart: closure_1_5.default(undefined, tmp2, closure_1_8)[closure_1_8], connectEnd: closure_1_5.default(undefined, tmp2, closure_1_9)[closure_1_9], responseStart: closure_1_5.default(undefined, tmp2, closure_1_10)[closure_1_10], responseEnd: closure_1_5.default(undefined, tmp2, closure_1_11)[closure_1_11], responseStatus: closure_1_5.default(undefined, tmp2, closure_1_12)[closure_1_12] } = name);
      return defaultResult1;
    }
  }
  _inherits.default(PerformanceResourceTiming, PerformanceEntry);
  let obj = {
    key: "fetchStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  let items = [obj, , , , , , , ];
  const obj2 = {
    key: "requestStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "connectStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "connectEnd",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "responseStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_10)[closure_1_10];
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "responseEnd",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_11)[closure_1_11];
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "responseStatus",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_12)[closure_1_12];
    }
  };
  items[6] = obj7;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      const obj = {};
      const merged = Object.assign(_superPropGet.default(PerformanceResourceTiming, "toJSON", this, 3)([]));
      obj["fetchStart"] = _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
      obj["requestStart"] = _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
      obj["connectStart"] = _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
      obj["connectEnd"] = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      obj["responseStart"] = _classPrivateFieldBase.default(this, closure_1_10)[closure_1_10];
      obj["responseEnd"] = _classPrivateFieldBase.default(this, closure_1_11)[closure_1_11];
      obj["responseStatus"] = _classPrivateFieldBase.default(this, closure_1_12)[closure_1_12];
      return obj;
    }
  };
  items[7] = entry;
  return _createClass.default(PerformanceResourceTiming, items);
})(module_203.PerformanceEntry);
const PerformanceResourceTiming_export = closure_13;

export { PerformanceResourceTiming_export as PerformanceResourceTiming };
