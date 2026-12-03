// Module ID: 321
// Function ID: 4570
// Dependencies: [322, 341, 347, 350, 351, 357, 348, 358, 359, 333, 360, 361, 339, 362, 363, 329, 340]

// Module 321
import flushValue2 from "flushValue" /* 329 */;
import _mod333 from "module_333" /* 333 */;
import _mod339 from "module_339" /* 339 */;
import _mod340 from "module_340" /* 340 */;
import _mod341 from "module_341" /* 341 */;
import _mod347 from "module_347" /* 347 */;
import _mod348 from "module_348" /* 348 */;
import _mod350 from "module_350" /* 350 */;
import unstable_createAnimatedComponentWithAllowlist2 from "unstable_createAnimatedComponentWithAllowlist" /* 351 */;
import _mod357 from "module_357" /* 357 */;
import _mod358 from "module_358" /* 358 */;
import _mod359 from "module_359" /* 359 */;
import _mod360 from "module_360" /* 360 */;
import _mod361 from "module_361" /* 361 */;
import _mod362 from "module_362" /* 362 */;
import _mod363 from "module_363" /* 363 */;
import attachNativeEventImpl_mod from "attachNativeEventImpl" /* 322 */;

let closure_4;

let attachNativeEventImpl = attachNativeEventImpl_mod;
const module_341 = _interopDefault(_mod341);
const module_347 = _interopDefault(_mod347);
const module_350 = _interopDefault(_mod350);
const unstable_createAnimatedComponentWithAllowlist = _interopDefault(unstable_createAnimatedComponentWithAllowlist2);
const module_357 = _interopDefault(_mod357);
const module_348 = _interopDefault(_mod348);
const module_358 = _interopDefault(_mod358);
const module_359 = _interopDefault(_mod359);
const module_333 = _interopDefault(_mod333);
const module_360 = _interopDefault(_mod360);
const module_361 = _interopDefault(_mod361);
const module_339 = _interopDefault(_mod339);
const module_362 = _interopDefault(_mod362);
const module_363 = _interopDefault(_mod363);
const flushValue = _interopDefault(flushValue2);
const module_340 = _interopDefault(_mod340);
function _combineCallbacks(arg0, onComplete) {
  onComplete = arg0;
  let closure_0 = arg0;
  if (arg0) {
    if (onComplete.onComplete) {
      return function() {
        if (onComplete.onComplete) {
          onComplete = onComplete.onComplete;
          const items = [];
          HermesBuiltin.arraySpread(items, arguments, 0);
          HermesBuiltin.apply(onComplete, items, onComplete);
        }
        const tmp11 = closure_0;
        if (tmp11) {
          const items1 = [];
          HermesBuiltin.arraySpread(items1, arguments, 0);
          HermesBuiltin.apply(closure_0, items1, undefined);
        }
      };
    }
  }
  if (!onComplete) {
    onComplete = onComplete.onComplete;
  }
  return onComplete;
}
function maybeVectorAnim(_default, defaultResult, decayImpl) {
  let a;
  let b;
  let g;
  let r;
  let x;
  let y;
  if (_default instanceof module_340.default) {
    const obj2 = {};
    const merged = Object.assign(defaultResult);
    const obj3 = {};
    const merged1 = Object.assign(defaultResult);
    for (const key10054 in defaultResult) {
      ({ x, y } = defaultResult[key10054]);
      if (x === undefined) {
        continue;
      } else {
        if (y === undefined) {
          continue;
        } else {
          obj2[key10054] = x;
          obj3[key10054] = y;
          continue;
        }
        continue;
      }
      continue;
    }
    const items = [decayImpl(_default.x, obj2), ];
    decayImpl(_default.x, obj2);
    items[1] = decayImpl(_default.y, obj3);
    const obj4 = { stopTogether: false };
    return parallelImpl(items, obj4);
  } else if (_default instanceof module_348.default) {
    const obj = {};
    const merged2 = Object.assign(defaultResult);
    const obj5 = {};
    const merged3 = Object.assign(defaultResult);
    const obj6 = {};
    const merged4 = Object.assign(defaultResult);
    const obj7 = {};
    const merged5 = Object.assign(defaultResult);
    for (const key10029 in defaultResult) {
      ({ r, g, b, a } = defaultResult[key10029]);
      if (r === undefined) {
        continue;
      } else {
        if (g === undefined) {
          continue;
        } else {
          if (b === undefined) {
            continue;
          } else {
            if (a === undefined) {
              continue;
            } else {
              obj[key10029] = r;
              obj5[key10029] = g;
              obj6[key10029] = b;
              obj7[key10029] = a;
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    }
    const tmp16 = decayImpl(_default.r, obj);
    const tmp17 = decayImpl(_default.g, obj5);
    const items1 = [tmp16, tmp17, decayImpl(_default.b, obj6), ];
    decayImpl(_default.b, obj6);
    items1[3] = decayImpl(_default.a, obj7);
    const obj8 = { stopTogether: false };
    return parallelImpl(items1, obj8);
  } else {
    return null;
  }
}
function springImpl(_default, defaultResult) {
  function start(stopTracking, toValue, arg2) {
    const tmp = _combineCallbacks(arg2, toValue);
    stopTracking.stopTracking();
    if (toValue.toValue instanceof module_339.default) {
      const prototype2 = _default2.prototype;
      const self3 = this;
      const self4 = this;
      const track = stopTracking.track;
      const _default21 = new module_363.default(stopTracking, toValue.toValue, start.default, toValue, tmp);
      track(_default21);
    } else {
      const prototype = _default.prototype;
      const self = this;
      const self2 = this;
      const animate = stopTracking.animate;
      const _default1 = new start.default(toValue);
      animate(_default1, tmp);
    }
  }
  let tmp = maybeVectorAnim(_default, defaultResult, springImpl);
  if (!tmp) {
    let obj = {
      start(arg0) {
          start(closure_0, closure_1, arg0);
        },
      stop() {
          _default.stopAnimation();
        },
      reset() {
          _default.resetAnimation();
        },
      _startNativeLoop(arg0) {
          const obj = {};
          const merged = Object.assign(closure_1);
          obj["iterations"] = arg0;
          start(closure_0, obj);
        },
      _isUsingNativeDriver() {
          return defaultResult.useNativeDriver || false;
        }
    };
    tmp = obj;
  }
  return tmp;
}
function timingImpl(_default, defaultResult) {
  function start(stopTracking, toValue, arg2) {
    const tmp = _combineCallbacks(arg2, toValue);
    stopTracking.stopTracking();
    if (toValue.toValue instanceof module_339.default) {
      const prototype2 = _default2.prototype;
      const self3 = this;
      const self4 = this;
      const track = stopTracking.track;
      const _default21 = new module_363.default(stopTracking, toValue.toValue, module_350.default, toValue, tmp);
      track(_default21);
    } else {
      const prototype = _default.prototype;
      const self = this;
      const self2 = this;
      const animate = stopTracking.animate;
      const _default1 = new module_350.default(toValue);
      animate(_default1, tmp);
    }
  }
  let tmp = maybeVectorAnim(_default, defaultResult, timingImpl);
  if (!tmp) {
    let obj = {
      start(arg0, arg1) {
          const obj = {};
          const merged = Object.assign(closure_1);
          obj["isLooping"] = arg1;
          start(closure_0, obj, arg0);
        },
      stop() {
          _default.stopAnimation();
        },
      reset() {
          _default.resetAnimation();
        },
      _startNativeLoop(arg0) {
          const obj = {};
          const merged = Object.assign(closure_1);
          obj["iterations"] = arg0;
          start(closure_0, obj);
        },
      _isUsingNativeDriver() {
          return defaultResult.useNativeDriver || false;
        }
    };
    tmp = obj;
  }
  return tmp;
}
function decayImpl(_default, defaultResult) {
  function start(stopTracking, arg1, arg2) {
    const tmp = _combineCallbacks(arg2, arg1);
    stopTracking.stopTracking();
    const animate = stopTracking.animate;
    _default = new defaultResult.default(arg1);
    animate(_default, tmp);
  }
  let tmp = maybeVectorAnim(_default, defaultResult, decayImpl);
  if (!tmp) {
    let obj = {
      start(arg0) {
          start(closure_0, closure_1, arg0);
        },
      stop() {
          _default.stopAnimation();
        },
      reset() {
          _default.resetAnimation();
        },
      _startNativeLoop(arg0) {
          const obj = {};
          const merged = Object.assign(closure_1);
          obj["iterations"] = arg0;
          start(closure_0, obj);
        },
      _isUsingNativeDriver() {
          return defaultResult.useNativeDriver || false;
        }
    };
    tmp = obj;
  }
  return tmp;
}
function sequenceImpl(arg0) {
  let closure_0 = arg0;
  let c1 = 0;
  let obj = {
    start(fn, arg1) {
      closure_0 = fn;
      c1 = arg1;
      function onComplete(finished) {
        if (finished.finished) {
          const sum = c1 + 1;
          c1 = sum;
          if (sum === fn.length) {
            c1 = 0;
            const tmp12 = fn;
            if (tmp12) {
              fn(finished);
            }
          } else {
            const obj = fn[c1];
            obj.start(onComplete, c1);
          }
        } else {
          const tmp = fn;
          if (tmp) {
            fn(finished);
          }
        }
      }
      if (closure_0.length === 0) {
        if (fn) {
          const obj2 = { finished: true };
          fn(obj2);
        }
      } else {
        let tmp = closure_0;
        let obj = closure_0[c1];
        obj.start(onComplete, arg1);
      }
    },
    stop() {
      if (c1 < closure_0.length) {
        const obj = closure_0[c1];
        obj.stop();
      }
    },
    reset() {
      const item = closure_0.forEach((reset, index) => {
        if (index <= c1) {
          reset.reset();
        }
      });
      c1 = 0;
    },
    _startNativeLoop() {
      const error = new Error("Loops run using the native driver cannot contain Animated.sequence animations");
      throw error;
    },
    _isUsingNativeDriver() {
      return false;
    }
  };
  return obj;
}
function parallelImpl(items, stopTogether) {
  let c1 = 0;
  let closure_2 = {};
  let tmp = stopTogether;
  if (tmp) {
    const flag = false;
    tmp = stopTogether.stopTogether === false;
  }
  let closure_3 = !tmp;
  let obj = {
    start(fn, arg1) {
      let sum;
      items = fn;
      c1 = arg1;
      if (c1 === items.length) {
        if (fn) {
          obj = { finished: true };
          fn(obj);
        }
      } else {
        const item = items.forEach((start, index) => {
          function cb(finished) {
            closure_2_2[index] = true;
            c1 = c1 + 1;
            if (c1 === index.length) {
              c1 = 0;
              const tmp5 = index;
              if (tmp5) {
                index(finished);
              }
            } else if (!finished.finished) {
              const tmp2 = closure_2_3;
              if (tmp2) {
                obj.stop();
              }
            }
          }
          if (start) {
            let tmp2 = closure_1;
            start.start(cb, closure_1);
          } else {
            obj = { finished: true };
            cb(obj);
          }
        });
      }
    },
    stop() {
      const item = items.forEach((stop, index) => {
        if (!closure_1_2[index]) {
          stop.stop();
        }
        closure_1_2[index] = true;
      });
    },
    reset() {
      const item = items.forEach((reset, index) => {
        reset.reset();
        closure_1_2[index] = false;
        c1 = 0;
      });
    },
    _startNativeLoop() {
      const error = new Error("Loops run using the native driver cannot contain Animated.parallel animations");
      throw error;
    },
    _isUsingNativeDriver() {
      return false;
    }
  };
  return obj;
}
function delayImpl(delay) {
  const _default = new flushValue.default(0);
  const obj = { toValue: 0, delay, duration: 0, useNativeDriver: false };
  return timingImpl(_default, obj);
}
let closure_23 = {
  Value: flushValue.default,
  ValueXY: module_340.default,
  Color: module_348.default,
  Interpolation: module_333.default,
  Node: module_339.default,
  decay: decayImpl,
  timing: timingImpl,
  spring: springImpl,
  add: function addImpl(arg0, arg1) {
    const _default = new module_357.default(arg0, arg1);
    return _default;
  },
  subtract: function subtractImpl(arg0, arg1) {
    const _default = new module_362.default(arg0, arg1);
    return _default;
  },
  divide: function divideImpl(arg0, arg1) {
    const _default = new module_359.default(arg0, arg1);
    return _default;
  },
  multiply: function multiplyImpl(arg0, arg1) {
    const _default = new module_361.default(arg0, arg1);
    return _default;
  },
  modulo: function moduloImpl(arg0, arg1) {
    const _default = new module_360.default(arg0, arg1);
    return _default;
  },
  diffClamp: function diffClampImpl(arg0, arg1, arg2) {
    const _default = new module_358.default(arg0, arg1, arg2);
    return _default;
  },
  delay: delayImpl,
  sequence: sequenceImpl,
  parallel: parallelImpl,
  stagger: function staggerImpl(arg0, arr) {
    let closure_0 = arg0;
    return parallelImpl(arr.map((item, index) => {
      const items = [delayImpl(closure_0 * index), item];
      return sequenceImpl(items);
    }));
  },
  loop: function loopImpl(arg0) {
    let num;
    let navigation = arg0;
    if (arguments.length > 1) {
      let obj;
      if (arguments[1] !== undefined) {
        obj = arguments[1];
      }
      const iterations = obj.iterations;
      const resetBeforeIteration = obj.resetBeforeIteration;
      let flag = true;
      if (resetBeforeIteration !== undefined) {
        flag = resetBeforeIteration;
      }
      let c3 = false;
      let c4 = 0;
      return {
        start(fn) {
            navigation = fn;
            function restart() {
              if (arguments.length > 0) {
                let first;
                if (arguments[0] !== undefined) {
                  first = arguments[0];
                }
                const tmp = closure_1_3;
                if (!tmp) {
                  if (closure_4 !== restart) {
                    if (first.finished !== false) {
                      closure_4 = closure_4 + 1;
                      if (false) {
                        navigation.reset();
                      }
                      navigation.start(restart, restart === -1);
                    }
                  }
                }
                const tmp12 = navigation;
                if (tmp12) {
                  navigation(first);
                }
              }
              first = { finished: true };
            }
            let tmp = navigation;
            if (tmp) {
              if (restart !== 0) {
                if (navigation._isUsingNativeDriver()) {
                  navigation._startNativeLoop(restart);
                } else {
                  restart();
                }
              }
            }
            if (fn) {
              const obj = { finished: true };
              fn(obj);
            }
          },
        stop() {
            c3 = true;
            navigation.stop();
          },
        reset() {
            c4 = 0;
            c3 = false;
            navigation.reset();
          },
        _startNativeLoop() {
            const error = new Error("Loops run using the native driver cannot contain Animated.loop animations");
            throw error;
          },
        _isUsingNativeDriver() {
            return navigation._isUsingNativeDriver();
          }
      };
    }
    obj = {};
  },
  event: function eventImpl(_argMapping, useNativeDriver) {
    const animatedEvent = new attachNativeEventImpl.AnimatedEvent(_argMapping, useNativeDriver);
    return animatedEvent.__isNative ? animatedEvent : animatedEvent.__getHandler();
  },
  createAnimatedComponent: unstable_createAnimatedComponentWithAllowlist.default,
  attachNativeEvent: attachNativeEventImpl.attachNativeEventImpl,
  forkEvent: function forkEventImpl(__addListener, listener) {
    attachNativeEventImpl = __addListener;
    if (__addListener) {
      if (__addListener instanceof attachNativeEventImpl.AnimatedEvent) {
        __addListener.__addListener(listener);
        return __addListener;
      } else {
        return function() {
          if (typeof closure_0 === "function") {
            const items = [];
            HermesBuiltin.arraySpread(items, arguments, 0);
            HermesBuiltin.apply(closure_0, items, undefined);
          }
          listener(...arguments);
        };
      }
    } else {
      return listener;
    }
  },
  unforkEvent: function unforkEventImpl(__removeListener, arg1) {
    const tmp = __removeListener;
    if (tmp) {
      if (__removeListener instanceof attachNativeEventImpl.AnimatedEvent) {
        __removeListener.__removeListener(arg1);
      }
    }
  },
  Event: attachNativeEventImpl.AnimatedEvent
};

export default closure_23;
