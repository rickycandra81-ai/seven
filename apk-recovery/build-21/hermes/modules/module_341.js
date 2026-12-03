// Module ID: 341
// Function ID: 4950
// Dependencies: [8, 9, 14, 104, 19, 342]

// Module 341
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod342 from "module_342" /* 342 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
let closure_6 = ((arg0) => {
  class DecayAnimation {
    constructor(deceleration) {
      _classCallCheck.default(this, DecayAnimation);
      const items = [deceleration];
      const defaultResult1 = _callSuper.default(this, DecayAnimation, items);
      let num = deceleration.deceleration;
      if (num == null) {
        num = 0.998;
      }
      defaultResult1._deceleration = num;
      ({ velocity: tmp2._velocity, platformConfig: tmp2._platformConfig } = deceleration);
      return defaultResult1;
    }
  }
  _inherits.default(DecayAnimation, arg0);
  const entry = {
    key: "__getNativeAnimationConfig",
    value: function __getNativeAnimationConfig() {
      const obj = { type: "decay", deceleration: this._deceleration, velocity: this._velocity, iterations: this.__iterations, platformConfig: this._platformConfig, debugID: this.__getDebugID() };
      return obj;
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "start",
    value: function start(_lastValue, _onUpdate, arg2, arg3, __makeNative) {
      const self = this;
      const items = [_lastValue, _onUpdate, arg2, arg3, __makeNative];
      _superPropGet.default(self, "start", this, 3)(items);
      this._lastValue = _lastValue;
      this._fromValue = _lastValue;
      this._onUpdate = _onUpdate;
      this._startTime = Date.now();
      if (!this.__startAnimationIfNative(__makeNative)) {
        const _requestAnimationFrame = requestAnimationFrame;
        this._animationFrame = requestAnimationFrame(() => self.onUpdate());
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "onUpdate",
    value: function onUpdate() {
      const self = this;
      const result = this._velocity / (1 - this._deceleration);
      const sum = this._fromValue + result * (1 - Math.exp(-1 - this._deceleration * (Date.now() - this._startTime)));
      this._onUpdate(sum);
      if (Math.abs(this._lastValue - sum) < 0.1) {
        const obj = { finished: true };
        self.__notifyAnimationEnd(obj);
      } else {
        self._lastValue = sum;
        if (self.__active) {
          const _requestAnimationFrame = requestAnimationFrame;
          const onUpdate = self.onUpdate;
          self._animationFrame = requestAnimationFrame(onUpdate.bind(self));
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "stop",
    value: function stop() {
      const self = this;
      _superPropGet.default(DecayAnimation, "stop", this, 3)([]);
      if (this._animationFrame != null) {
        DecayAnimation.cancelAnimationFrame(self._animationFrame);
      }
      self.__notifyAnimationEnd({ finished: false });
    }
  };
  items[3] = entry3;
  return _createClass.default(DecayAnimation, items);
})(_mod342);

export default closure_6;
