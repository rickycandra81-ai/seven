// Module ID: 201
// Function ID: 2887
// Dependencies: [8, 9, 14, 104, 19, 108, 109, 202, 203, 204]

// Module 201
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import NativePerformanceCxx2 from "NativePerformanceCxx" /* 204 */;
import warnNoNativePerformance from "warnNoNativePerformance" /* 202 */;
import module_203 from "module_203" /* 203 */;

let c13;

function getCachedEventCounts() {
  const tmp = c13;
  if (tmp) {
    return c13;
  } else {
    if (NativePerformanceCxx.default) {
      let getEventCounts1;
      if (NativePerformanceCxx.default != null) {
        getEventCounts1 = _default.getEventCounts;
      }
      if (getEventCounts1) {
        const _Map2 = Map;
        const getEventCounts = NativePerformanceCxx.default.getEventCounts;
        let eventCounts;
        if (getEventCounts != null) {
          eventCounts = getEventCounts();
        }
        if (eventCounts == null) {
          eventCounts = [];
        }
        const prototype2 = _Map2.prototype;
        const self3 = this;
        const self4 = this;
        const _Map21 = new _Map2(eventCounts);
        c13 = _Map21;
        global.queueMicrotask(() => {
          c13 = null;
        });
        return _Map21;
      }
    }
    const result = warnNoNativePerformance.warnNoNativePerformance();
    const _Map = Map;
    const self = this;
    const self2 = this;
    const map = new Map();
    c13 = map;
    return map;
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const NativePerformanceCxx = _interopDefault(NativePerformanceCxx2);
const field = _classPrivateFieldKey.default("processingStart");
const field2 = _classPrivateFieldKey.default("processingEnd");
const field3 = _classPrivateFieldKey.default("interactionId");
let closure_12 = ((PerformanceEntry) => {
  class PerformanceEventTiming {
    constructor(name) {
      let num;
      let num2;
      _classCallCheck.default(this, PerformanceEventTiming);
      const obj = { name: name.name, entryType: "event", startTime: num, duration: num2 };
      num = name.startTime;
      const _default = _callSuper.default;
      const tmp = PerformanceEventTiming;
      if (num == null) {
        num = 0;
      }
      num2 = name.duration;
      if (num2 == null) {
        num2 = 0;
      }
      const items = [obj];
      const _defaultResult = _default(this, tmp, items);
      Object.defineProperty(_defaultResult, closure_1_9, { writable: true, value: undefined });
      Object.defineProperty(_defaultResult, closure_1_10, { writable: true, value: undefined });
      Object.defineProperty(_defaultResult, closure_1_11, { writable: true, value: undefined });
      let num3 = name.processingStart;
      const defaultResult1 = _classPrivateFieldBase.default(_defaultResult, closure_1_9);
      const tmp4 = closure_1_9;
      if (num3 == null) {
        num3 = 0;
      }
      defaultResult1[tmp4] = num3;
      let num4 = name.processingEnd;
      const defaultResult2 = _classPrivateFieldBase.default(_defaultResult, closure_1_10);
      const tmp9 = closure_1_10;
      if (num4 == null) {
        num4 = 0;
      }
      defaultResult2[tmp9] = num4;
      let num5 = name.interactionId;
      const defaultResult3 = _classPrivateFieldBase.default(_defaultResult, closure_1_11);
      const tmp11 = closure_1_11;
      if (num5 == null) {
        num5 = 0;
      }
      defaultResult3[tmp11] = num5;
      return _defaultResult;
    }
  }
  _inherits.default(PerformanceEventTiming, PerformanceEntry);
  let obj = {
    key: "processingStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
    }
  };
  let items = [obj, , , ];
  const obj2 = {
    key: "processingEnd",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_10)[closure_1_10];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "interactionId",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_11)[closure_1_11];
    }
  };
  items[2] = obj3;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      const obj = {};
      const merged = Object.assign(_superPropGet.default(PerformanceEventTiming, "toJSON", this, 3)([]));
      obj["processingStart"] = _classPrivateFieldBase.default(this, closure_1_9)[closure_1_9];
      obj["processingEnd"] = _classPrivateFieldBase.default(this, closure_1_10)[closure_1_10];
      obj["interactionId"] = _classPrivateFieldBase.default(this, closure_1_11)[closure_1_11];
      return obj;
    }
  };
  items[3] = entry;
  return _createClass.default(PerformanceEventTiming, items);
})(module_203.PerformanceEntry);
let closure_14 = (() => {
  class EventCounts {
    constructor() {
      _classCallCheck.default(this, EventCounts);
    }
  }
  let obj = {
    key: "size",
    get() {
      return getCachedEventCounts().size;
    }
  };
  const items = [obj, , , , , , ];
  const entry = {
    key: "entries",
    value: function entries() {
      const obj = getCachedEventCounts();
      return obj.entries();
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "forEach",
    value: function forEach(arg0) {
      const arr = getCachedEventCounts();
      return arr.forEach(arg0);
    }
  };
  items[2] = entry1;
  const entry2 = {
    key: "get",
    value: function get(arg0) {
      const obj = getCachedEventCounts();
      return obj.get(arg0);
    }
  };
  items[3] = entry2;
  const entry3 = {
    key: "has",
    value: function has(arg0) {
      const obj = getCachedEventCounts();
      return obj.has(arg0);
    }
  };
  items[4] = entry3;
  const entry4 = {
    key: "keys",
    value: function keys() {
      const obj = getCachedEventCounts();
      return obj.keys();
    }
  };
  items[5] = entry4;
  const entry5 = {
    key: "values",
    value: function values() {
      const obj = getCachedEventCounts();
      return obj.values();
    }
  };
  items[6] = entry5;
  return _createClass.default(EventCounts, items);
})();
const PerformanceEventTiming_export = closure_12;
const EventCounts_export = closure_14;

export { PerformanceEventTiming_export as PerformanceEventTiming };
export { EventCounts_export as EventCounts };
