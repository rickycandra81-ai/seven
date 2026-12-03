// Module ID: 309
// Function ID: 4434
// Dependencies: [8, 9, 310, 313, 128, 307, 89, 314, 315, 51]

// Module 309
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _mod128 from "module_128" /* 128 */;
import SoundManager2 from "SoundManager" /* 310 */;
import _mod313 from "module_313" /* 313 */;
import _mod315 from "module_315" /* 315 */;
import module_307 from "normalizeRect" /* 307 */;
import "get Version";
import get_Version from "module_314" /* 314 */;

let _self;

function normalizeDelay(arg0) {
  let tmp = arg0;
  let num = 0;
  if (arguments.length > 1) {
    num = 0;
    if (arguments[1] !== undefined) {
      num = arguments[1];
    }
  }
  let num2 = 0;
  if (arguments.length > 2) {
    num2 = 0;
    if (arguments[2] !== undefined) {
      num2 = arguments[2];
    }
  }
  const _Math = Math;
  if (tmp == null) {
    tmp = num2;
  }
  return max(num, tmp);
}
function convertPointerEventToMouseEvent(nativeEvent) {
  let clientX;
  let clientY;
  ({ clientX, clientY } = nativeEvent.nativeEvent);
  const obj = {};
  const merged = Object.assign(nativeEvent);
  const obj2 = { clientX, clientY, pageX: clientX, pageY: clientY, timestamp: nativeEvent.timeStamp };
  obj["nativeEvent"] = obj2;
  return obj;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const SoundManager = _interopDefault(SoundManager2);
const module_313 = _interopDefault(_mod313);
const module_128 = _interopDefault(_mod128);
const module_315 = _interopDefault(_mod315);
const invariant = _interopDefault(invariant2);
let closure_8 = Object.freeze({ NOT_RESPONDER: { DELAY: "ERROR", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "ERROR", RESPONDER_TERMINATED: "ERROR", ENTER_PRESS_RECT: "ERROR", LEAVE_PRESS_RECT: "ERROR", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_INACTIVE_PRESS_IN: { DELAY: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_INACTIVE_PRESS_OUT: { DELAY: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_ACTIVE_PRESS_IN: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN" }, RESPONDER_ACTIVE_PRESS_OUT: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, RESPONDER_ACTIVE_LONG_PRESS_IN: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN" }, RESPONDER_ACTIVE_LONG_PRESS_OUT: { DELAY: "ERROR", RESPONDER_GRANT: "ERROR", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN", LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", LONG_PRESS_DETECTED: "ERROR" }, ERROR: { DELAY: "NOT_RESPONDER", RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_RELEASE: "NOT_RESPONDER", RESPONDER_TERMINATED: "NOT_RESPONDER", ENTER_PRESS_RECT: "NOT_RESPONDER", LEAVE_PRESS_RECT: "NOT_RESPONDER", LONG_PRESS_DETECTED: "NOT_RESPONDER" } });
function isActiveSignal(arg0) {
  return arg0 === "RESPONDER_ACTIVE_PRESS_IN" || arg0 === "RESPONDER_ACTIVE_LONG_PRESS_IN";
}
function isActivationSignal(arg0) {
  return arg0 === "RESPONDER_ACTIVE_PRESS_OUT" || arg0 === "RESPONDER_ACTIVE_PRESS_IN";
}
function isPressInSignal(arg0) {
  return arg0 === "RESPONDER_INACTIVE_PRESS_IN" || arg0 === "RESPONDER_ACTIVE_PRESS_IN" || arg0 === "RESPONDER_ACTIVE_LONG_PRESS_IN";
}
function isTerminalSignal(arg0) {
  return arg0 === "RESPONDER_TERMINATED" || arg0 === "RESPONDER_RELEASE";
}
let closure_13 = { bottom: 30, left: 20, right: 20, top: 20 };
let c14 = 10;
let closure_15 = (() => {
  class Pressability {
    constructor(_config) {
      const self = this;
      Pressability.default(this, self);
      this._eventHandlers = null;
      this._hoverInDelayTimeout = null;
      this._hoverOutDelayTimeout = null;
      this._isHovered = false;
      this._longPressDelayTimeout = null;
      this._pressDelayTimeout = null;
      this._pressOutDelayTimeout = null;
      this._responderID = null;
      this._responderRegion = null;
      this._touchState = "NOT_RESPONDER";
      this._measureCallback = (arg0, arg1, arg2, arg3, left, top) => {
        self._responderRegion = { bottom: top + arg3, left, right: left + arg2, top };
      };
      this.configure(_config);
    }
  }
  const entry = {
    key: "configure",
    value: function configure(_config) {
      this._config = _config;
    }
  };
  const items = [entry, , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "reset",
    value: function reset() {
      const result = this._cancelHoverInDelayTimeout();
      const result1 = this._cancelHoverOutDelayTimeout();
      const result2 = this._cancelLongPressDelayTimeout();
      const result3 = this._cancelPressDelayTimeout();
      const result4 = this._cancelPressOutDelayTimeout();
      this._config = Object.freeze({});
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "getEventHandlers",
    value: function getEventHandlers() {
      const self = this;
      if (this._eventHandlers == null) {
        self._eventHandlers = self._createEventHandlers();
      }
      return self._eventHandlers;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_createEventHandlers",
    value: function _createEventHandlers() {
      const self = this;
      const obj = {
        onBlur(arg0) {
          const onBlur = self._config.onBlur;
          if (onBlur != null) {
            onBlur(arg0);
          }
        },
        onFocus(arg0) {
          const onFocus = self._config.onFocus;
          if (onFocus != null) {
            onFocus(arg0);
          }
        }
      };
      const obj2 = {
        onStartShouldSetResponder() {
          let flag = !self._config.disabled;
          if (flag == null) {
            flag = true;
          }
          return flag;
        },
        onResponderGrant(persist) {
          _self = persist;
          persist.persist();
          const result = _self._cancelPressOutDelayTimeout();
          _self._responderID = persist.currentTarget;
          _self._touchState = "NOT_RESPONDER";
          _self._receiveSignal("RESPONDER_GRANT", persist);
          const tmp4 = normalizeDelay(_self._config.delayPressIn);
          if (tmp4 > 0) {
            const _setTimeout = setTimeout;
            _self._pressDelayTimeout = setTimeout(() => {
              persist._receiveSignal("DELAY", persist);
            }, tmp4);
          } else {
            _self._receiveSignal("DELAY", persist);
          }
          _self._longPressDelayTimeout = setTimeout(() => {
            persist._handleLongPress(persist);
          }, normalizeDelay(_self._config.delayLongPress, 10, 500 - tmp4) + tmp4);
          return _self._config.blockNativeResponder === true;
        },
        onResponderMove(arg0) {
          const onPressMove = self._config.onPressMove;
          if (onPressMove != null) {
            onPressMove(arg0);
          }
          const _responderRegion = self._responderRegion;
          if (_responderRegion != null) {
            const tmp15 = getTouchFromPressEvent(arg0);
            if (tmp15 == null) {
              const result = self._cancelLongPressDelayTimeout();
              self._receiveSignal("LEAVE_PRESS_RECT", arg0);
            } else {
              if (self._touchActivatePosition != null) {
                const _Math = Math;
                if (Math.hypot(self._touchActivatePosition.pageX - tmp15.pageX, self._touchActivatePosition.pageY - tmp15.pageY) > closure_2_14) {
                  const result1 = self._cancelLongPressDelayTimeout();
                }
              }
              if (self._isTouchWithinResponderRegion(tmp15, _responderRegion)) {
                self._receiveSignal("ENTER_PRESS_RECT", arg0);
              } else {
                const result2 = obj._cancelLongPressDelayTimeout();
                self._receiveSignal("LEAVE_PRESS_RECT", arg0);
              }
            }
          }
        },
        onResponderRelease(arg0) {
          self._receiveSignal("RESPONDER_RELEASE", arg0);
        },
        onResponderTerminate(arg0) {
          self._receiveSignal("RESPONDER_TERMINATED", arg0);
        },
        onResponderTerminationRequest() {
          let flag = self._config.cancelable;
          if (flag == null) {
            flag = true;
          }
          return flag;
        },
        onClick(nativeEvent) {
          let hasOwnPropertyResult;
          if (nativeEvent != null) {
            nativeEvent = nativeEvent.nativeEvent;
            if (nativeEvent != null) {
              const hasOwnProperty = nativeEvent.hasOwnProperty;
              if (hasOwnProperty != null) {
                hasOwnPropertyResult = hasOwnProperty("pointerType");
              }
            }
          }
          if (!hasOwnPropertyResult) {
            let currentTarget;
            if (nativeEvent != null) {
              currentTarget = nativeEvent.currentTarget;
            }
            let target;
            if (nativeEvent != null) {
              target = nativeEvent.target;
            }
            if (currentTarget !== target) {
              if (nativeEvent != null) {
                nativeEvent.stopPropagation();
              }
            } else {
              const onPress = self._config.onPress;
              if (onPress != null) {
                if (tmp5 !== true) {
                  onPress(nativeEvent);
                }
              }
            }
          }
        }
      };
      const _default = module_313.default;
      if (_default.shouldPressibilityUseW3CPointerEventsForHover()) {
        const obj3 = { onPointerEnter: undefined, onPointerLeave: undefined };
        const _config = this._config;
        const onHoverIn = _config.onHoverIn;
        const onHoverOut = _config.onHoverOut;
        if (onHoverIn != null) {
          obj3.onPointerEnter = (persist) => {
            _self = persist;
            _self._isHovered = true;
            const result = _self._cancelHoverOutDelayTimeout();
            if (onHoverIn != null) {
              const tmp4 = normalizeDelay(_self._config.delayHoverIn);
              if (tmp4 > 0) {
                persist.persist();
                const _setTimeout = setTimeout;
                _self._hoverInDelayTimeout = setTimeout(() => {
                  onHoverIn(convertPointerEventToMouseEvent(closure_0));
                }, tmp4);
              } else {
                onHoverIn(convertPointerEventToMouseEvent(persist));
              }
            }
          };
        }
        if (onHoverOut != null) {
          obj3.onPointerLeave = (persist) => {
            _self = persist;
            if (_self._isHovered) {
              _self._isHovered = false;
              const result = _self._cancelHoverInDelayTimeout();
              if (onHoverOut != null) {
                const tmp7 = normalizeDelay(_self._config.delayHoverOut);
                if (tmp7 > 0) {
                  persist.persist();
                  const _setTimeout = setTimeout;
                  _self._hoverOutDelayTimeout = setTimeout(() => {
                    onHoverOut(convertPointerEventToMouseEvent(closure_0));
                  }, tmp7);
                } else {
                  onHoverOut(convertPointerEventToMouseEvent(persist));
                }
              }
            }
          };
        }
        const obj4 = {};
        const merged = Object.assign(obj);
        let tmp15 = obj2;
        const merged1 = Object.assign(obj2);
        const merged2 = Object.assign(obj3);
        return obj4;
      } else {
        const obj5 = {};
        const merged3 = Object.assign(obj);
        let tmp4 = obj5;
        const tmp5 = obj2;
        const merged4 = Object.assign(obj2);
        let tmp7 = null;
        const merged5 = Object.assign(null);
        return obj5;
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_receiveSignal",
    value: function _receiveSignal(signal, nativeEvent) {
      const self = this;
      if (nativeEvent.nativeEvent.timestamp != null) {
        const _default = module_315.default;
        _default.emitEvent(() => ({ signal, nativeTimestamp: nativeEvent.nativeEvent.timestamp }));
      }
      const _touchState = self._touchState;
      let tmp4;
      if (closure_1_8[_touchState] != null) {
        tmp4 = tmp3[signal];
      }
      let tmp5 = tmp4 != null;
      const _default2 = invariant.default;
      if (tmp5) {
        tmp5 = tmp4 !== "ERROR";
      }
      let str3 = "<<host component>>";
      if (typeof self._responderID === "number") {
        str3 = self._responderID;
      }
      _default2(tmp5, "Pressability: Invalid signal `%s` for state `%s` on responder: %s", signal, _touchState, str3);
      if (_touchState !== tmp4) {
        const result = self._performTransitionSideEffects(_touchState, tmp4, signal, nativeEvent);
        self._touchState = tmp4;
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_performTransitionSideEffects",
    value: function _performTransitionSideEffects(_touchState, arg1, arg2, nativeEvent) {
      const self = this;
      if (isTerminalSignal(arg2)) {
        self._touchActivatePosition = null;
        const result = self._cancelLongPressDelayTimeout();
      }
      const tmp3 = _touchState === "NOT_RESPONDER" && arg1 === "RESPONDER_INACTIVE_PRESS_IN";
      let tmp5 = !isActivationSignal(_touchState);
      isActivationSignal(_touchState);
      if (tmp5) {
        tmp5 = isActivationSignal(arg1);
      }
      if (tmp3) {
        const result1 = self._measureResponderRegion();
      }
      if (isPressInSignal(_touchState)) {
        if (arg2 === "LONG_PRESS_DETECTED") {
          const onLongPress = self._config.onLongPress;
          if (onLongPress != null) {
            onLongPress(nativeEvent);
          }
        }
      }
      const tmp10 = isActiveSignal(_touchState);
      const tmp11 = isActiveSignal(arg1);
      if (!tmp10) {
        if (tmp11) {
          self._activate(nativeEvent);
        }
        if (isPressInSignal(_touchState)) {
          if (arg2 === "RESPONDER_RELEASE") {
            if (!tmp11) {
              if (!tmp10) {
                self._activate(nativeEvent);
                self._deactivate(nativeEvent);
              }
            }
            const _config = self._config;
            const onPress = _config.onPress;
            if (onPress != null) {
              const tmp19 = _config.onLongPress != null && _touchState === "RESPONDER_ACTIVE_LONG_PRESS_IN";
              if (!tmp19) {
                if (tmp17 !== true) {
                  const _default = SoundManager.default;
                  _default.playTouchSound();
                }
                onPress(nativeEvent);
              }
            }
          }
        }
        const result2 = self._cancelPressDelayTimeout();
      }
      if (tmp10) {
        if (!tmp11) {
          self._deactivate(nativeEvent);
        }
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "_activate",
    value: function _activate(nativeEvent) {
      const onPressIn = this._config.onPressIn;
      const tmp = getTouchFromPressEvent(nativeEvent);
      this._touchActivatePosition = { pageX: tmp.pageX, pageY: tmp.pageY };
      this._touchActivateTime = Date.now();
      if (onPressIn != null) {
        onPressIn(nativeEvent);
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "_deactivate",
    value: function _deactivate(persist) {
      const self = this;
      let closure_0 = persist;
      const onPressOut = this._config.onPressOut;
      if (onPressOut != null) {
        const _Date = Date;
        let num = self._touchActivateTime;
        const tmp7 = normalizeDelay(self._config.minPressDuration, 0, 130);
        const timestamp = Date.now();
        if (num == null) {
          num = 0;
        }
        const _Math = Math;
        const diff = tmp7 - (timestamp - num);
        const bound = Math.max(diff, normalizeDelay(self._config.delayPressOut));
        if (bound > 0) {
          persist.persist();
          const _setTimeout = setTimeout;
          self._pressOutDelayTimeout = setTimeout(() => {
            onPressOut(closure_0);
          }, bound);
        } else {
          onPressOut(persist);
        }
      }
      self._touchActivateTime = null;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "_measureResponderRegion",
    value: function _measureResponderRegion() {
      const self = this;
      if (this._responderID != null) {
        if (typeof self._responderID === "number") {
          const _default = module_128.default;
          _default.measure(self._responderID, self._measureCallback);
        } else {
          const _responderID = self._responderID;
          _responderID.measure(self._measureCallback);
        }
      }
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "_isTouchWithinResponderRegion",
    value: function _isTouchWithinResponderRegion(pageX, _responderRegion) {
      let bottom;
      let left;
      let right;
      let top;
      const rect = module_307.normalizeRect(this._config.hitSlop);
      const rect2 = module_307.normalizeRect(this._config.pressRectOffset);
      ({ bottom, left, right, top } = _responderRegion);
      let tmp = bottom;
      let tmp2 = left;
      let tmp3 = right;
      let diff1 = top;
      if (rect != null) {
        let sum = bottom;
        if (rect.bottom != null) {
          sum = bottom + rect.bottom;
        }
        let diff = left;
        if (rect.left != null) {
          diff = left - rect.left;
        }
        let sum1 = right;
        if (rect.right != null) {
          sum1 = right + rect.right;
        }
        tmp = sum;
        tmp2 = diff;
        tmp3 = sum1;
        diff1 = top;
        if (rect.top != null) {
          diff1 = top - rect.top;
          tmp = sum;
          tmp2 = diff;
          tmp3 = sum1;
        }
      }
      let bottom1;
      if (rect2 != null) {
        bottom1 = rect2.bottom;
      }
      if (bottom1 == null) {
        bottom1 = closure_1_13.bottom;
      }
      let left1;
      const sum2 = tmp + bottom1;
      if (rect2 != null) {
        left1 = rect2.left;
      }
      if (left1 == null) {
        left1 = closure_1_13.left;
      }
      let right1;
      const diff2 = tmp2 - left1;
      if (rect2 != null) {
        right1 = rect2.right;
      }
      if (right1 == null) {
        right1 = closure_1_13.right;
      }
      let top1;
      const sum3 = tmp3 + right1;
      if (rect2 != null) {
        top1 = rect2.top;
      }
      if (top1 == null) {
        top1 = closure_1_13.top;
      }
      let tmp20 = pageX.pageX > diff2;
      const diff3 = diff1 - top1;
      if (tmp20) {
        tmp20 = pageX.pageX < sum3;
      }
      if (tmp20) {
        tmp20 = pageX.pageY > diff3;
      }
      if (tmp20) {
        tmp20 = pageX.pageY < sum2;
      }
      return tmp20;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "_handleLongPress",
    value: function _handleLongPress(arg0) {
      const self = this;
      if (this._touchState === "RESPONDER_ACTIVE_PRESS_IN") {
        self._receiveSignal("LONG_PRESS_DETECTED", arg0);
      }
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "_cancelHoverInDelayTimeout",
    value: function _cancelHoverInDelayTimeout() {
      const self = this;
      if (this._hoverInDelayTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._hoverInDelayTimeout);
        self._hoverInDelayTimeout = null;
      }
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "_cancelHoverOutDelayTimeout",
    value: function _cancelHoverOutDelayTimeout() {
      const self = this;
      if (this._hoverOutDelayTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._hoverOutDelayTimeout);
        self._hoverOutDelayTimeout = null;
      }
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "_cancelLongPressDelayTimeout",
    value: function _cancelLongPressDelayTimeout() {
      const self = this;
      if (this._longPressDelayTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._longPressDelayTimeout);
        self._longPressDelayTimeout = null;
      }
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "_cancelPressDelayTimeout",
    value: function _cancelPressDelayTimeout() {
      const self = this;
      if (this._pressDelayTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._pressDelayTimeout);
        self._pressDelayTimeout = null;
      }
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "_cancelPressOutDelayTimeout",
    value: function _cancelPressOutDelayTimeout() {
      const self = this;
      if (this._pressOutDelayTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._pressOutDelayTimeout);
        self._pressOutDelayTimeout = null;
      }
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "setLongPressDeactivationDistance",
    value: function setLongPressDeactivationDistance(arg0) {
      let closure_1_14 = arg0;
    }
  };
  const items1 = [entry16];
  return _createClass.default(Pressability, items, items1);
})();
function getTouchFromPressEvent(nativeEvent) {
  let changedTouches;
  let touches;
  ({ changedTouches, touches } = nativeEvent.nativeEvent);
  if (touches != null) {
    if (touches.length > 0) {
      return touches[0];
    }
  }
  if (changedTouches != null) {
    if (changedTouches.length > 0) {
      return changedTouches[0];
    }
  }
  return nativeEvent.nativeEvent;
}

export default closure_15;
