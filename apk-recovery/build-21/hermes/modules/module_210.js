// Module ID: 210
// Function ID: 2971
// Dependencies: [8, 9, 108, 109, 167]

// Module 210
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_167 from "module_167" /* 167 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("startTime");
const field2 = _classPrivateFieldKey.default("endTime");
const field3 = _classPrivateFieldKey.default("initializeRuntimeStart");
const field4 = _classPrivateFieldKey.default("initializeRuntimeEnd");
const field5 = _classPrivateFieldKey.default("executeJavaScriptBundleEntryPointStart");
const field6 = _classPrivateFieldKey.default("executeJavaScriptBundleEntryPointEnd");
const tmp3 = (() => {
  class ReactNativeStartupTiming {
    constructor(startTime) {
      const self = this;
      ReactNativeStartupTiming.default(this, ReactNativeStartupTiming);
      Object.defineProperty(this, closure_1_3, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_4, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_5, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_6, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_7, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_8, { writable: true, value: undefined });
      if (startTime != null) {
        _classPrivateFieldBase.default(self, closure_1_3)[closure_1_3] = startTime.startTime;
        _classPrivateFieldBase.default(self, closure_1_4)[closure_1_4] = startTime.endTime;
        _classPrivateFieldBase.default(self, closure_1_5)[closure_1_5] = startTime.initializeRuntimeStart;
        _classPrivateFieldBase.default(self, closure_1_6)[closure_1_6] = startTime.initializeRuntimeEnd;
        _classPrivateFieldBase.default(self, closure_1_7)[closure_1_7] = startTime.executeJavaScriptBundleEntryPointStart;
        _classPrivateFieldBase.default(self, closure_1_8)[closure_1_8] = startTime.executeJavaScriptBundleEntryPointEnd;
      }
    }
  }
  const items = [, , , , , ];
  const obj = {
    key: "startTime",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "endTime",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "initializeRuntimeStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "initializeRuntimeEnd",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "executeJavaScriptBundleEntryPointStart",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "executeJavaScriptBundleEntryPointEnd",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_8)[closure_1_8];
    }
  };
  items[5] = obj6;
  return _createClass.default(ReactNativeStartupTiming, items);
})();
let closure_9 = tmp3;
module_167.setPlatformObject(tmp3);

export default closure_9;
