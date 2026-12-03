// Module ID: 205
// Function ID: 2925
// Name: rawToPerformanceEntry
// Dependencies: [201, 206, 203, 207, 208]
// Exports: performanceEntryTypeToRaw, rawToPerformanceEntry

// Module 205 (rawToPerformanceEntry)
import module_201 from "module_201" /* 201 */;
import module_206 from "module_206" /* 206 */;
import module_203 from "module_203" /* 203 */;
import module_207 from "module_207" /* 207 */;
import module_208 from "module_208" /* 208 */;

function rawToPerformanceEntryType(entryType) {
  if (constants.MARK === entryType) {
    return "mark";
  } else if (constants.MEASURE === entryType) {
    return "measure";
  } else if (constants.EVENT === entryType) {
    return "event";
  } else if (constants.LONGTASK === entryType) {
    return "longtask";
  } else if (constants.RESOURCE === entryType) {
    return "resource";
  } else {
    const _TypeError = TypeError;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("rawToPerformanceEntryType: unexpected performance entry type received: " + entryType);
    throw typeError;
  }
}
const constants = { MARK: 1, MEASURE: 2, EVENT: 3, LONGTASK: 4, RESOURCE: 5 };

export const RawPerformanceEntryTypeValues = closure_5;
export function rawToPerformanceEntry(entryType) {
  let fetchStart;
  let num;
  let num2;
  let num3;
  let num4;
  let num5;
  entryType = entryType.entryType;
  if (constants.EVENT === entryType) {
    const PerformanceEventTiming = module_201.PerformanceEventTiming;
    const obj4 = {};
    ({ name: obj6.name, startTime: obj6.startTime, duration: obj6.duration, processingStart: obj6.processingStart, processingEnd: obj6.processingEnd, interactionId: obj6.interactionId } = entryType);
    const prototype6 = PerformanceEventTiming.prototype;
    const self11 = this;
    const self12 = this;
    const performanceEventTiming = new PerformanceEventTiming(obj4);
    return performanceEventTiming;
  } else if (constants.LONGTASK === entryType) {
    const PerformanceLongTaskTiming = module_206.PerformanceLongTaskTiming;
    ({ startTime: obj5.startTime, duration: obj5.duration } = entryType);
    const prototype5 = PerformanceLongTaskTiming.prototype;
    const self9 = this;
    const self10 = this;
    const obj11 = { name: entryType.name, entryType: rawToPerformanceEntryType(entryType.entryType) };
    const performanceLongTaskTiming = new PerformanceLongTaskTiming(obj11);
    return performanceLongTaskTiming;
  } else if (constants.MARK === entryType) {
    const PerformanceMark = module_208.PerformanceMark;
    const prototype4 = PerformanceMark.prototype;
    const self7 = this;
    const self8 = this;
    const obj12 = { startTime: entryType.startTime };
    const performanceMark = new PerformanceMark(entryType.name, obj12);
    return performanceMark;
  } else if (constants.MEASURE === entryType) {
    const PerformanceMeasure = module_208.PerformanceMeasure;
    const obj13 = {};
    ({ startTime: obj3.startTime, duration: obj3.duration } = entryType);
    const prototype3 = PerformanceMeasure.prototype;
    const self5 = this;
    const self6 = this;
    const performanceMeasure = new PerformanceMeasure(entryType.name, obj13);
    return performanceMeasure;
  } else if (constants.RESOURCE === entryType) {
    const PerformanceResourceTiming = module_207.PerformanceResourceTiming;
    const obj14 = { fetchStart, requestStart: num, connectStart: num2, connectEnd: num3, responseStart: num4, responseEnd: num5, responseStatus: entryType.responseStatus };
    ({ name: obj2.name, startTime: obj2.startTime, duration: obj2.duration, fetchStart } = entryType);
    if (fetchStart == null) {
      fetchStart = 0;
    }
    num = entryType.requestStart;
    if (num == null) {
      num = 0;
    }
    num2 = entryType.connectStart;
    if (num2 == null) {
      num2 = 0;
    }
    num3 = entryType.connectEnd;
    if (num3 == null) {
      num3 = 0;
    }
    num4 = entryType.responseStart;
    if (num4 == null) {
      num4 = 0;
    }
    num5 = entryType.responseEnd;
    if (num5 == null) {
      num5 = 0;
    }
    const prototype2 = PerformanceResourceTiming.prototype;
    const self3 = this;
    const self4 = this;
    const performanceResourceTiming = new PerformanceResourceTiming(obj14);
    return performanceResourceTiming;
  } else {
    const PerformanceEntry = module_203.PerformanceEntry;
    const obj = { name: entryType.name, entryType: rawToPerformanceEntryType(entryType.entryType) };
    ({ startTime: obj.startTime, duration: obj.duration } = entryType);
    const prototype = PerformanceEntry.prototype;
    const self = this;
    const self2 = this;
    const performanceEntry = new PerformanceEntry(obj);
    return performanceEntry;
  }
}
export { rawToPerformanceEntryType };
export function performanceEntryTypeToRaw(result) {
  if ("mark" === result) {
    return constants.MARK;
  } else if ("measure" === result) {
    return constants.MEASURE;
  } else if ("event" === result) {
    return constants.EVENT;
  } else if ("longtask" === result) {
    return constants.LONGTASK;
  } else if ("resource" === result) {
    return constants.RESOURCE;
  } else {
    const _TypeError = TypeError;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("performanceEntryTypeToRaw: unexpected performance entry type received: " + result);
    throw typeError;
  }
}
