// Module ID: 350
// Function ID: 5105
// Dependencies: [199, 8, 9, 14, 104, 19, 348, 342, 336]

// Module 350
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod336 from "module_336" /* 336 */;
import _mod342 from "module_342" /* 342 */;
import _readOnlyError from "_readOnlyError" /* 199 */;
import module_348 from "module_348" /* 348 */;

let closure_8;

function easeInOut() {
  const tmp = closure_8;
  if (!tmp) {
    const _default = _mod336.default;
    closure_8 = _default.inOut(_default.ease);
  }
  return closure_8;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
let closure_9 = ((arg0) => {
  class TimingAnimation {
    constructor(duration) {
      let easing;
      _classCallCheck.default(this, TimingAnimation);
      const items = [duration];
      const defaultResult1 = _callSuper.default(this, TimingAnimation, items);
      ({ toValue: tmp2._toValue, easing } = duration);
      if (easing == null) {
        easing = easeInOut();
      }
      defaultResult1._easing = easing;
      let num = duration.duration;
      if (num == null) {
        num = 500;
      }
      defaultResult1._duration = num;
      let num2 = duration.delay;
      if (num2 == null) {
        num2 = 0;
      }
      defaultResult1._delay = num2;
      defaultResult1._platformConfig = duration.platformConfig;
      return defaultResult1;
    }
  }
  _inherits.default(TimingAnimation, arg0);
  const entry = {
    key: "__getNativeAnimationConfig",
    value: function __getNativeAnimationConfig() {
      let num;
      const self = this;
      const items = [];
      const rounded = Math.round(this._duration / 16.666666666666668);
      for (let num = 0; num < rounded; num = num + 1) {
        let arr = items.push(self._easing(num / rounded));
      }
      items.push(self._easing(1));
      const obj = { type: "frames", frames: items, toValue: self._toValue, iterations: self.__iterations, platformConfig: self._platformConfig, debugID: self.__getDebugID() };
      return obj;
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "start",
    value: function start(_fromValue, _onUpdate, arg2, arg3, arg4) {
      const self = this;
      let closure_1 = arg4;
      const items = [_fromValue, _onUpdate, arg2, arg3, arg4];
      _superPropGet.default(self, "start", this, 3)(items);
      this._fromValue = _fromValue;
      this._onUpdate = _onUpdate;
      function start() {
        self._startTime = Date.now();
        if (!self.__startAnimationIfNative(closure_1)) {
          if (self._duration === 0) {
            self._onUpdate(self._toValue);
            const obj = { finished: true };
            self.__notifyAnimationEnd(obj);
          } else {
            const _requestAnimationFrame = requestAnimationFrame;
            self._animationFrame = requestAnimationFrame(() => self.onUpdate());
          }
        }
      }
      if (this._delay) {
        const _setTimeout = setTimeout;
        self._timeout = setTimeout(start, self._delay);
      } else {
        start();
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "onUpdate",
    value: function onUpdate() {
      let _fromValue;
      let _fromValue2;
      let _onUpdate;
      let _onUpdate2;
      const self = this;
      const timestamp = Date.now();
      if (timestamp >= this._startTime + this._duration) {
        if (self._duration === 0) {
          self._onUpdate(self._toValue);
        } else {
          ({ _onUpdate: _onUpdate2, _fromValue: _fromValue2 } = self);
          _onUpdate2(_fromValue2 + self._easing(1) * (self._toValue - self._fromValue));
        }
        const obj = { finished: true };
        self.__notifyAnimationEnd(obj);
      } else {
        ({ _onUpdate, _fromValue } = self);
        _onUpdate(_fromValue + self._easing((timestamp - self._startTime) / self._duration) * (self._toValue - self._fromValue));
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
      _superPropGet.default(TimingAnimation, "stop", this, 3)([]);
      clearTimeout(this._timeout);
      if (this._animationFrame != null) {
        TimingAnimation.cancelAnimationFrame(self._animationFrame);
      }
      self.__notifyAnimationEnd({ finished: false });
    }
  };
  items[3] = entry3;
  return _createClass.default(TimingAnimation, items);
})(_mod342);

export default closure_9;
