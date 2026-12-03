// Module ID: 197
// Function ID: 2857
// Dependencies: [198, 204]

// Module 197
import _mod198 from "module_198" /* 198 */;
import NativePerformanceCxx from "NativePerformanceCxx" /* 204 */;

const module_198 = _interopDefault(_mod198);
if (NativePerformanceCxx) {
  const prototype = _default.prototype;
  const self = this;
  const self2 = this;
  global.performance = new module_198.default();
  const _default1 = new module_198.default();
} else if (!global.performance) {
  let obj = {
    mark() {

      },
    measure() {

      },
    now() {
        let now = global.nativePerformanceNow;
        if (!now) {
          const _Date = Date;
          now = Date.now;
        }
        return now();
      }
  };
  global.performance = obj;
}
