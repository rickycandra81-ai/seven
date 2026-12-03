// Module ID: 206
// Function ID: 2930
// Dependencies: [104, 9, 8, 14, 19, 203]

// Module 206
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import module_203 from "module_203" /* 203 */;

let defaultResult;

const _superPropGet = _interopDefault(_superPropGet2);
const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_5 = ((PerformanceEntry) => {
  class TaskAttributionTiming {
    constructor() {
      defaultResult = closure_1_2.default(this, TaskAttributionTiming);
      return closure_1_3.default(this, TaskAttributionTiming, arguments);
    }
  }
  _inherits.default(TaskAttributionTiming, PerformanceEntry);
  return _createClass.default(TaskAttributionTiming);
})(module_203.PerformanceEntry);
let closure_6 = Object.preventExtensions([]);
let closure_7 = ((PerformanceEntry) => {
  class PerformanceLongTaskTiming {
    constructor() {
      _classCallCheck.default(this, PerformanceLongTaskTiming);
      return _callSuper.default(this, PerformanceLongTaskTiming, arguments);
    }
  }
  _inherits.default(PerformanceLongTaskTiming, PerformanceEntry);
  let obj = {
    key: "attribution",
    get() {
      return closure_1_6;
    }
  };
  const items = [obj, ];
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      const obj = {};
      const merged = Object.assign(PerformanceLongTaskTiming.default(PerformanceLongTaskTiming, "toJSON", this, 3)([]));
      obj["attribution"] = this.attribution;
      return obj;
    }
  };
  items[1] = entry;
  return _createClass.default(PerformanceLongTaskTiming, items);
})(module_203.PerformanceEntry);
const TaskAttributionTiming_export = closure_5;
const PerformanceLongTaskTiming_export = closure_7;

export { TaskAttributionTiming_export as TaskAttributionTiming };
export { PerformanceLongTaskTiming_export as PerformanceLongTaskTiming };
