// Module ID: 220
// Function ID: 3063
// Dependencies: [221, 53, 55, 51]

// Module 220
import _mod53 from "module_53" /* 53 */;
import Timing_mod from "Timing" /* 221 */;
import module_55 from "module_55" /* 55 */;
import invariant from "invariant" /* 51 */;

let _global;

let tmp4;
function _getFreeIndex() {
  const arr = closure_7.pop();
  if (arr === undefined) {
    return closure_6.length;
  } else {
    return arr;
  }
}
function _allocateCallback(arg0, queueReactNativeMicrotask) {
  let closure_11 = tmp + 1;
  const tmp2 = _getFreeIndex();
  closure_6[tmp2] = +closure_11;
  closure_4[tmp2] = arg0;
  closure_5[tmp2] = queueReactNativeMicrotask;
  return +closure_11;
}
function _callTimer(arr, arg1, didTimeout) {
  _global = arg1;
  if (arr > c11) {
    const _console = console;
    console.warn("Tried to call timer with ID %s but no such timer exists.", arr);
  }
  const index = closure_6.indexOf(arr);
  if (index !== -1) {
    if (closure_4[index]) {
      const tmp4 = closure_5[index];
      if (tmp4) {
        if (closure_5[index] !== "setInterval") {
          _clearIndex(index);
        }
        try {
          if (closure_5[index] !== "setTimeout") {
            if (closure_5[index] !== "setInterval") {
              if (closure_5[index] !== "queueReactNativeMicrotask") {
                if (closure_5[index] === "requestAnimationFrame") {
                  let _performance = _global.performance;
                  closure_4[index](_performance.now());
                } else if (closure_5[index] === "requestIdleCallback") {
                  const obj = {
                    timeRemaining() {
                                      _performance = _performance.performance;
                                      return Math.max(0, closure_1_3 - (_performance.now() - _performance));
                                    },
                    didTimeout
                  };
                  closure_4[index](obj);
                } else {
                  const _console3 = console;
                  console.error("Tried to call a callback with invalid type: " + closure_5[index]);
                }
              }
            }
          }
          closure_4[index]();
        } catch (tmp22) {
          closure_12.push(tmp22);
        }
      }
    }
    const _console2 = console;
    console.error(`No callback found for timerID ${arr}`);
  }
}
function _callReactNativeMicrotasksPass() {
  let length;
  if (closure_8.length === 0) {
    return false;
  } else {
    closure_8 = [];
    let num = 0;
    if (0 < closure_8.length) {
      do {
        let tmp2 = _callTimer(arr[num], 0);
        num = num + 1;
        length = arr.length;
      } while (num < length);
    }
    return closure_8.length > 0;
  }
}
function _clearIndex(index) {
  closure_6[index] = null;
  closure_4[index] = null;
  closure_5[index] = null;
  closure_7.push(index);
}
function _freeCallback(_animationFrame) {
  if (_animationFrame != null) {
    const index = closure_6.indexOf(_animationFrame);
    if (index !== -1) {
      _clearIndex(index);
      if (closure_5[index] !== "queueReactNativeMicrotask") {
        if (closure_5[index] !== "requestIdleCallback") {
          deleteTimer(_animationFrame);
        }
      }
    }
  }
}
function createTimer(arg0, arg1, arg2, arg3) {
  invariant(Timing.default, "NativeTiming is available");
  const _default = Timing.default;
  const timer = _default.createTimer(arg0, arg1, arg2, arg3);
}
function deleteTimer(_animationFrame) {
  invariant(Timing.default, "NativeTiming is available");
  const _default = Timing.default;
  _default.deleteTimer(_animationFrame);
}
function setSendIdleEvents(arg0) {
  invariant(Timing.default, "NativeTiming is available");
  const _default = Timing.default;
  _default.setSendIdleEvents(arg0);
}
let Timing = Timing_mod;
if (!Timing) {
  tmp4 = { default: Timing };
  const obj2 = { default: Timing };
} else {
  tmp4 = Timing;
}
Timing = tmp4;
let _default = _mod53.default;
let c3 = 16.666666666666668;
let closure_4 = [];
let closure_5 = [];
let closure_6 = [];
let closure_7 = [];
let closure_8 = [];
let closure_9 = [];
let closure_10 = {};
let c11 = 1;
let closure_12 = [];
let c13 = false;
const obj3 = {
  setTimeout(start, _delay) {
    let num3;
    let num = _delay;
    const length = arguments.length;
    const _Array = Array;
    let num2 = 0;
    if (length > 2) {
      num2 = length - 2;
    }
    const _Array1 = new _Array(num2);
    for (let num3 = 2; num3 < length; num3 = num3 + 1) {
      _Array1[num3 - 2] = arguments[num3];
    }
    const tmp2 = _allocateCallback(() => start.apply(undefined, _Array1), "setTimeout");
    const tmp3 = createTimer;
    if (!num) {
      num = 0;
    }
    tmp3(tmp2, num, Date.now(), false);
    return tmp2;
  },
  setInterval(tick, arg1) {
    let num3;
    let num = arg1;
    const length = arguments.length;
    const _Array = Array;
    let num2 = 0;
    if (length > 2) {
      num2 = length - 2;
    }
    const _Array1 = new _Array(num2);
    for (let num3 = 2; num3 < length; num3 = num3 + 1) {
      _Array1[num3 - 2] = arguments[num3];
    }
    const tmp2 = _allocateCallback(() => tick.apply(undefined, _Array1), "setInterval");
    const tmp3 = createTimer;
    if (!num) {
      num = 0;
    }
    tmp3(tmp2, num, Date.now(), true);
    return tmp2;
  },
  queueReactNativeMicrotask(arg0) {
    let num2;
    let closure_0 = arg0;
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
    const tmp2 = _allocateCallback(() => closure_0.apply(undefined, _Array1), "queueReactNativeMicrotask");
    closure_8.push(tmp2);
    return tmp2;
  },
  requestAnimationFrame(arg0) {
    const tmp = _allocateCallback(arg0, "requestAnimationFrame");
    createTimer(tmp, 1, Date.now(), false);
    return tmp;
  },
  requestIdleCallback(arg0, timeout) {
    let fn = arg0;
    let closure_0 = arg0;
    if (closure_9.length === 0) {
      setSendIdleEvents(true);
    }
    const tmp4 = _allocateCallback;
    if ((timeout && timeout.timeout) != null) {
      fn = (arg0) => {
        if (closure_1_10[closure_1]) {
          obj3.clearTimeout(closure_1_10[closure_1]);
          delete closure_1_10[closure_1];
        }
        return closure_0(arg0);
      };
    }
    const tmp4Result = tmp4(fn, "requestIdleCallback");
    let closure_1 = tmp4Result;
    closure_9.push(tmp4Result);
    if ((timeout && timeout.timeout) != null) {
      closure_10[tmp4Result] = obj3.setTimeout(() => {
        const index = closure_1_9.indexOf(closure_1);
        if (index > -1) {
          closure_1_9.splice(index, 1);
          const _performance = closure_0.performance;
          _callTimer(closure_1, _performance.now(), true);
        }
        delete closure_1_10[closure_1];
        if (closure_1_9.length === 0) {
          setSendIdleEvents(false);
        }
      }, timeout && timeout.timeout);
    }
    return tmp4Result;
  },
  cancelIdleCallback(_animationFrame) {
    _freeCallback(_animationFrame);
    const index = closure_9.indexOf(_animationFrame);
    const tmp = _animationFrame;
    if (index !== -1) {
      closure_9.splice(index, 1);
    }
    if (closure_10[_animationFrame]) {
      obj3.clearTimeout(closure_10[_animationFrame]);
      delete closure_10[tmp];
    }
    if (closure_9.length === 0) {
      setSendIdleEvents(false);
    }
  },
  clearTimeout(_hideTimeout) {
    _freeCallback(_hideTimeout);
  },
  clearInterval(_animationFrame) {
    _freeCallback(_animationFrame);
  },
  clearReactNativeMicrotask(_animationFrame) {
    _freeCallback(_animationFrame);
    const index = closure_8.indexOf(_animationFrame);
    if (index !== -1) {
      closure_8.splice(index, 1);
    }
  },
  cancelAnimationFrame(_animationFrame) {
    _freeCallback(_animationFrame);
  },
  callTimers(arg0) {
    let length;
    invariant(arg0.length !== 0, "Cannot call `callTimers` with an empty list of IDs.");
    closure_12.length = 0;
    let num = 0;
    if (0 < arg0.length) {
      do {
        let tmp3 = _callTimer(arg0[num], 0);
        num = num + 1;
        length = arg0.length;
      } while (num < length);
    }
    if (closure_12.length > 0) {
      let num2 = 1;
      if (closure_12.length > 1) {
        while (num2 < closure_12.length) {
          let fn = (arg0) => {
            throw arg0;
          };
          let timerId = obj3.setTimeout(fn.bind(null, closure_12[num2]), 0);
          num2 = num2 + 1;
        }
      }
      throw closure_12[0];
    }
  },
  callIdleCallbacks(arg0) {
    let length;
    let timeout;
    if (c3 - (Date.now() - arg0) >= 1) {
      closure_12.length = 0;
      if (closure_9.length > 0) {
        closure_9 = [];
        let num = 0;
        if (0 < closure_9.length) {
          do {
            let tmp2 = _callTimer(arr[num], arg0);
            num = num + 1;
            length = arr.length;
          } while (num < length);
        }
      }
      if (closure_9.length === 0) {
        setSendIdleEvents(false);
      }
      const item = closure_12.forEach((item) => {
        let closure_0 = item;
        return timeout.setTimeout(() => {
          throw closure_0;
        }, 0);
      });
    }
  },
  callReactNativeMicrotasks() {
    let timeout;
    let tmp2;
    closure_12.length = 0;
    if (_callReactNativeMicrotasksPass()) {
      do {
        tmp2 = _callReactNativeMicrotasksPass();
      } while (tmp2);
    }
    const item = closure_12.forEach((item) => {
      let closure_0 = item;
      return timeout.setTimeout(() => {
        throw closure_0;
      }, 0);
    });
  },
  emitTimeDriftWarning(arg0) {
    const tmp = c13;
    if (!tmp) {
      c13 = true;
      const _console = console;
      console.warn(arg0);
    }
  }
};
let tmp6 = obj3;
if (!tmp4.default) {
  let _console = console;
  console.warn("Timing native module is not available, can't set timers.");
  let obj7 = {};
  ({ callReactNativeMicrotasks: obj4.callReactNativeMicrotasks, queueReactNativeMicrotask: obj4.queueReactNativeMicrotask } = obj3);
  tmp6 = obj7;
}
const result = _default.setReactNativeMicrotasksCallback(obj3.callReactNativeMicrotasks);
obj7 = tmp6;

export default obj7;
