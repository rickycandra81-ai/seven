// Module ID: 209
// Function ID: 2963
// Dependencies: [8, 9, 108, 109, 167]

// Module 209
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_167 from "module_167" /* 167 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("jsHeapSizeLimit");
const field2 = _classPrivateFieldKey.default("totalJSHeapSize");
const field3 = _classPrivateFieldKey.default("usedJSHeapSize");
const tmp3 = (() => {
  class MemoryInfo {
    constructor(jsHeapSizeLimit) {
      const self = this;
      MemoryInfo.default(this, MemoryInfo);
      Object.defineProperty(this, closure_1_3, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_4, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_5, { writable: true, value: undefined });
      if (jsHeapSizeLimit != null) {
        _classPrivateFieldBase.default(self, closure_1_3)[closure_1_3] = jsHeapSizeLimit.jsHeapSizeLimit;
        _classPrivateFieldBase.default(self, closure_1_4)[closure_1_4] = jsHeapSizeLimit.totalJSHeapSize;
        _classPrivateFieldBase.default(self, closure_1_5)[closure_1_5] = jsHeapSizeLimit.usedJSHeapSize;
      }
    }
  }
  const items = [, , ];
  const obj = {
    key: "jsHeapSizeLimit",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "totalJSHeapSize",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "usedJSHeapSize",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  items[2] = obj3;
  return _createClass.default(MemoryInfo, items);
})();
let closure_6 = tmp3;
module_167.setPlatformObject(tmp3);

export default closure_6;
