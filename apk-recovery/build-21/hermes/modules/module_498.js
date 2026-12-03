// Module ID: 498
// Function ID: 6501
// Dependencies: [330, 499]

// Module 498
import _mod330 from "module_330" /* 330 */;
import _mod499 from "module_499" /* 499 */;

let closure_1;
let closure_2;
let closure_3;
let closure_4;
let closure_5;
let closure_6;
function clearInteractionHandle(handle, fn, arg2, arg3) {
  if (handle.handle) {
    const result = closure_0.clearInteractionHandle(handle.handle);
    handle.handle = null;
  }
  if (fn) {
    fn(arg2, arg3);
  }
}
let closure_0 = _mod330.default;
({ currentCentroidXOfTouchesChangedAfter: closure_1, currentCentroidYOfTouchesChangedAfter: closure_2, previousCentroidXOfTouchesChangedAfter: closure_3, previousCentroidYOfTouchesChangedAfter: closure_4, currentCentroidX: closure_5, currentCentroidY: closure_6 } = _mod499.default);
let obj2 = {
  _initializeGestureState(arg0) {
    arg0.moveX = 0;
    arg0.moveY = 0;
    arg0.x0 = 0;
    arg0.y0 = 0;
    arg0.dx = 0;
    arg0.dy = 0;
    arg0.vx = 0;
    arg0.vy = 0;
    arg0.numberActiveTouches = 0;
    arg0._accountsForMovesUpTo = 0;
  },
  _updateGestureStateOnMove(_accountsForMovesUpTo, touchHistory) {
    _accountsForMovesUpTo.numberActiveTouches = touchHistory.numberActiveTouches;
    _accountsForMovesUpTo.moveX = closure_1(touchHistory, _accountsForMovesUpTo._accountsForMovesUpTo);
    _accountsForMovesUpTo.moveY = closure_2(touchHistory, _accountsForMovesUpTo._accountsForMovesUpTo);
    _accountsForMovesUpTo = _accountsForMovesUpTo._accountsForMovesUpTo;
    const tmp = closure_3(touchHistory, _accountsForMovesUpTo);
    const sum = _accountsForMovesUpTo.dx + (closure_1(touchHistory, _accountsForMovesUpTo) - tmp);
    const tmp2 = closure_1(touchHistory, _accountsForMovesUpTo);
    const tmp3 = closure_4(touchHistory, _accountsForMovesUpTo);
    const sum1 = _accountsForMovesUpTo.dy + (closure_2(touchHistory, _accountsForMovesUpTo) - tmp3);
    const diff = touchHistory.mostRecentTimeStamp - _accountsForMovesUpTo._accountsForMovesUpTo;
    _accountsForMovesUpTo.vx = (sum - _accountsForMovesUpTo.dx) / diff;
    _accountsForMovesUpTo.vy = (sum1 - _accountsForMovesUpTo.dy) / diff;
    _accountsForMovesUpTo.dx = sum;
    _accountsForMovesUpTo.dy = sum1;
    _accountsForMovesUpTo._accountsForMovesUpTo = touchHistory.mostRecentTimeStamp;
  },
  create(arg0) {
    closure_0 = arg0;
    let closure_1 = { handle: null };
    const obj = { stateID: Math.random(), moveX: 0, moveY: 0, x0: 0, y0: 0, dx: 0, dy: 0, vx: 0, vy: 0, numberActiveTouches: 0, _accountsForMovesUpTo: 0 };
    obj2 = {
      onStartShouldSetResponder(arg0) {
        let flag = false;
        if (closure_0.onStartShouldSetPanResponder != null) {
          flag = closure_0.onStartShouldSetPanResponder(arg0, obj);
        }
        return flag;
      },
      onMoveShouldSetResponder(arg0) {
        let flag = false;
        if (closure_0.onMoveShouldSetPanResponder != null) {
          flag = closure_0.onMoveShouldSetPanResponder(arg0, obj);
        }
        return flag;
      },
      onStartShouldSetResponderCapture(nativeEvent) {
        if (nativeEvent.nativeEvent.touches.length === 1) {
          const result = obj2._initializeGestureState(obj);
        }
        obj.numberActiveTouches = nativeEvent.touchHistory.numberActiveTouches;
        let flag = false;
        if (closure_0.onStartShouldSetPanResponderCapture != null) {
          flag = closure_0.onStartShouldSetPanResponderCapture(nativeEvent, obj);
        }
        return flag;
      },
      onMoveShouldSetResponderCapture(touchHistory) {
        touchHistory = touchHistory.touchHistory;
        if (obj._accountsForMovesUpTo === touchHistory.mostRecentTimeStamp) {
          return false;
        } else {
          const result = obj2._updateGestureStateOnMove(obj, touchHistory);
          let flag = false;
          if (closure_0.onMoveShouldSetPanResponderCapture) {
            flag = closure_0.onMoveShouldSetPanResponderCapture(touchHistory, obj);
          }
          return flag;
        }
      },
      onResponderGrant(touchHistory) {
        if (!closure_1.handle) {
          closure_1.handle = closure_0.createInteractionHandle();
        }
        obj.x0 = closure_1_5(touchHistory.touchHistory);
        obj.y0 = closure_1_6(touchHistory.touchHistory);
        obj.dx = 0;
        obj.dy = 0;
        if (closure_0.onPanResponderGrant) {
          closure_0.onPanResponderGrant(touchHistory, obj);
        }
        let flag = true;
        if (closure_0.onShouldBlockNativeResponder != null) {
          flag = closure_0.onShouldBlockNativeResponder(touchHistory, obj);
        }
        return flag;
      },
      onResponderReject(arg0) {
        clearInteractionHandle(closure_1, closure_0.onPanResponderReject, arg0, obj);
      },
      onResponderRelease(arg0) {
        clearInteractionHandle(closure_1, closure_0.onPanResponderRelease, arg0, obj);
        const result = obj2._initializeGestureState(obj);
      },
      onResponderStart(touchHistory) {
        obj.numberActiveTouches = touchHistory.touchHistory.numberActiveTouches;
        if (closure_0.onPanResponderStart) {
          closure_0.onPanResponderStart(touchHistory, obj);
        }
      },
      onResponderMove(touchHistory) {
        touchHistory = touchHistory.touchHistory;
        if (obj._accountsForMovesUpTo !== touchHistory.mostRecentTimeStamp) {
          const result = obj2._updateGestureStateOnMove(obj, touchHistory);
          if (closure_0.onPanResponderMove) {
            closure_0.onPanResponderMove(touchHistory, obj);
          }
        }
      },
      onResponderEnd(touchHistory) {
        obj.numberActiveTouches = touchHistory.touchHistory.numberActiveTouches;
        clearInteractionHandle(closure_1, closure_0.onPanResponderEnd, touchHistory, obj);
      },
      onResponderTerminate(arg0) {
        clearInteractionHandle(closure_1, closure_0.onPanResponderTerminate, arg0, obj);
        const result = obj2._initializeGestureState(obj);
      },
      onResponderTerminationRequest(arg0) {
        let flag = true;
        if (closure_0.onPanResponderTerminationRequest != null) {
          flag = closure_0.onPanResponderTerminationRequest(arg0, obj);
        }
        return flag;
      }
    };
    return {
      panHandlers: obj2,
      getInteractionHandle() {
        return closure_1.handle;
      }
    };
  }
};

export default obj2;
