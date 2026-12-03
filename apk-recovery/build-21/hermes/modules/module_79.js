// Module ID: 79
// Function ID: 1348
// Dependencies: [80, 81, 82, 101]

// Module 79
import _mod80 from "module_80" /* 80 */;
import _mod81 from "module_81" /* 81 */;
import _mod82 from "module_82" /* 82 */;
import _mod101 from "module_101" /* 101 */;

const module_80 = _interopDefault(_mod80);
const module_81 = _interopDefault(_mod81);
let closure_0 = _mod82.default;
const _default = _mod101.default;
let roundToNearestPixelResult = _default.roundToNearestPixel(0.4);
if (roundToNearestPixelResult === 0) {
  roundToNearestPixelResult = 1 / _default.get();
}
const rect = { position: "absolute", left: 0, right: 0, top: 0, bottom: 0 };
let obj2 = {
  hairlineWidth: roundToNearestPixelResult,
  absoluteFill: rect,
  absoluteFillObject: rect,
  compose: module_80.default,
  flatten: module_81.default,
  setStyleAttributePreprocessor(c5, process) {
    let obj;
    if (closure_0[c5] === true) {
      obj = { process };
      obj2 = { process };
    } else if (typeof closure_0[c5] === "object") {
      obj = {};
      const merged = Object.assign(closure_0[c5]);
      obj["process"] = process;
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.error("" + c5 + " is not a valid style attribute");
    }
    closure_0[c5] = obj;
  },
  create(arg0) {
    return arg0;
  }
};

export default obj2;
