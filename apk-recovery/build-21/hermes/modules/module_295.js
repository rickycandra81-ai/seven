// Module ID: 295
// Function ID: 3884
// Dependencies: []

// Module 295
let _null;

function push(arr, arg1) {
  let length = arr.length;
  arr.push(arg1);
  if (0 < length) {
    while (0 < compare(arr[length - 1 >>> 1], arg1)) {
      arr[tmp2] = arg1;
      arr[length] = tmp3;
      length = tmp2;
      if (0 >= tmp2) {
        break;
      }
    }
  }
}
function peek(arg0) {
  let first = null;
  if (0 !== arg0.length) {
    first = arg0[0];
  }
  return first;
}
function pop(arr) {
  if (0 === arr.length) {
    return null;
  } else {
    const first = arr[0];
    arr = arr.pop();
    if (arr !== first) {
      arr[0] = arr;
      let num = 0;
      if (0 < arr.length >>> 1) {
        while (true) {
          let tmp8;
          let diff = 2 * (num + 1) - 1;
          let tmp2 = arr[diff];
          let sum = diff + 1;
          let tmp4 = arr[sum];
          if (0 > compare(tmp2, arr)) {
            if (sum < length) {
              if (0 > compare(tmp4, tmp2)) {
                arr[num] = tmp4;
                arr[sum] = arr;
                tmp8 = sum;
                num = tmp8;
                if (tmp8 >= tmp13) {
                  break;
                }
              }
            }
            arr[num] = tmp2;
            arr[diff] = arr;
            tmp8 = diff;
          } else if (sum >= length) {
            break;
          } else if (0 <= compare(tmp4, arr)) {
            break;
          } else {
            arr[num] = tmp4;
            arr[sum] = arr;
            tmp8 = sum;
          }
          break;
        }
      }
    }
    return first;
  }
}
function compare(sortIndex, sortIndex2) {
  let diff = sortIndex.sortIndex - sortIndex2.sortIndex;
  if (0 === diff) {
    diff = sortIndex.id - sortIndex2.id;
  }
  return diff;
}
function advanceTimers(currentTime) {
  let tmp = peek(closure_5);
  if (null !== tmp) {
    while (true) {
      if (null === tmp.callback) {
        let tmp11 = pop(closure_5);
        tmp = peek(closure_5);
        if (null === tmp) {
          break;
        }
      } else if (tmp.startTime > currentTime) {
        break;
      } else {
        let tmp5 = pop(closure_5);
        tmp.sortIndex = tmp.expirationTime;
        let tmp8 = push(closure_4, tmp);
      }
      break;
    }
  }
}
function handleTimeout(currentTime) {
  c11 = false;
  advanceTimers(currentTime);
  const tmp2 = c10;
  if (!tmp2) {
    if (null !== peek(closure_4)) {
      c10 = true;
      const tmp12 = c16;
      if (!tmp12) {
        c16 = true;
        schedulePerformWorkUntilDeadline();
      }
    } else {
      const tmp8 = peek(closure_5);
      if (null !== tmp8) {
        requestHostTimeout(handleTimeout, tmp8.startTime - currentTime);
      }
    }
  }
}
function unstable_scheduleCallback$1(priorityLevel, callback, delay) {
  const tmp = getCurrentTime();
  let tmp2 = tmp;
  if ("object" === typeof delay) {
    tmp2 = tmp;
    if (null !== delay) {
      delay = delay.delay;
      let sum = tmp;
      if ("number" === typeof delay) {
        sum = tmp;
        if (0 < delay) {
          sum = tmp + delay;
        }
      }
      tmp2 = sum;
    }
  }
  let num2 = -1;
  if (1 !== priorityLevel) {
    if (2 === priorityLevel) {
      num2 = 250;
    } else if (5 === priorityLevel) {
      num2 = 1073741823;
    } else {
      num2 = 4 === priorityLevel ? 10000 : 5000;
    }
  }
  const sum1 = tmp2 + num2;
  const obj = { id: tmp6, callback, priorityLevel, startTime: tmp2, expirationTime: sum1, sortIndex: -1 };
  let closure_6 = tmp6 + 1;
  if (tmp2 > tmp) {
    obj.sortIndex = tmp2;
    push(closure_5, obj);
    const tmp20 = null === peek(closure_4) && obj === peek(closure_5);
    if (tmp20) {
      const tmp23 = c11;
      if (tmp23) {
        _clearTimeout1(c17);
        c17 = -1;
      } else {
        c11 = true;
      }
      requestHostTimeout(handleTimeout, tmp2 - tmp);
    }
  } else {
    obj.sortIndex = sum1;
    push(closure_4, obj);
    const tmp10 = c10 || c9;
    if (!tmp10) {
      c10 = true;
      const tmp11 = c16;
      if (!tmp11) {
        c16 = true;
        schedulePerformWorkUntilDeadline();
      }
    }
  }
  return obj;
}
function unstable_cancelCallback$1(arg0) {
  arg0.callback = null;
}
function unstable_getCurrentPriorityLevel$1() {
  return c8;
}
function shouldYieldToHost() {
  let flag = true;
  if (!c12) {
    let flag2 = true;
    if (5 > getCurrentTime() - c18) {
      flag2 = false;
    }
    flag = flag2;
  }
  return flag;
}
function requestPaint() {
  c12 = true;
}
function performWorkUntilDeadline() {
  let c7;
  let closure_8;
  let tmp19Result;
  c12 = false;
  const tmp = c16;
  if (tmp) {
    const tmp3 = getCurrentTime();
    let tmp4 = tmp3;
    let closure_18 = tmp3;
    let flag2 = true;
    try {
      c10 = false;
      const tmp5 = c11;
      if (tmp5) {
        c11 = false;
        _clearTimeout1(c17);
        c17 = -1;
      }
      c9 = true;
      try {
        advanceTimers(tmp4);
        const tmp15 = peek(closure_4);
        _null = tmp15;
        if (null !== tmp15) {
          if (_null.expirationTime <= tmp4) {
            while (true) {
              let callback = _null.callback;
              if ("function" === typeof callback) {
                _null.callback = null;
                let priorityLevel = _null.priorityLevel;
                tmp19Result = tmp19(_null.expirationTime <= tmp4);
                tmp4 = getCurrentTime();
                if ("function" === typeof tmp19Result) {
                  break;
                } else {
                  if (_null === peek(closure_4)) {
                    let tmp36 = pop(closure_4);
                  }
                  let tmp39 = advanceTimers(tmp4);
                }
              } else {
                let tmp22 = pop(closure_4);
              }
              let tmp42 = peek(closure_4);
              _null = tmp42;
              if (null !== tmp42) {
                if (_null.expirationTime <= tmp4) {
                  continue;
                } else {
                  _null = null;
                  priorityLevel = tmp9;
                  c9 = false;
                  let tmp58 = flag2;
                  if (tmp58) {
                    let tmp60 = schedulePerformWorkUntilDeadline();
                  } else {
                    c16 = false;
                  }
                }
              }
            }
            _null.callback = tmp19Result;
            advanceTimers(tmp4);
            flag2 = true;
          }
        }
        if (null !== _null) {
          flag2 = true;
        } else {
          const tmp52 = peek(closure_5);
          if (null !== tmp52) {
            requestHostTimeout(handleTimeout, tmp52.startTime - tmp4);
          }
          flag2 = false;
        }
      } catch (tmp61) {
        _null = null;
        priorityLevel = tmp9;
        c9 = false;
        throw tmp61;
      }
    } catch (tmp63) {
      if (flag2) {
        schedulePerformWorkUntilDeadline();
      } else {
        c16 = false;
      }
      throw tmp63;
    }
  }
}
function requestHostTimeout(handleTimeout, arg1) {
  let closure_17 = _setTimeout1(() => {
    handleTimeout(handleTimeout());
  }, arg1);
}
function throwNotImplemented() {
  throw Error("Not implemented.");
}
if ("object" === typeof performance) {
  let getCurrentTime;
  const _performance = performance;
  if ("function" === typeof performance.now) {
    const _performance2 = performance;
    const getCurrentTime2 = function getCurrentTime() {
      return performance.now();
    };
    getCurrentTime = getCurrentTime2;
  }
  let closure_4 = [];
  let closure_5 = [];
  let num = 1;
  let c6 = 1;
  let tmp = null;
  let c7 = null;
  let num2 = 3;
  let c8 = 3;
  let flag = false;
  let c9 = false;
  let c10 = false;
  let c11 = false;
  let c12 = false;
  const _setTimeout = setTimeout;
  let _setTimeout1 = null;
  if ("function" === typeof setTimeout) {
    _setTimeout1 = setTimeout;
  }
  const _clearTimeout = clearTimeout;
  let _clearTimeout1 = null;
  if ("function" === typeof clearTimeout) {
    _clearTimeout1 = clearTimeout;
  }
  const _setImmediate = setImmediate;
  let _setImmediate1 = null;
  if ("undefined" !== typeof setImmediate) {
    _setImmediate1 = setImmediate;
  }
  let c16 = false;
  let c17 = -1;
  let c18 = -1;
  if ("function" === typeof _setImmediate1) {
    function schedulePerformWorkUntilDeadline() {
      _setImmediate1(performWorkUntilDeadline);
    }
  } else {
    if ("undefined" !== typeof globalThis.MessageChannel) {
      const MessageChannel2 = globalThis.MessageChannel;
      const prototype = globalThis.MessageChannel.prototype;
      const self = this;
      const self2 = this;
      const messageChannel = new globalThis.MessageChannel();
      let tmp6 = messageChannel;
      const port2 = messageChannel.port2;
      messageChannel.port1.onmessage = performWorkUntilDeadline;
      schedulePerformWorkUntilDeadline = function schedulePerformWorkUntilDeadline() {
        port2.postMessage(null);
      };
    } else {
      schedulePerformWorkUntilDeadline = function schedulePerformWorkUntilDeadline() {
        _setTimeout1(performWorkUntilDeadline, 0);
      };
    }
  }
  let num4 = 2;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler2 = globalThis.nativeRuntimeScheduler;
    num4 = globalThis.nativeRuntimeScheduler.unstable_UserBlockingPriority;
  }
  const nativeRuntimeScheduler3 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler4 = globalThis.nativeRuntimeScheduler;
    num2 = globalThis.nativeRuntimeScheduler.unstable_NormalPriority;
  }
  const nativeRuntimeScheduler5 = globalThis.nativeRuntimeScheduler;
  let num5 = 4;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler6 = globalThis.nativeRuntimeScheduler;
    num5 = globalThis.nativeRuntimeScheduler.unstable_LowPriority;
  }
  const nativeRuntimeScheduler7 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler8 = globalThis.nativeRuntimeScheduler;
    num = globalThis.nativeRuntimeScheduler.unstable_ImmediatePriority;
  }
  const nativeRuntimeScheduler9 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler10 = globalThis.nativeRuntimeScheduler;
    unstable_scheduleCallback$1 = globalThis.nativeRuntimeScheduler.unstable_scheduleCallback;
  }
  const nativeRuntimeScheduler11 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler12 = globalThis.nativeRuntimeScheduler;
    unstable_cancelCallback$1 = globalThis.nativeRuntimeScheduler.unstable_cancelCallback;
  }
  const nativeRuntimeScheduler13 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler14 = globalThis.nativeRuntimeScheduler;
    unstable_getCurrentPriorityLevel$1 = globalThis.nativeRuntimeScheduler.unstable_getCurrentPriorityLevel;
  }
  const nativeRuntimeScheduler15 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler16 = globalThis.nativeRuntimeScheduler;
    shouldYieldToHost = globalThis.nativeRuntimeScheduler.unstable_shouldYield;
  }
  const nativeRuntimeScheduler17 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler18 = globalThis.nativeRuntimeScheduler;
    requestPaint = globalThis.nativeRuntimeScheduler.unstable_requestPaint;
  }
  const nativeRuntimeScheduler19 = globalThis.nativeRuntimeScheduler;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler20 = globalThis.nativeRuntimeScheduler;
    getCurrentTime = globalThis.nativeRuntimeScheduler.unstable_now;
  }
  const nativeRuntimeScheduler21 = globalThis.nativeRuntimeScheduler;
  let num6 = 5;
  if ("undefined" !== typeof globalThis.nativeRuntimeScheduler) {
    const nativeRuntimeScheduler22 = globalThis.nativeRuntimeScheduler;
    num6 = globalThis.nativeRuntimeScheduler.unstable_IdlePriority;
  }
  exports.unstable_IdlePriority = num6;
  exports.unstable_ImmediatePriority = num;
  exports.unstable_LowPriority = num5;
  exports.unstable_NormalPriority = num2;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = num4;
  exports.unstable_cancelCallback = unstable_cancelCallback$1;
  exports.unstable_forceFrameRate = throwNotImplemented;
  exports.unstable_getCurrentPriorityLevel = unstable_getCurrentPriorityLevel$1;
  exports.unstable_next = throwNotImplemented;
  exports.unstable_now = getCurrentTime;
  exports.unstable_requestPaint = requestPaint;
  exports.unstable_runWithPriority = throwNotImplemented;
  exports.unstable_scheduleCallback = unstable_scheduleCallback$1;
  exports.unstable_shouldYield = shouldYieldToHost;
  exports.unstable_wrapCallback = throwNotImplemented;
}
let closure_3 = Date.now();
getCurrentTime = function getCurrentTime() {
  return Date.now() - closure_3;
};
