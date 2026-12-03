// Module ID: 103
// Function ID: 1571
// Dependencies: [8, 9, 14, 104, 19, 55, 107]

// Module 103
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod107 from "module_107" /* 107 */;
import module_55 from "module_55" /* 55 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((arg0) => {
  class RCTDeviceEventEmitterImpl {
    constructor() {
      RCTDeviceEventEmitterImpl.default(this, RCTDeviceEventEmitterImpl);
      return _callSuper.default(this, RCTDeviceEventEmitterImpl, arguments);
    }
  }
  let defaultResult = _inherits.default(RCTDeviceEventEmitterImpl, arg0);
  const entry = {
    key: "emit",
    value: function emit(arg0) {
      let num2;
      let closure_0 = arg0;
      module_55.beginEvent(() => "RCTDeviceEventEmitter.emit#" + closure_0);
      const length = arguments.length;
      const _Array = Array;
      let num = 0;
      if (length > 1) {
        num = length - 1;
      }
      const _Array1 = new _Array(num);
      for (let num2 = 1; num2 < length; num2 = num2 + 1) {
        _Array1[num2 - 1] = arguments[num2];
      }
      const items = [arg0];
      const defaultResult = _superPropGet.default(closure_0, "emit", this, 3);
      HermesBuiltin.arraySpread(items, _Array1, 1);
      defaultResult(items);
      module_55.endEvent();
    }
  };
  let items = [entry];
  return _createClass.default(RCTDeviceEventEmitterImpl, items);
})(_mod107);
const tmp32 = new tmp3();
Object.defineProperty(global, "__rctDeviceEventEmitter", { configurable: true, value: tmp32 });
let closure_6 = tmp32;

export default closure_6;
