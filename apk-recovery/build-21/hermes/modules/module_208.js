// Module ID: 208
// Function ID: 2953
// Dependencies: [8, 9, 14, 19, 108, 109, 203]

// Module 208
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_203 from "module_203" /* 203 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("detail");
let closure_6 = ((PerformanceEntry) => {
  class PerformanceMark {
    constructor(name, startTime) {
      PerformanceMark.default(this, PerformanceMark);
      const obj = { name, entryType: "mark", startTime, duration: 0 };
      startTime = undefined;
      const _default = _callSuper.default;
      const tmp = PerformanceMark;
      if (startTime != null) {
        startTime = startTime.startTime;
      }
      if (startTime == null) {
        const _performance = performance;
        startTime = performance.now();
      }
      const items = [obj];
      const _defaultResult = _default(this, tmp, items);
      Object.defineProperty(_defaultResult, closure_1_5, { writable: true, value: undefined });
      if (startTime) {
        _classPrivateFieldBase.default(_defaultResult, closure_1_5)[closure_1_5] = startTime.detail;
      }
      return _defaultResult;
    }
  }
  _inherits.default(PerformanceMark, PerformanceEntry);
  let obj = {
    key: "detail",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  let items = [obj];
  return _createClass.default(PerformanceMark, items);
})(module_203.PerformanceEntry);
const field2 = _classPrivateFieldKey.default("detail");
let closure_8 = ((PerformanceEntry) => {
  class PerformanceMeasure {
    constructor(name, startTime) {
      PerformanceMeasure.default(this, PerformanceMeasure);
      const items = [];
      const obj = { name, entryType: "measure", startTime: startTime.startTime, duration: startTime.duration };
      items[0] = obj;
      const defaultResult1 = _callSuper.default(this, PerformanceMeasure, items);
      Object.defineProperty(defaultResult1, closure_1_7, { writable: true, value: undefined });
      if (startTime) {
        _classPrivateFieldBase.default(defaultResult1, closure_1_7)[closure_1_7] = startTime.detail;
      }
      return defaultResult1;
    }
  }
  _inherits.default(PerformanceMeasure, PerformanceEntry);
  let obj = {
    key: "detail",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
    }
  };
  let items = [obj];
  return _createClass.default(PerformanceMeasure, items);
})(module_203.PerformanceEntry);
const PerformanceMark_export = closure_6;
const PerformanceMeasure_export = closure_8;

export { PerformanceMark_export as PerformanceMark };
export { PerformanceMeasure_export as PerformanceMeasure };
