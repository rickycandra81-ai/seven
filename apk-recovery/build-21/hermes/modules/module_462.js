// Module ID: 462
// Function ID: 6266
// Dependencies: [76, 306, 128, 89, 310, 463, 465, 114, 288]

// Module 462
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import get_Version from "get Version" /* 89 */;
import _mod128 from "module_128" /* 128 */;
import SoundManager2 from "SoundManager" /* 310 */;
import invariant2 from "invariant" /* 463 */;
import invariant3 from "invariant" /* 465 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let obj15;
let touchableHandleBlur;
let touchableHandleFocus;
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_128 = _interopDefault(_mod128);
const get_Version2 = _interopDefault(get_Version);
const SoundManager = _interopDefault(SoundManager2);
_interopDefault(invariant2);
const invariant = _interopDefault(invariant3);
function extractSingleTouch(nativeEvent) {
  let changedTouches;
  let touches;
  let first1 = nativeEvent;
  ({ touches, changedTouches } = nativeEvent);
  const tmp3 = changedTouches && changedTouches.length > 0;
  if (!(touches && touches.length > 0)) {
    let first;
    if (tmp3) {
      first = changedTouches[0];
    }
    return first;
  }
  if (touches && touches.length > 0) {
    first1 = touches[0];
  }
  first = first1;
}
const obj2 = { NOT_RESPONDER: "NOT_RESPONDER", RESPONDER_INACTIVE_PRESS_IN: "RESPONDER_INACTIVE_PRESS_IN", RESPONDER_INACTIVE_PRESS_OUT: "RESPONDER_INACTIVE_PRESS_OUT", RESPONDER_ACTIVE_PRESS_IN: "RESPONDER_ACTIVE_PRESS_IN", RESPONDER_ACTIVE_PRESS_OUT: "RESPONDER_ACTIVE_PRESS_OUT", RESPONDER_ACTIVE_LONG_PRESS_IN: "RESPONDER_ACTIVE_LONG_PRESS_IN", RESPONDER_ACTIVE_LONG_PRESS_OUT: "RESPONDER_ACTIVE_LONG_PRESS_OUT", ERROR: "ERROR" };
const obj3 = { NOT_RESPONDER: false, RESPONDER_INACTIVE_PRESS_IN: false, RESPONDER_INACTIVE_PRESS_OUT: false, RESPONDER_ACTIVE_PRESS_IN: false, RESPONDER_ACTIVE_PRESS_OUT: false, RESPONDER_ACTIVE_LONG_PRESS_IN: false, RESPONDER_ACTIVE_LONG_PRESS_OUT: false, ERROR: false };
const obj4 = {};
const merged = Object.assign(obj3);
obj4["RESPONDER_ACTIVE_PRESS_OUT"] = true;
obj4["RESPONDER_ACTIVE_PRESS_IN"] = true;
const obj5 = {};
const merged1 = Object.assign(obj3);
obj5["RESPONDER_INACTIVE_PRESS_IN"] = true;
obj5["RESPONDER_ACTIVE_PRESS_IN"] = true;
obj5["RESPONDER_ACTIVE_LONG_PRESS_IN"] = true;
const obj6 = {};
const merged2 = Object.assign(obj3);
obj6["RESPONDER_ACTIVE_LONG_PRESS_IN"] = true;
const constants = { DELAY: "DELAY", RESPONDER_GRANT: "RESPONDER_GRANT", RESPONDER_RELEASE: "RESPONDER_RELEASE", RESPONDER_TERMINATED: "RESPONDER_TERMINATED", ENTER_PRESS_RECT: "ENTER_PRESS_RECT", LEAVE_PRESS_RECT: "LEAVE_PRESS_RECT", LONG_PRESS_DETECTED: "LONG_PRESS_DETECTED" };
let closure_11 = { NOT_RESPONDER: { DELAY: obj2.ERROR, RESPONDER_GRANT: obj2.RESPONDER_INACTIVE_PRESS_IN, RESPONDER_RELEASE: obj2.ERROR, RESPONDER_TERMINATED: obj2.ERROR, ENTER_PRESS_RECT: obj2.ERROR, LEAVE_PRESS_RECT: obj2.ERROR, LONG_PRESS_DETECTED: obj2.ERROR }, RESPONDER_INACTIVE_PRESS_IN: { DELAY: obj2.RESPONDER_ACTIVE_PRESS_IN, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_INACTIVE_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_INACTIVE_PRESS_OUT, LONG_PRESS_DETECTED: obj2.ERROR }, RESPONDER_INACTIVE_PRESS_OUT: { DELAY: obj2.RESPONDER_ACTIVE_PRESS_OUT, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_INACTIVE_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_INACTIVE_PRESS_OUT, LONG_PRESS_DETECTED: obj2.ERROR }, RESPONDER_ACTIVE_PRESS_IN: { DELAY: obj2.ERROR, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_ACTIVE_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_ACTIVE_PRESS_OUT, LONG_PRESS_DETECTED: obj2.RESPONDER_ACTIVE_LONG_PRESS_IN }, RESPONDER_ACTIVE_PRESS_OUT: { DELAY: obj2.ERROR, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_ACTIVE_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_ACTIVE_PRESS_OUT, LONG_PRESS_DETECTED: obj2.ERROR }, RESPONDER_ACTIVE_LONG_PRESS_IN: { DELAY: obj2.ERROR, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_ACTIVE_LONG_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_ACTIVE_LONG_PRESS_OUT, LONG_PRESS_DETECTED: obj2.RESPONDER_ACTIVE_LONG_PRESS_IN }, RESPONDER_ACTIVE_LONG_PRESS_OUT: { DELAY: obj2.ERROR, RESPONDER_GRANT: obj2.ERROR, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.RESPONDER_ACTIVE_LONG_PRESS_IN, LEAVE_PRESS_RECT: obj2.RESPONDER_ACTIVE_LONG_PRESS_OUT, LONG_PRESS_DETECTED: obj2.ERROR }, error: { DELAY: obj2.NOT_RESPONDER, RESPONDER_GRANT: obj2.RESPONDER_INACTIVE_PRESS_IN, RESPONDER_RELEASE: obj2.NOT_RESPONDER, RESPONDER_TERMINATED: obj2.NOT_RESPONDER, ENTER_PRESS_RECT: obj2.NOT_RESPONDER, LEAVE_PRESS_RECT: obj2.NOT_RESPONDER, LONG_PRESS_DETECTED: obj2.NOT_RESPONDER } };
obj15 = {
  componentDidMount() {

  },
  componentWillUnmount() {
    const self = this;
    if (this.touchableDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.touchableDelayTimeout);
    }
    if (self.longPressDelayTimeout) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    if (self.pressOutDelayTimeout) {
      const _clearTimeout3 = clearTimeout;
      clearTimeout(self.pressOutDelayTimeout);
    }
  },
  touchableGetInitialState() {
    return { touchable: { touchState: undefined, responderID: null } };
  },
  touchableHandleResponderTerminationRequest() {
    return !this.props.rejectResponderTermination;
  },
  touchableHandleStartShouldSetResponder() {
    return !this.props.disabled;
  },
  touchableLongPressCancelsPress() {
    return true;
  },
  touchableHandleResponderGrant(currentTarget) {
    const self = this;
    currentTarget = currentTarget.currentTarget;
    currentTarget.persist();
    if (this.pressOutDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.pressOutDelayTimeout);
    }
    self.pressOutDelayTimeout = null;
    self.state.touchable.touchState = obj2.NOT_RESPONDER;
    self.state.touchable.responderID = currentTarget;
    self._receiveSignal(constants.RESPONDER_GRANT, currentTarget);
    let num = 130;
    if (self.touchableGetHighlightDelayMS !== undefined) {
      const _Math = Math;
      num = Math.max(self.touchableGetHighlightDelayMS(), 0);
    }
    if (isNaN(num)) {
      num = 130;
    }
    if (num !== 0) {
      const _setTimeout = setTimeout;
      const _handleDelay = self._handleDelay;
      self.touchableDelayTimeout = setTimeout(_handleDelay.bind(self, currentTarget), num);
    } else {
      self._handleDelay(currentTarget);
    }
    let num3 = 370;
    if (self.touchableGetLongPressDelayMS !== undefined) {
      const _Math2 = Math;
      num3 = Math.max(self.touchableGetLongPressDelayMS(), 10);
    }
    if (isNaN(num3)) {
      num3 = 370;
    }
    const _handleLongDelay = self._handleLongDelay;
    self.longPressDelayTimeout = setTimeout(_handleLongDelay.bind(self, currentTarget), num3 + num);
  },
  touchableHandleResponderRelease(arg0) {
    this.pressInLocation = null;
    this._receiveSignal(constants.RESPONDER_RELEASE, arg0);
  },
  touchableHandleResponderTerminate(arg0) {
    this.pressInLocation = null;
    this._receiveSignal(constants.RESPONDER_TERMINATED, arg0);
  },
  touchableHandleResponderMove(nativeEvent) {
    let bottom;
    let left;
    let right;
    let top;
    const self = this;
    if (this.state.touchable.positionOnActivate) {
      let result;
      const positionOnActivate = self.state.touchable.positionOnActivate;
      const dimensionsOnActivate = self.state.touchable.dimensionsOnActivate;
      if (self.touchableGetPressRectOffset) {
        result = self.touchableGetPressRectOffset();
      } else {
        result = { left: 20, right: 20, top: 20, bottom: 20 };
      }
      ({ left, top, right, bottom } = result);
      let touchableGetHitSlopResult = null;
      if (self.touchableGetHitSlop) {
        touchableGetHitSlopResult = self.touchableGetHitSlop();
      }
      let tmp2 = left;
      let tmp3 = top;
      let tmp4 = right;
      let sum3 = bottom;
      if (touchableGetHitSlopResult) {
        let num = touchableGetHitSlopResult.top;
        const sum = left + (touchableGetHitSlopResult.left || 0);
        if (!num) {
          num = 0;
        }
        let num2 = touchableGetHitSlopResult.right;
        const sum1 = top + num;
        if (!num2) {
          num2 = 0;
        }
        let num3 = touchableGetHitSlopResult.bottom;
        const sum2 = right + num2;
        if (!num3) {
          num3 = 0;
        }
        sum3 = bottom + num3;
        tmp2 = sum;
        tmp3 = sum1;
        tmp4 = sum2;
      }
      const tmp11 = extractSingleTouch(nativeEvent.nativeEvent);
      if (self.pressInLocation) {
        if (self._getDistanceBetweenPoints(tmp11 && tmp11.pageX, tmp11 && tmp11.pageY, self.pressInLocation.pageX, self.pressInLocation.pageY) > 10) {
          const result1 = self._cancelLongPressDelayTimeout();
        }
      }
      const tmp18 = (tmp11 && tmp11.pageX) > positionOnActivate.left - tmp2 && (tmp11 && tmp11.pageY) > positionOnActivate.top - tmp3 && (tmp11 && tmp11.pageX) < positionOnActivate.left + dimensionsOnActivate.width + tmp4 && (tmp11 && tmp11.pageY) < positionOnActivate.top + dimensionsOnActivate.height + sum3;
      if (tmp18) {
        const touchState = self.state.touchable.touchState;
        self._receiveSignal(constants.ENTER_PRESS_RECT, nativeEvent);
        if (self.state.touchable.touchState === obj2.RESPONDER_INACTIVE_PRESS_IN) {
          if (touchState !== obj2.RESPONDER_INACTIVE_PRESS_IN) {
            const result2 = self._cancelLongPressDelayTimeout();
          }
        }
      } else {
        const result3 = self._cancelLongPressDelayTimeout();
        self._receiveSignal(constants.LEAVE_PRESS_RECT, nativeEvent);
      }
    }
  },
  touchableHandleFocus(arg0) {
    if (this.props.onFocus) {
      const props = this.props;
      props.onFocus(arg0);
    }
  },
  touchableHandleBlur(arg0) {
    if (this.props.onBlur) {
      const props = this.props;
      props.onBlur(arg0);
    }
  },
  _remeasureMetricsOnActivation() {
    const self = this;
    const responderID = this.state.touchable.responderID;
    if (responderID != null) {
      if (typeof responderID === "number") {
        const _default = module_128.default;
        _default.measure(responderID, self._handleQueryLayout);
      } else {
        responderID.measure(self._handleQueryLayout);
      }
    }
  },
  _handleQueryLayout(arg0, arg1, arg2, arg3, arg4, arg5) {
    const self = this;
    if (self.state.touchable.positionOnActivate) {
      const _default = invariant.default;
      _default.release(self.state.touchable.positionOnActivate);
    }
    if (self.state.touchable.dimensionsOnActivate) {
      const _default2 = invariant.default;
      _default2.release(self.state.touchable.dimensionsOnActivate);
    }
    const _default3 = invariant.default;
    self.state.touchable.positionOnActivate = _default3.getPooled(arg4, arg5);
    const _default4 = invariant.default;
    self.state.touchable.dimensionsOnActivate = _default4.getPooled(arg2, arg3);
  },
  _handleDelay(currentTarget) {
    this.touchableDelayTimeout = null;
    this._receiveSignal(constants.DELAY, currentTarget);
  },
  _handleLongDelay(arg0) {
    const self = this;
    this.longPressDelayTimeout = null;
    const touchState = this.state.touchable.touchState;
    if (touchState === obj2.RESPONDER_ACTIVE_PRESS_IN) {
      self._receiveSignal(constants.LONG_PRESS_DETECTED, arg0);
    }
  },
  _receiveSignal(arg0, nativeEvent) {
    const self = this;
    const touchState = this.state.touchable.touchState;
    let tmp = closure_11[touchState];
    const responderID = this.state.touchable.responderID;
    if (tmp) {
      tmp = closure_11[touchState][arg0];
    }
    if (tmp) {
      if (tmp === obj2.ERROR) {
        const _Error2 = Error;
        let str8 = "<<host component>>`";
        if ("Touchable cannot transition from `" + touchState + "` to `" + arg0 + "` for responder `" + typeof self.state.touchable.responderID === "number") {
          str8 = self.state.touchable.responderID;
        }
        const prototype2 = _Error2.prototype;
        const self4 = this;
        const self5 = this;
        const _Error21 = new _Error2(str8);
        throw _Error21;
      } else if (touchState !== tmp) {
        const result = self._performSideEffectsForTransition(touchState, tmp, arg0, nativeEvent);
        self.state.touchable.touchState = tmp;
      }
    } else {
      const _Error = Error;
      let str3 = "host component`";
      if ("Unrecognized signal `" + arg0 + "` or state `" + touchState + "` for Touchable responder `" + typeof self.state.touchable.responderID === "number") {
        str3 = self.state.touchable.responderID;
      }
      const prototype = _Error.prototype;
      const self2 = this;
      const self3 = this;
      const _Error1 = new _Error(str3);
      throw _Error1;
    }
  },
  _cancelLongPressDelayTimeout() {
    const self = this;
    if (this.longPressDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    self.longPressDelayTimeout = null;
  },
  _isHighlight(touchState) {
    return touchState === obj2.RESPONDER_ACTIVE_PRESS_IN || touchState === obj2.RESPONDER_ACTIVE_LONG_PRESS_IN;
  },
  _savePressInLocation(nativeEvent) {
    const tmp = extractSingleTouch(nativeEvent.nativeEvent);
    const tmp2 = tmp && tmp.pageX;
    const tmp3 = tmp && tmp.pageY;
    const tmp4 = tmp && tmp.locationX;
    const tmp5 = tmp && tmp.locationY;
    this.pressInLocation = { pageX: tmp2, pageY: tmp3, locationX: tmp4, locationY: tmp5 };
  },
  _getDistanceBetweenPoints(arg0, arg1, pageX, pageY) {
    const diff = arg0 - pageX;
    const diff1 = arg1 - pageY;
    return Math.sqrt(diff * diff + diff1 * diff1);
  },
  _performSideEffectsForTransition(touchState, touchState2, arg2, nativeEvent) {
    const self = this;
    const _isHighlightResult = this._isHighlight(touchState);
    const _isHighlightResult1 = this._isHighlight(touchState);
    const tmp3 = arg2 === constants.RESPONDER_TERMINATED || arg2 === constants.RESPONDER_RELEASE;
    if (tmp3) {
      const result = self._cancelLongPressDelayTimeout();
    }
    const tmp6 = touchState === obj2.NOT_RESPONDER && touchState === obj2.RESPONDER_INACTIVE_PRESS_IN;
    if (tmp6) {
      const result1 = self._remeasureMetricsOnActivation();
    }
    if (obj5[touchState]) {
      if (arg2 === constants.LONG_PRESS_DETECTED) {
        if (self.touchableHandleLongPress) {
          const result2 = self.touchableHandleLongPress(nativeEvent);
        }
      }
    }
    if (_isHighlightResult1) {
      if (!_isHighlightResult) {
        self._startHighlight(nativeEvent);
      }
      if (obj5[touchState]) {
        if (arg2 === constants.RESPONDER_RELEASE) {
          let tmp18 = obj6[touchState];
          if (tmp18) {
            let tmp17 = tmp29;
            if (!(!self.props.onLongPress)) {
              tmp17 = !self.touchableLongPressCancelsPress();
            }
            tmp18 = tmp17;
          }
          const tmp20 = !obj6[touchState] || tmp18;
          if (tmp20) {
            if (self.touchableHandlePress) {
              if (!_isHighlightResult1) {
                if (!_isHighlightResult) {
                  self._startHighlight(nativeEvent);
                  self._endHighlight(nativeEvent);
                }
              }
              if (!self.props.touchSoundDisabled) {
                const _default = SoundManager.default;
                _default.playTouchSound();
              }
              self.touchableHandlePress(nativeEvent);
            }
          }
        }
      }
      if (self.touchableDelayTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.touchableDelayTimeout);
      }
      self.touchableDelayTimeout = null;
    }
    if (!_isHighlightResult1) {
      if (_isHighlightResult) {
        self._endHighlight(nativeEvent);
      }
    }
  },
  _startHighlight(nativeEvent) {
    const self = this;
    this._savePressInLocation(nativeEvent);
    if (this.touchableHandleActivePressIn) {
      const result = self.touchableHandleActivePressIn(nativeEvent);
    }
  },
  _endHighlight(nativeEvent) {
    const self = this;
    let closure_1 = nativeEvent;
    if (this.touchableHandleActivePressOut) {
      if (self.touchableGetPressOutDelayMS) {
        if (self.touchableGetPressOutDelayMS()) {
          const _setTimeout = setTimeout;
          self.pressOutDelayTimeout = setTimeout(() => {
            const result = self.touchableHandleActivePressOut(closure_1);
          }, self.touchableGetPressOutDelayMS());
        }
      }
      let result = self.touchableHandleActivePressOut(nativeEvent);
    }
  },
  withoutDefaultFocusAndBlur: _objectWithoutProperties.default(obj15, ["touchableHandleFocus", "touchableHandleBlur"])
};
({ touchableHandleFocus, touchableHandleBlur } = obj15);
let closure_12 = {
  Mixin: obj15,
  renderDebugView(arg0) {
    let color;
    let hitSlop;
    ({ color, hitSlop } = arg0);
    return null;
  }
};

export default closure_12;
