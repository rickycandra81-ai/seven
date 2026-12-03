// Module ID: 198
// Function ID: 2862
// Dependencies: [199, 38, 8, 9, 200, 167, 201, 205, 202, 209, 210, 204, 208]

// Module 198
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod200 from "module_200" /* 200 */;
import NativePerformanceCxx2 from "NativePerformanceCxx" /* 204 */;
import _mod209 from "module_209" /* 209 */;
import _mod210 from "module_210" /* 210 */;
import _readOnlyError from "_readOnlyError" /* 199 */;
import module_167 from "module_167" /* 167 */;
import module_201 from "module_201" /* 201 */;
import rawToPerformanceEntry from "rawToPerformanceEntry" /* 205 */;
import warnNoNativePerformance from "warnNoNativePerformance" /* 202 */;
import module_208 from "module_208" /* 208 */;

const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_200 = _interopDefault(_mod200);
const module_209 = _interopDefault(_mod209);
const module_210 = _interopDefault(_mod210);
const NativePerformanceCxx = _interopDefault(NativePerformanceCxx2);
const _default = NativePerformanceCxx.default;
let fn;
if (_default != null) {
  fn = _default.now;
}
if (fn == null) {
  fn = global.nativePerformanceNow;
}
if (fn == null) {
  fn = () => Date.now();
}
let closure_12 = ["mark", "measure"];
const tmp6 = (() => {
  let EventCounts;
  class Performance {
    constructor() {
      _classCallCheck.default(this, Performance);
      const eventCounts = new EventCounts.EventCounts();
      this.eventCounts = eventCounts;
      this.now = now;
    }
  }
  let obj = {
    key: "memory",
    get() {
      let getSimpleMemoryInfo;
      if (NativePerformanceCxx.default != null) {
        getSimpleMemoryInfo = _default.getSimpleMemoryInfo;
      }
      if (getSimpleMemoryInfo) {
        const _default3 = NativePerformanceCxx.default;
        const simpleMemoryInfo = _default3.getSimpleMemoryInfo();
        if (simpleMemoryInfo.hasOwnProperty("hermes_heapSize")) {
          const obj = { jsHeapSizeLimit: null };
          ({ hermes_heapSize: obj2.totalJSHeapSize, hermes_allocatedBytes: obj2.usedJSHeapSize } = simpleMemoryInfo);
          const prototype3 = _default5.prototype;
          const self5 = this;
          const self6 = this;
          const _default51 = new module_209.default(obj);
          return _default51;
        } else {
          const prototype2 = _default4.prototype;
          const self3 = this;
          const self4 = this;
          const _default41 = new module_209.default();
          return _default41;
        }
      } else {
        const prototype = _default2.prototype;
        const self = this;
        const self2 = this;
        const _default21 = new module_209.default();
        return _default21;
      }
    }
  };
  const items = [obj, , , , , , , , ];
  let obj2 = {
    key: "rnStartupTiming",
    get() {
      let prop;
      if (NativePerformanceCxx.default != null) {
        prop = _default.getReactNativeStartupTiming;
      }
      if (prop) {
        const _default3 = NativePerformanceCxx.default;
        const reactNativeStartupTiming = _default3.getReactNativeStartupTiming();
        const obj = {};
        ({ startTime: obj.startTime, endTime: obj.endTime, initializeRuntimeStart: obj.initializeRuntimeStart, initializeRuntimeEnd: obj.initializeRuntimeEnd, executeJavaScriptBundleEntryPointStart: obj.executeJavaScriptBundleEntryPointStart, executeJavaScriptBundleEntryPointEnd: obj.executeJavaScriptBundleEntryPointEnd } = reactNativeStartupTiming);
        const prototype2 = _default4.prototype;
        const self3 = this;
        const self4 = this;
        const _default41 = new module_210.default(obj);
        return _default41;
      } else {
        const prototype = _default2.prototype;
        const self = this;
        const self2 = this;
        const _default21 = new module_210.default();
        return _default21;
      }
    }
  };
  items[1] = obj2;
  const entry = {
    key: "mark",
    value: function mark(name, startTime) {
      let detail;
      let markWithResultResult;
      let markWithResult1;
      if (NativePerformanceCxx.default != null) {
        markWithResult1 = _default.markWithResult;
      }
      if (markWithResult1) {
        startTime = undefined;
        const markWithResult = NativePerformanceCxx.default.markWithResult;
        if (startTime != null) {
          startTime = startTime.startTime;
        }
        markWithResultResult = markWithResult(name, startTime);
      } else {
        const result = warnNoNativePerformance.warnNoNativePerformance();
        const _performance = performance;
        markWithResultResult = performance.now();
      }
      const PerformanceMark = module_208.PerformanceMark;
      const obj = { startTime: markWithResultResult, detail };
      detail = undefined;
      if (startTime != null) {
        detail = startTime.detail;
      }
      const performanceMark = new PerformanceMark(name, obj);
      return performanceMark;
    }
  };
  items[2] = entry;
  const entry1 = {
    key: "clearMarks",
    value: function clearMarks(arg0) {
      let clearMarks;
      if (NativePerformanceCxx.default != null) {
        clearMarks = _default.clearMarks;
      }
      if (clearMarks) {
        const _default2 = NativePerformanceCxx.default;
        _default2.clearMarks(arg0);
      } else {
        const result = warnNoNativePerformance.warnNoNativePerformance();
      }
    }
  };
  items[3] = entry1;
  const entry2 = {
    key: "measure",
    value: function measure(name, start, arg2) {
      let detail;
      let obj;
      let tmp;
      let end = arg2;
      let num = 0;
      let num2 = 0;
      if (typeof start === "string") {
        obj = {};
      } else if (start !== undefined) {
        if (arg2 !== undefined) {
          const _TypeError3 = TypeError;
          const prototype3 = TypeError.prototype;
          const self5 = this;
          const self6 = this;
          const typeError = new TypeError("Performance.measure: Can't have both options and endMark");
          throw typeError;
        } else {
          if (start.start === undefined) {
            if (start.end === undefined) {
              const _TypeError2 = TypeError;
              const prototype2 = TypeError.prototype;
              const self3 = this;
              const self4 = this;
              const typeError1 = new TypeError("Performance.measure: Must have at least one of start/end specified in options");
              throw typeError1;
            }
          }
          if (start.start !== undefined) {
            if (start.end !== undefined) {
              if (start.duration !== undefined) {
                const _TypeError = TypeError;
                const self = this;
                const self2 = this;
                const typeError2 = new TypeError("Performance.measure: Can't have both start/end and duration explicitly in options");
                throw typeError2;
              }
            }
          }
          if (typeof start.start === "number") {
            num = start.start;
          } else {
            start = start.start;
          }
          if (typeof start.end === "number") {
            num2 = start.end;
          } else {
            end = start.end;
          }
          let duration = start.duration;
          if (duration == null) {
            duration = tmp;
          }
          tmp = duration;
          obj = start;
        }
      }
      let first = num;
      let num3 = tmp;
      let measureWithResult;
      if (NativePerformanceCxx.default != null) {
        measureWithResult = _default.measureWithResult;
      }
      if (measureWithResult) {
        try {
          const defaultResult = Performance.default(NativePerformanceCxx.default.measureWithResult(name, num, num2, tmp, start, end), 2);
          first = defaultResult[0];
          num3 = defaultResult[1];
        } catch (tmp28) {
          const prototype4 = _default3.prototype;
          const self7 = this;
          const self8 = this;
          const _default31 = new module_200.default("Failed to execute 'measure' on 'Performance': " + tmp28.message, "SyntaxError");
          throw _default31;
        }
      } else {
        const result = warnNoNativePerformance.warnNoNativePerformance();
      }
      const PerformanceMeasure = module_208.PerformanceMeasure;
      const obj2 = { startTime: first, duration: num3, detail };
      if (num3 == null) {
        num3 = 0;
      }
      detail = undefined;
      if (obj != null) {
        detail = obj.detail;
      }
      const performanceMeasure = new PerformanceMeasure(name, obj2);
      return performanceMeasure;
    }
  };
  items[4] = entry2;
  const entry3 = {
    key: "clearMeasures",
    value: function clearMeasures(arg0) {
      let clearMeasures;
      if (NativePerformanceCxx.default != null) {
        clearMeasures = _default.clearMeasures;
      }
      if (clearMeasures) {
        if (NativePerformanceCxx.default != null) {
          NativePerformanceCxx.default.clearMeasures(arg0);
        }
      } else {
        const result = warnNoNativePerformance.warnNoNativePerformance();
      }
    }
  };
  items[5] = entry3;
  const entry4 = {
    key: "getEntries",
    value: function getEntries() {
      let getEntries;
      if (NativePerformanceCxx.default != null) {
        getEntries = _default.getEntries;
      }
      if (getEntries) {
        const _default2 = NativePerformanceCxx.default;
        const entries = _default2.getEntries();
        return entries.map(rawToPerformanceEntry.rawToPerformanceEntry);
      } else {
        const result = warnNoNativePerformance.warnNoNativePerformance();
        return [];
      }
    }
  };
  items[6] = entry4;
  const entry5 = {
    key: "getEntriesByType",
    value: function getEntriesByType(result) {
      if (result != null) {
        if (!closure_1_12.includes(result)) {
          const _console = console;
          console.warn("Deprecated API for given entry type.");
          return [];
        }
      }
      let getEntriesByType;
      if (NativePerformanceCxx.default != null) {
        getEntriesByType = _default.getEntriesByType;
      }
      if (getEntriesByType) {
        const _default2 = NativePerformanceCxx.default;
        const entriesByType = _default2.getEntriesByType(rawToPerformanceEntry.performanceEntryTypeToRaw(result));
        return entriesByType.map(rawToPerformanceEntry.rawToPerformanceEntry);
      } else {
        result = warnNoNativePerformance.warnNoNativePerformance();
        return [];
      }
    }
  };
  items[7] = entry5;
  const entry6 = {
    key: "getEntriesByName",
    value: function getEntriesByName(arg0, result) {
      if (result != null) {
        if (!closure_1_12.includes(result)) {
          const _console = console;
          console.warn("Deprecated API for given entry type.");
          return [];
        }
      }
      let getEntriesByName1;
      if (NativePerformanceCxx.default != null) {
        getEntriesByName1 = _default.getEntriesByName;
      }
      if (getEntriesByName1) {
        result = undefined;
        const getEntriesByName = NativePerformanceCxx.default.getEntriesByName;
        if (result != null) {
          result = rawToPerformanceEntry.performanceEntryTypeToRaw(result);
        }
        const entriesByName = getEntriesByName(arg0, result);
        return entriesByName.map(rawToPerformanceEntry.rawToPerformanceEntry);
      } else {
        const result1 = warnNoNativePerformance.warnNoNativePerformance();
        return [];
      }
    }
  };
  items[8] = entry6;
  return _createClass.default(Performance, items);
})();
let closure_13 = tmp6;
module_167.setPlatformObject(tmp6);

export default closure_13;
