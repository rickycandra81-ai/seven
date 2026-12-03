// Module ID: 315
// Function ID: 4499
// Dependencies: [8, 9]

// Module 315
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const tmp3 = (() => {
  class PressabilityPerformanceEventEmitter {
    constructor() {
      PressabilityPerformanceEventEmitter.default(this, PressabilityPerformanceEventEmitter);
      this._listeners = [];
    }
  }
  const entry = {
    key: "addListener",
    value: function addListener(arg0) {
      const _listeners = this._listeners;
      _listeners.push(arg0);
    }
  };
  const items = [entry, , ];
  const entry1 = {
    key: "removeListener",
    value: function removeListener(arg0) {
      const _listeners = this._listeners;
      const index = _listeners.indexOf(arg0);
      if (index > -1) {
        const _listeners1 = this._listeners;
        _listeners1.splice(index, 1);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "emitEvent",
    value: function emitEvent(fn) {
      if (this._listeners.length !== 0) {
        let closure_0 = fn();
        const _listeners = tmp._listeners;
        const item = _listeners.forEach((fn) => fn(closure_0));
      }
    }
  };
  items[2] = entry2;
  return _createClass.default(PressabilityPerformanceEventEmitter, items);
})();
let closure_2 = new tmp3();
new tmp3();

export default closure_2;
