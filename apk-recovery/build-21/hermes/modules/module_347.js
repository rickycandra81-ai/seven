// Module ID: 347
// Function ID: 5058
// Dependencies: [199, 8, 9, 14, 104, 19, 348, 349, 342, 51]

// Module 347
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod342 from "module_342" /* 342 */;
import _mod349 from "module_349" /* 349 */;
import _readOnlyError from "_readOnlyError" /* 199 */;
import module_348 from "module_348" /* 348 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const module_349 = _interopNamespace(_mod349);
const module_342 = _interopDefault(_mod342);
const invariant = _interopDefault(invariant2);
let closure_8 = ((module_342) => {
  class SpringAnimation {
    constructor(overshootClamping) {
      let delay;
      _classCallCheck.default(this, SpringAnimation);
      const items = [overshootClamping];
      const defaultResult1 = _callSuper.default(this, SpringAnimation, items);
      let flag = overshootClamping.overshootClamping;
      if (flag == null) {
        flag = false;
      }
      defaultResult1._overshootClamping = flag;
      let num = overshootClamping.restDisplacementThreshold;
      if (num == null) {
        num = 0.001;
      }
      defaultResult1._restDisplacementThreshold = num;
      let num2 = overshootClamping.restSpeedThreshold;
      if (num2 == null) {
        num2 = 0.001;
      }
      defaultResult1._restSpeedThreshold = num2;
      let num3 = overshootClamping.velocity;
      if (num3 == null) {
        num3 = 0;
      }
      defaultResult1._initialVelocity = num3;
      let num4 = overshootClamping.velocity;
      if (num4 == null) {
        num4 = 0;
      }
      defaultResult1._lastVelocity = num4;
      ({ toValue: tmp2._toValue, delay } = overshootClamping);
      if (delay == null) {
        delay = 0;
      }
      defaultResult1._delay = delay;
      defaultResult1._platformConfig = overshootClamping.platformConfig;
      if (overshootClamping.stiffness === undefined) {
        if (overshootClamping.damping === undefined) {
          if (overshootClamping.mass === undefined) {
            if (overshootClamping.bounciness === undefined) {
              if (overshootClamping.speed === undefined) {
                let num5 = overshootClamping.tension;
                const fromOrigamiTensionAndFriction = module_349.fromOrigamiTensionAndFriction;
                if (num5 == null) {
                  num5 = 40;
                }
                let num6 = overshootClamping.friction;
                if (num6 == null) {
                  num6 = 7;
                }
                const result = fromOrigamiTensionAndFriction(num5, num6);
                ({ stiffness: tmp2._stiffness, damping: tmp2._damping } = result);
                defaultResult1._mass = 1;
              }
            }
            let tmp6 = overshootClamping.tension === undefined;
            const _default = invariant.default;
            if (tmp6) {
              tmp6 = overshootClamping.friction === undefined;
            }
            if (tmp6) {
              tmp6 = overshootClamping.stiffness === undefined;
            }
            if (tmp6) {
              tmp6 = overshootClamping.damping === undefined;
            }
            if (tmp6) {
              tmp6 = overshootClamping.mass === undefined;
            }
            _default(tmp6, "You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one");
            let num8 = overshootClamping.bounciness;
            const fromBouncinessAndSpeed = module_349.fromBouncinessAndSpeed;
            if (num8 == null) {
              num8 = 8;
            }
            let num9 = overshootClamping.speed;
            if (num9 == null) {
              num9 = 12;
            }
            const result1 = fromBouncinessAndSpeed(num8, num9);
            ({ stiffness: tmp2._stiffness, damping: tmp2._damping } = result1);
            defaultResult1._mass = 1;
          }
          invariant.default(defaultResult1._stiffness > 0, "Stiffness value must be greater than 0");
          invariant.default(defaultResult1._damping > 0, "Damping value must be greater than 0");
          invariant.default(defaultResult1._mass > 0, "Mass value must be greater than 0");
          return defaultResult1;
        }
      }
      let tmp10 = overshootClamping.bounciness === undefined;
      const _default2 = invariant.default;
      if (tmp10) {
        tmp10 = overshootClamping.speed === undefined;
      }
      if (tmp10) {
        tmp10 = overshootClamping.tension === undefined;
      }
      if (tmp10) {
        tmp10 = overshootClamping.friction === undefined;
      }
      _default2(tmp10, "You can define one of bounciness/speed, tension/friction, or stiffness/damping/mass, but not more than one");
      let num11 = overshootClamping.stiffness;
      if (num11 == null) {
        num11 = 100;
      }
      defaultResult1._stiffness = num11;
      let num12 = overshootClamping.damping;
      if (num12 == null) {
        num12 = 10;
      }
      defaultResult1._damping = num12;
      let num13 = overshootClamping.mass;
      if (num13 == null) {
        num13 = 1;
      }
      defaultResult1._mass = num13;
    }
  }
  _inherits.default(SpringAnimation, module_342);
  const entry = {
    key: "__getNativeAnimationConfig",
    value: function __getNativeAnimationConfig() {
      let _lastVelocity;
      const self = this;
      const obj = { type: "spring", overshootClamping: this._overshootClamping, restDisplacementThreshold: this._restDisplacementThreshold, restSpeedThreshold: this._restSpeedThreshold, stiffness: this._stiffness, damping: this._damping, mass: this._mass, initialVelocity: _lastVelocity, debugID: self.__getDebugID() };
      _lastVelocity = this._initialVelocity;
      if (_lastVelocity == null) {
        _lastVelocity = self._lastVelocity;
      }
      ({ _toValue: obj.toValue, __iterations: obj.iterations, _platformConfig: obj.platformConfig } = self);
      return obj;
    }
  };
  let items = [entry, , , , ];
  const entry1 = {
    key: "start",
    value: function start(_startPosition, _onUpdate, arg2, getInternalState, arg4) {
      const self = this;
      let closure_1 = arg4;
      const items = [_startPosition, _onUpdate, arg2, getInternalState, arg4];
      _superPropGet.default(self, "start", this, 3)(items);
      this._startPosition = _startPosition;
      this._lastPosition = this._startPosition;
      this._onUpdate = _onUpdate;
      this._lastTime = Date.now();
      this._frameTime = 0;
      if (getInternalState instanceof self) {
        const internalState = getInternalState.getInternalState();
        ({ lastPosition: self._lastPosition, lastVelocity: self._lastVelocity } = internalState);
        self._initialVelocity = self._lastVelocity;
        self._lastTime = internalState.lastTime;
      }
      function start() {
        if (!self.__startAnimationIfNative(closure_1)) {
          self.onUpdate();
        }
      }
      if (self._delay) {
        const _setTimeout = setTimeout;
        self._timeout = setTimeout(start, self._delay);
      } else {
        start();
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "getInternalState",
    value: function getInternalState() {
      return { lastPosition: this._lastPosition, lastVelocity: this._lastVelocity, lastTime: this._lastTime };
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "onUpdate",
    value: function onUpdate() {
      let _mass;
      let _stiffness;
      let diff1;
      let diff2;
      const self = this;
      let timestamp = Date.now();
      if (timestamp > this._lastTime + 64) {
        timestamp = self._lastTime + 64;
      }
      self._frameTime = self._frameTime + (timestamp - self._lastTime) / 1000;
      ({ _mass, _stiffness } = self);
      const result = self._damping / (2 * Math.sqrt(_stiffness * _mass));
      const sqrtResult = Math.sqrt(_stiffness / _mass);
      const result1 = sqrtResult * Math.sqrt(1 - result * result);
      const diff = self._toValue - self._startPosition;
      const _frameTime = self._frameTime;
      if (result < 1) {
        const _Math2 = Math;
        const expResult = Math.exp(-result * sqrtResult * _frameTime);
        const _Math3 = Math;
        const _toValue = self._toValue;
        const result2 = (tmp2 + result * sqrtResult * diff) / result1;
        const _Math4 = Math;
        const result3 = result2 * Math.sin(result1 * _frameTime);
        diff1 = _toValue - expResult * (result3 + diff * Math.cos(result1 * _frameTime));
        const _Math5 = Math;
        const result4 = result * sqrtResult * expResult;
        const _Math6 = Math;
        const result5 = Math.sin(result1 * _frameTime) * (tmp2 + result * sqrtResult * diff) / result1;
        const _Math7 = Math;
        const sum = result5 + diff * Math.cos(result1 * _frameTime);
        const _Math8 = Math;
        const result6 = Math.cos(result1 * _frameTime) * (tmp2 + result * sqrtResult * diff);
        const result7 = result1 * diff;
        diff2 = result4 * sum - expResult * (result6 - result7 * Math.sin(result1 * _frameTime));
      } else {
        const _Math = Math;
        const expResult1 = Math.exp(-sqrtResult * _frameTime);
        diff1 = self._toValue - expResult1 * (diff + (tmp2 + sqrtResult * diff) * _frameTime);
        diff2 = expResult1 * (tmp2 * (_frameTime * sqrtResult - 1) + _frameTime * diff * (sqrtResult * sqrtResult));
      }
      self._lastTime = timestamp;
      self._lastPosition = diff1;
      self._lastVelocity = diff2;
      self._onUpdate(diff1);
      if (self.__active) {
        let flag = false;
        if (self._overshootClamping) {
          flag = false;
          if (self._stiffness !== 0) {
            if (self._startPosition < self._toValue) {
              flag = diff1 > self._toValue;
            } else {
              flag = diff1 < self._toValue;
            }
          }
        }
        const _Math9 = Math;
        Math.abs(diff2) <= self._restSpeedThreshold;
        if (self._stiffness !== 0) {
          const _Math10 = Math;
          Math.abs(self._toValue - diff1) <= self._restDisplacementThreshold;
        }
        if (!flag) {
          const _requestAnimationFrame = requestAnimationFrame;
          const onUpdate = self.onUpdate;
          self._animationFrame = requestAnimationFrame(onUpdate.bind(self));
        }
        if (self._stiffness !== 0) {
          self._lastPosition = self._toValue;
          self._lastVelocity = 0;
          self._onUpdate(self._toValue);
        }
        const obj = { finished: true };
        self.__notifyAnimationEnd(obj);
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "stop",
    value: function stop() {
      const self = this;
      _superPropGet.default(SpringAnimation, "stop", this, 3)([]);
      clearTimeout(this._timeout);
      if (this._animationFrame != null) {
        SpringAnimation.cancelAnimationFrame(self._animationFrame);
      }
      self.__notifyAnimationEnd({ finished: false });
    }
  };
  items[4] = entry4;
  return _createClass.default(SpringAnimation, items);
})(module_342.default);

export default closure_8;
