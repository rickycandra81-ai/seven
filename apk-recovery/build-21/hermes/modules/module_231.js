// Module ID: 231
// Function ID: 3267
// Dependencies: [8, 9, 167, 166, 168, 232]

// Module 231
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod166 from "module_166" /* 166 */;
import module_167 from "module_167" /* 167 */;
import module_168 from "module_168" /* 168 */;
import dispatchTrustedEvent from "dispatchTrustedEvent" /* 232 */;

function validateCallback(arg0, c5) {
  if (typeof arg0 !== "function") {
    if (typeof arg0 !== "object") {
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Failed to execute '" + c5 + "' on 'EventTarget': parameter 2 is not of type 'Object'.");
      throw typeError;
    }
  }
}
function getDefaultPassiveValue(arg0, arg1) {
  return false;
}
function dispatch(arg0, bubbles) {
  setEventDispatchFlag(bubbles, true);
  const arr = getEventPath(arg0, undefined);
  module_168.setComposedPath(bubbles, arr);
  module_168.setTarget(bubbles, arg0);
  let diff = arr.length - 1;
  if (diff >= 0) {
    while (!module_168.getStopPropagationFlag(bubbles)) {
      let CAPTURING_PHASE;
      let tmp8 = arr[diff];
      let setEventPhase = module_168.setEventPhase;
      if (tmp8 === arg0) {
        CAPTURING_PHASE = module_166.default.AT_TARGET;
      } else {
        CAPTURING_PHASE = module_166.default.CAPTURING_PHASE;
      }
      let setEventPhaseResult = setEventPhase(bubbles, CAPTURING_PHASE);
      let tmp18 = invoke(tmp8, bubbles, module_166.default.CAPTURING_PHASE);
      diff = diff - 1;
      if (diff < 0) {
        break;
      }
    }
  }
  for (const item10045 of arr) {
    let tmp19 = item10045;
    if (module_168.getStopPropagationFlag(bubbles)) {
      obj.return();
      break;
    } else {
      let BUBBLING_PHASE;
      if (!bubbles.bubbles) {
        if (tmp19 !== arg0) {
          obj.return();
          break;
        }
        break;
      }
      let setEventPhase2 = module_168.setEventPhase;
      if (tmp19 === arg0) {
        BUBBLING_PHASE = module_166.default.AT_TARGET;
      } else {
        BUBBLING_PHASE = module_166.default.BUBBLING_PHASE;
      }
      let setEventPhase2Result = setEventPhase2(bubbles, BUBBLING_PHASE);
      let tmp36 = invoke(tmp19, bubbles, module_166.default.BUBBLING_PHASE);
      continue;
    }
    let setEventPhaseResult1 = module_168.setEventPhase(bubbles, module_166.default.NONE);
    let setCurrentTargetResult = module_168.setCurrentTarget(bubbles, null);
    let setComposedPathResult1 = module_168.setComposedPath(bubbles, []);
    let flag = false;
    let tmp47 = setEventDispatchFlag(bubbles, false);
    let result = module_168.setStopImmediatePropagationFlag(bubbles, false);
    let result1 = module_168.setStopPropagationFlag(bubbles, false);
  }
}
function getEventPath(arg0, arg1) {
  let tmp = arg0;
  const items = [];
  if (arg0 != null) {
    do {
      let arr = items.push(tmp);
      tmp = tmp[dispatchTrustedEvent.EVENT_TARGET_GET_THE_PARENT_KEY]();
    } while (tmp != null);
  }
  return items;
}
function invoke(removeEventListener, type, arg2) {
  const obj = getListenersForPhase(removeEventListener, arg2 === module_166.default.CAPTURING_PHASE);
  module_168.setCurrentTarget(type, removeEventListener);
  let value;
  if (obj != null) {
    value = obj.get(type.type);
  }
  if (value != null) {
    const _Array = Array;
    const arr = Array.from(value.values());
    module_168.setCurrentTarget(type, removeEventListener);
    const iter = arr[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      if (nextResult.removed) {
        continue;
      } else {
        if (tmp6.once) {
          let removed = removeEventListener.removeEventListener(type.type, tmp6.callback, arg2 === module_166.default.CAPTURING_PHASE);
        }
        if (tmp6.passive) {
          let result = module_168.setInPassiveListenerFlag(type, true);
        }
        let event = global.event;
        global.event = type;
        let callback = tmp6.callback;
        try {
          if (typeof callback === "function") {
            let callResult = callback.call(removeEventListener, type);
          } else if (typeof callback.handleEvent === "function") {
            let handleEventResult = callback.handleEvent(type);
          }
        } catch (tmp30) {
          let _console = console;
          let errorResult = console.error(tmp30);
          if (tmp6.passive) {
            let result1 = module_168.setInPassiveListenerFlag(type, false);
          }
          global.event = event;
          if (module_168.getStopImmediatePropagationFlag(type)) {
            iter.return();
            break;
          }
          break;
        }
      }
    }
  }
}
function getListenersForPhase(removeEventListener, arg1) {
  let tmp3;
  const tmp = arg1;
  if (tmp) {
    tmp3 = removeEventListener[closure_7];
  } else {
    tmp3 = removeEventListener[closure_8];
  }
  return tmp3;
}
function setListenersMap(arg0, arg1, arg2) {
  const tmp = arg1;
  if (tmp) {
    arg0[closure_7] = arg2;
  } else {
    arg0[closure_8] = arg2;
  }
}
function getEventDispatchFlag(arg0) {
  return arg0[closure_9];
}
function setEventDispatchFlag(bubbles, arg1) {
  bubbles[closure_9] = arg1;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_166 = _interopDefault(_mod166);
let tmp3 = (() => {
  let isTrusted;
  class EventTarget {
    constructor() {
      _classCallCheck.default(this, EventTarget);
    }
  }
  const entry = {
    key: "addEventListener",
    value: function addEventListener(arg0, callback) {
      let BooleanResult2;
      let flag;
      let flag2;
      let tmp3;
      const self = this;
      let closure_0 = callback;
      if (arguments.length > 2) {
        let obj;
        if (arguments[2] !== undefined) {
          obj = arguments[2];
        }
        if (arguments.length < 2) {
          const _TypeError2 = TypeError;
          const _HermesInternal = HermesInternal;
          const prototype4 = TypeError.prototype;
          const self8 = this;
          const self9 = this;
          const typeError = new TypeError("Failed to execute 'addEventListener' on 'EventTarget': 2 arguments required, but only " + arguments.length + " present.");
          throw typeError;
        } else if (callback != null) {
          validateCallback(callback, "addEventListener");
          const _String = String;
          const StringResult = String(arg0);
          if (obj != null) {
            let flag3;
            const tmp = typeof obj;
            if (tmp !== "object") {
              let aborted;
              if (tmp3 != null) {
                aborted = tmp3.aborted;
              }
              if (!aborted) {
                const obj2 = getListenersForPhase(self, BooleanResult2);
                let value;
                if (obj2 != null) {
                  value = obj2.get(StringResult);
                }
                if (value == null) {
                  let obj3 = obj2;
                  if (obj2 == null) {
                    const _Map = Map;
                    const prototype2 = Map.prototype;
                    const self4 = this;
                    const self5 = this;
                    const map = new Map();
                    setListenersMap(self, BooleanResult2, map);
                    obj3 = map;
                  }
                  const _Map2 = Map;
                  const prototype3 = Map.prototype;
                  const self6 = this;
                  const self7 = this;
                  const map1 = new Map();
                  const result = obj3.set(StringResult, map1);
                  value = map1;
                }
                const obj4 = { callback, passive: flag, once: flag2, removed: false };
                const result1 = value.set(callback, obj4);
                if (tmp3 != null) {
                  const obj5 = { once: true };
                  const listener = tmp3.addEventListener("abort", () => {
                    obj4.removed = true;
                    if (value.get(closure_0) === obj4) {
                      value.delete(closure_0);
                    }
                  }, obj5);
                }
              }
            }
            const _Boolean2 = Boolean;
            const BooleanResult = Boolean(obj.capture);
            if (obj.passive == null) {
              getDefaultPassiveValue(undefined, undefined);
              flag3 = false;
            } else {
              const _Boolean3 = Boolean;
              flag3 = Boolean(obj.passive);
            }
            const _Boolean4 = Boolean;
            const BooleanResult1 = Boolean(obj.once);
            const signal = obj.signal;
            BooleanResult2 = BooleanResult;
            flag = flag3;
            flag2 = BooleanResult1;
            tmp3 = signal;
            if (signal !== undefined) {
              const _AbortSignal = AbortSignal;
              BooleanResult2 = BooleanResult;
              flag = flag3;
              flag2 = BooleanResult1;
              tmp3 = signal;
              if (!(signal instanceof AbortSignal)) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError1 = new TypeError("Failed to execute 'addEventListener' on 'EventTarget': Failed to read the 'signal' property from 'AddEventListenerOptions': Failed to convert value to 'AbortSignal'.");
                throw typeError1;
              }
            }
          }
          const _Boolean = Boolean;
          BooleanResult2 = Boolean(obj);
          flag = false;
          flag2 = false;
          tmp3 = null;
        }
      }
      obj = {};
    }
  };
  const items = [entry, , , , ];
  const entry1 = {
    key: "removeEventListener",
    value: function removeEventListener(arg0, arg1) {
      if (arguments.length > 2) {
        let obj;
        if (arguments[2] !== undefined) {
          obj = arguments[2];
        }
        if (arguments.length < 2) {
          const _TypeError = TypeError;
          const _HermesInternal = HermesInternal;
          const self2 = this;
          const self3 = this;
          const typeError = new TypeError("Failed to execute 'removeEventListener' on 'EventTarget': 2 arguments required, but only " + arguments.length + " present.");
          throw typeError;
        } else if (arg1 != null) {
          validateCallback(arg1, "removeEventListener");
          const _String = String;
          let BooleanResult = obj;
          const StringResult = String(arg0);
          if (typeof obj !== "boolean") {
            const _Boolean = Boolean;
            BooleanResult = Boolean(obj.capture);
          }
          const self = this;
          const obj2 = getListenersForPhase(this, BooleanResult);
          let value;
          if (obj2 != null) {
            value = obj2.get(StringResult);
          }
          if (value != null) {
            const value2 = value.get(arg1);
            if (value2 != null) {
              value2.removed = true;
              value.delete(arg1);
            }
          }
        }
      }
      obj = {};
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "dispatchEvent",
    value: function dispatchEvent(defaultPrevented) {
      if (defaultPrevented instanceof module_166.default) {
        if (getEventDispatchFlag(defaultPrevented)) {
          const _Error = Error;
          const prototype2 = Error.prototype;
          const self4 = this;
          const self5 = this;
          const error = new Error("Failed to execute 'dispatchEvent' on 'EventTarget': The event is already being dispatched.");
          throw error;
        } else {
          isTrusted.setIsTrusted(defaultPrevented, false);
          const self3 = this;
          dispatch(this, defaultPrevented);
          return !defaultPrevented.defaultPrevented;
        }
      } else {
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("Failed to execute 'dispatchEvent' on 'EventTarget': parameter 1 is not of type 'Event'.");
        throw typeError;
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: dispatchTrustedEvent.EVENT_TARGET_GET_THE_PARENT_KEY,
    value() {
      return null;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: dispatchTrustedEvent.INTERNAL_DISPATCH_METHOD_KEY,
    value(arg0) {
      dispatch(this, arg0);
    }
  };
  items[4] = entry4;
  return _createClass.default(EventTarget, items);
})();
let closure_6 = tmp3;
module_167.setPlatformObject(tmp3);
let closure_7 = Symbol("capturingListeners");
let closure_8 = Symbol("bubblingListeners");
let closure_9 = Symbol("Event.dispatch");

export default closure_6;
