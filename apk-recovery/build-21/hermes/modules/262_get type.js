// Module ID: 262
// Function ID: 3666
// Name: get type
// Dependencies: []

// Module 262 (get type)
let callResult;

function pd(arg0) {
  const value = weakMap.get(arg0);
  console.assert(value != null, "'this' is expected an Event object, but got", arg0);
  return value;
}
function setCancelFlag(passiveListener) {
  if (passiveListener.passiveListener != null) {
    const _console = console;
    if (typeof console !== "undefined") {
      const _console2 = console;
      if (typeof console.error === "function") {
        const _console3 = console;
        console.error("Unable to preventDefault inside passive event listener invocation.", passiveListener.passiveListener);
      }
    }
  } else if (passiveListener.event.cancelable) {
    passiveListener.canceled = true;
    if (typeof passiveListener.event.preventDefault === "function") {
      const event = passiveListener.event;
      event.preventDefault();
    }
  }
}
class Event {
  constructor(eventTarget, event) {
    let num;
    let timeStamp;
    const self = this;
    const obj = { eventTarget, event, eventPhase: 2, currentTarget: eventTarget, canceled: false, stopped: false, immediateStopped: false, passiveListener: null, timeStamp };
    timeStamp = event.timeStamp;
    const set = weakMap.set;
    if (!timeStamp) {
      const _Date = Date;
      timeStamp = Date.now();
    }
    const result = set(self, obj);
    Object.defineProperty(self, "isTrusted", { value: false, enumerable: true });
    const keys = Object.keys(event);
    for (let num = 0; num < keys.length; num = num + 1) {
      let tmp5 = keys[num];
      if (!(tmp5 in self)) {
        let _Object = Object;
        let definePropertyResult1 = Object.defineProperty(self, tmp5, defineRedirectDescriptor(tmp5));
      }
    }
  }
}
function defineRedirectDescriptor(arg0) {
  let closure_0 = arg0;
  return {
    get() {
      return pd(this).event[closure_0];
    },
    set(arg0) {
      pd(this).event[closure_0] = arg0;
    },
    configurable: true,
    enumerable: true
  };
}
function defineCallDescriptor(arg0) {
  let closure_0 = arg0;
  let obj = {
    value() {
      const event = pd(this).event;
      const obj = event[closure_0];
      return obj(...arguments);
    },
    configurable: true,
    enumerable: true
  };
  return obj;
}
function defineWrapper(wrapper, prototypeOf) {
  let obj2;
  weakMap = wrapper;
  class CustomEvent {
    constructor(arg0, arg1) {
      callResult = closure_0.call(this, wrapper, prototypeOf);
      return;
    }
  }
  const keys = Object.keys(prototypeOf);
  if (keys.length === 0) {
    return wrapper;
  } else {
    const _Object3 = Object;
    const obj = { constructor: obj2 };
    obj2 = { value: null, configurable: true, writable: true };
    class CustomEvent {
      constructor(arg0, arg1) {
        callResult = closure_0.call(this, wrapper, prototypeOf);
        return;
      }
    }
    CustomEvent.prototype = Object.create(wrapper.prototype, obj);
    while (0 < keys.length) {
      let tmp = keys[num];
      if (!(tmp in wrapper.prototype)) {
        let tmp5;
        let _Object = Object;
        let _Object2 = Object;
        class CustomEvent {
          constructor(arg0, arg1) {
            callResult = closure_0.call(this, wrapper, prototypeOf);
            return;
          }
        }
        if (typeof Object.getOwnPropertyDescriptor(prototypeOf, tmp).value === "function") {
          tmp5 = defineCallDescriptor(tmp);
        } else {
          tmp5 = defineRedirectDescriptor(tmp);
        }
        let definePropertyResult = defineProperty(tmp3, tmp, tmp5);
      }
      class CustomEvent {
        constructor(arg0, arg1) {
          callResult = closure_0.call(this, wrapper, prototypeOf);
          return;
        }
      }
    }
    return CustomEvent;
  }
}
function getWrapper(prototypeOf) {
  if (prototypeOf != null) {
    const _Object = Object;
    if (prototypeOf !== Object.prototype) {
      let value = weakMap1.get(prototypeOf);
      if (value == null) {
        const _Object2 = Object;
        const tmp6 = defineWrapper(getWrapper(Object.getPrototypeOf(prototypeOf)), prototypeOf);
        const result = weakMap1.set(prototypeOf, tmp6);
        value = tmp6;
      }
      return value;
    }
  }
  return Event;
}
function wrapEvent(self, type) {
  const tmp = getWrapper(Object.getPrototypeOf(type));
  const tmp2 = new tmp(self, type);
  return tmp2;
}
function isStopped(arg0) {
  return pd(arg0).immediateStopped;
}
function setEventPhase(arg0, arg1) {
  pd(arg0).eventPhase = 0;
}
function setCurrentTarget(arg0, arg1) {
  pd(arg0).currentTarget = null;
}
function setPassiveListener(arg0, passiveListener) {
  pd(arg0).passiveListener = passiveListener;
}
function isObject(obj) {
  return obj !== null && typeof obj === "object";
}
function getListeners(self) {
  const value = weakMap2.get(self);
  if (value == null) {
    const _TypeError = TypeError;
    self = this;
    const self2 = this;
    const typeError = new TypeError("'this' is expected an EventTarget object, but got another value.");
    throw typeError;
  } else {
    return value;
  }
}
function defineEventAttributeDescriptor(abort) {
  let listenerType;
  let closure_0 = abort;
  let obj = {
    get() {
      const obj = getListeners(this);
      let iter = obj.get(closure_0);
      if (iter != null) {
        while (iter.listenerType !== listenerType) {
          iter = iter.next;
        }
        return iter.listener;
      }
      return null;
    },
    set(fn) {
      let tmp = fn;
      if (typeof fn !== "function") {
        tmp = fn;
        if (!isObject(fn)) {
          tmp = null;
        }
      }
      const obj = getListeners(this);
      const value = obj.get(closure_0);
      let tmp4 = null;
      let iter = value;
      let tmp5 = null;
      if (value != null) {
        do {
          let tmp9 = iter;
          if (iter.listenerType === listenerType) {
            if (tmp4 !== null) {
              tmp4.next = iter.next;
              tmp9 = tmp4;
            } else if (iter.next !== null) {
              let result = obj.set(closure_0, iter.next);
              tmp9 = tmp4;
            } else {
              let deleteResult = obj.delete(closure_0);
              tmp9 = tmp4;
            }
          }
          iter = iter.next;
          tmp4 = tmp9;
          tmp5 = tmp9;
        } while (iter != null);
      }
      if (tmp !== null) {
        const obj2 = { listener: tmp, listenerType, passive: false, once: false, next: null };
        if (tmp5 === null) {
          const result1 = obj.set(closure_0, obj2);
        } else {
          tmp5.next = obj2;
        }
      }
    },
    configurable: true,
    enumerable: true
  };
  return obj;
}
function defineEventAttribute(prototype, abort) {
  const combined = "on" + abort;
  defineProperty(prototype, combined, defineEventAttributeDescriptor(abort));
}
function defineCustomEventTarget(array) {
  let length;
  class CustomEventTarget {
    constructor() {
      callResult = closure_1_24.call(this);
      return;
    }
  }
  const obj = { value: CustomEventTarget, configurable: true, writable: true };
  CustomEventTarget.prototype = Object.create(EventTarget.prototype, { constructor: obj });
  let num = 0;
  if (0 < array.length) {
    do {
      let tmp2 = defineEventAttribute(CustomEventTarget.prototype, array[num]);
      num = num + 1;
      length = array.length;
    } while (num < length);
  }
  return CustomEventTarget;
}
class EventTarget {
  constructor() {
    let length;
    if (this instanceof EventTarget) {
      const _Map = Map;
      const prototype3 = Map.prototype;
      const self5 = this;
      const self6 = this;
      const set = weakMap2.set;
      const map = new Map();
      const result = set(tmp, map);
    } else {
      if (arguments.length === 1) {
        const _Array = Array;
        if (Array.isArray(arguments[0])) {
          return defineCustomEventTarget(arguments[0]);
        }
      }
      if (arguments.length > 0) {
        const _Array2 = Array;
        const prototype2 = Array.prototype;
        const self3 = this;
        const self4 = this;
        const array = new Array(arguments.length);
        let num4 = 0;
        if (0 < arguments.length) {
          do {
            array[num4] = arguments[num4];
            num4 = num4 + 1;
            length = arguments.length;
          } while (num4 < length);
        }
        return defineCustomEventTarget(array);
      } else {
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("Cannot call a class as a function");
        throw typeError;
      }
    }
  }
}
let obj = {
  enumerable: true,
  get() {
    return EventTarget;
  }
};
let definePropertyResult1 = Object.defineProperty(exports, "default", obj);
let weakMap = new WeakMap();
const weakMap1 = new WeakMap();
const obj4 = {
  composedPath() {
    const currentTarget = pd(this).currentTarget;
    if (currentTarget == null) {
      return [];
    } else {
      const items = [currentTarget];
      return items;
    }
  },
  stopPropagation() {
    const tmp = pd(this);
    tmp.stopped = true;
    if (typeof tmp.event.stopPropagation === "function") {
      const event = tmp.event;
      event.stopPropagation();
    }
  },
  stopImmediatePropagation() {
    const tmp = pd(this);
    tmp.stopped = true;
    tmp.immediateStopped = true;
    if (typeof tmp.event.stopImmediatePropagation === "function") {
      const event = tmp.event;
      const result = event.stopImmediatePropagation();
    }
  },
  preventDefault() {
    setCancelFlag(pd(this));
  },
  initEvent() {

  }
};
Object.defineProperty(obj4, "type", {
  get: function() {
    return pd(this).event.type;
  },
  set: undefined
});
Object.defineProperty(obj4, "target", {
  get: function() {
    return pd(this).eventTarget;
  },
  set: undefined
});
Object.defineProperty(obj4, "currentTarget", {
  get: function() {
    return pd(this).currentTarget;
  },
  set: undefined
});
Object.defineProperty(obj4, "NONE", { get: () => 0, set: undefined });
Object.defineProperty(obj4, "CAPTURING_PHASE", { get: () => 1, set: undefined });
Object.defineProperty(obj4, "AT_TARGET", { get: () => 2, set: undefined });
Object.defineProperty(obj4, "BUBBLING_PHASE", { get: () => 3, set: undefined });
Object.defineProperty(obj4, "eventPhase", {
  get: function() {
    return pd(this).eventPhase;
  },
  set: undefined
});
Object.defineProperty(obj4, "bubbles", {
  get: function() {
    return Boolean(pd(this).event.bubbles);
  },
  set: undefined
});
Object.defineProperty(obj4, "cancelable", {
  get: function() {
    return Boolean(pd(this).event.cancelable);
  },
  set: undefined
});
Object.defineProperty(obj4, "defaultPrevented", {
  get: function() {
    return pd(this).canceled;
  },
  set: undefined
});
Object.defineProperty(obj4, "composed", {
  get: function() {
    return Boolean(pd(this).event.composed);
  },
  set: undefined
});
Object.defineProperty(obj4, "timeStamp", {
  get: function() {
    return pd(this).timeStamp;
  },
  set: undefined
});
Object.defineProperty(obj4, "srcElement", {
  get: function() {
    return pd(this).eventTarget;
  },
  set: undefined
});
Object.defineProperty(obj4, "cancelBubble", {
  get: function() {
    return pd(this).stopped;
  },
  set: function(arg0) {
    const tmp = arg0;
    if (tmp) {
      const self = this;
      const tmp3 = pd(this);
      tmp3.stopped = true;
      if (typeof tmp3.event.cancelBubble === "boolean") {
        tmp3.event.cancelBubble = true;
      }
    }
  }
});
Object.defineProperty(obj4, "returnValue", {
  get: function() {
    return !pd(this).canceled;
  },
  set: function(arg0) {
    const tmp = arg0;
    if (!tmp) {
      const self = this;
      setCancelFlag(pd(this));
    }
  }
});
Event.prototype = obj4;
const obj5 = { value: Event, configurable: true, writable: true };
Object.defineProperty(Event.prototype, "constructor", obj5);
if (typeof window !== "undefined") {
  const _window = window;
  if (typeof window.Event !== "undefined") {
    let _Object = Object;
    const _window2 = window;
    Object.setPrototypeOf(Event.prototype, window.Event.prototype);
    class Event {
      constructor(eventTarget, event) {
        let num;
        let timeStamp;
        const self = this;
        const obj = { eventTarget, event, eventPhase: 2, currentTarget: eventTarget, canceled: false, stopped: false, immediateStopped: false, passiveListener: null, timeStamp };
        timeStamp = event.timeStamp;
        const set = weakMap.set;
        if (!timeStamp) {
          const _Date = Date;
          timeStamp = Date.now();
        }
        const result = set(self, obj);
        Object.defineProperty(self, "isTrusted", { value: false, enumerable: true });
        const keys = Object.keys(event);
        for (let num = 0; num < keys.length; num = num + 1) {
          let tmp5 = keys[num];
          if (!(tmp5 in self)) {
            let _Object = Object;
            let definePropertyResult1 = Object.defineProperty(self, tmp5, defineRedirectDescriptor(tmp5));
          }
        }
      }
    }
    let result = weakMap1.set(window.Event.prototype, Event);
  }
}
const weakMap2 = new WeakMap();
let c3 = 1;
let c4 = 2;
let c5 = 3;
EventTarget.prototype = {
  addEventListener(arg0, listener, capture) {
    let BooleanResult;
    if (listener != null) {
      let _BooleanResult;
      if (typeof listener !== "function") {
        if (!isObject(listener)) {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("'listener' should be a function or an object.");
          throw typeError;
        }
      }
      const self3 = this;
      const obj = getListeners(this);
      let BooleanResult1 = isObject(capture);
      const _Boolean = Boolean;
      if (BooleanResult1) {
        _BooleanResult = _Boolean(capture.capture);
      } else {
        _BooleanResult = _Boolean(capture);
      }
      const tmp10 = _BooleanResult ? c3 : c4;
      const obj2 = { listener, listenerType: tmp10, passive: BooleanResult, once: BooleanResult1, next: null };
      BooleanResult = BooleanResult1;
      if (BooleanResult) {
        const _Boolean2 = Boolean;
        BooleanResult = Boolean(capture.passive);
      }
      if (BooleanResult1) {
        const _Boolean3 = Boolean;
        BooleanResult1 = Boolean(capture.once);
      }
      const value = obj.get(arg0);
      if (value === undefined) {
        const result = obj.set(arg0, obj2);
      } else {
        let iter = value;
        let tmp13 = null;
        if (value != null) {
          while (true) {
            let tmp14 = iter;
            if (iter.listener === listener) {
              if (iter.listenerType === tmp10) {
                break;
              }
            }
            iter = iter.next;
            tmp13 = tmp14;
          }
        }
        tmp13.next = obj2;
      }
    }
  },
  removeEventListener(arg0, arg1, capture) {
    if (arg1 != null) {
      let _BooleanResult;
      const self = this;
      const obj = getListeners(this);
      const _Boolean = Boolean;
      if (isObject(capture)) {
        _BooleanResult = _Boolean(capture.capture);
      } else {
        _BooleanResult = _Boolean(capture);
      }
      const tmp2 = _BooleanResult ? c3 : c4;
      const value = obj.get(arg0);
      let tmp4 = null;
      let iter = value;
      if (value != null) {
        while (true) {
          let tmp6 = iter;
          if (iter.listener === arg1) {
            if (iter.listenerType === tmp2) {
              break;
            }
          }
          iter = iter.next;
          tmp4 = tmp6;
        }
        if (tmp4 !== null) {
          tmp4.next = iter.next;
        } else if (iter.next !== null) {
          const result = obj.set(arg0, iter.next);
        } else {
          obj.delete(arg0);
        }
      }
    }
  },
  dispatchEvent(type) {
    const self = this;
    if (type != null) {
      if (typeof type.type === "string") {
        const obj = getListeners(self);
        type = type.type;
        const value = obj.get(type);
        let iter = value;
        if (value == null) {
          return true;
        } else {
          const tmp41 = wrapEvent(self, type);
          let tmp30 = null;
          if (iter != null) {
            let tmp3;
            if (iter.once) {
              if (tmp30 !== null) {
                tmp30.next = iter.next;
                tmp3 = tmp30;
              } else if (iter.next !== null) {
                const result = obj.set(type, iter.next);
                tmp3 = tmp30;
              } else {
                obj.delete(type);
                tmp3 = tmp30;
              }
            } else {
              tmp3 = iter;
            }
            let listener1 = null;
            const tmp9 = setPassiveListener;
            if (iter.passive) {
              listener1 = iter.listener;
            }
            tmp9(tmp41, listener1);
            if (typeof iter.listener === "function") {
              try {
                const listener2 = iter.listener;
                listener2.call(self, tmp41);
              } catch (tmp24) {
                const _console = console;
                if (typeof console !== "undefined") {
                  const _console2 = console;
                  if (typeof console.error === "function") {
                    const _console3 = console;
                    console.error(tmp24);
                  }
                }
              }
            } else if (iter.listenerType !== c5) {
              if (typeof iter.listener.handleEvent === "function") {
                const listener = iter.listener;
                listener.handleEvent(tmp41);
              }
            }
            if (!isStopped(tmp41)) {
              const next = iter.next;
              iter = next;
              tmp30 = tmp3;
            }
          }
          setPassiveListener(tmp41, null);
          setEventPhase(tmp41, 0);
          setCurrentTarget(tmp41, null);
          return !tmp41.defaultPrevented;
        }
      }
    }
    const typeError = new TypeError("\"event.type\" should be a string.");
    throw typeError;
  }
};
const obj6 = { value: EventTarget, configurable: true, writable: true };
Object.defineProperty(EventTarget.prototype, "constructor", obj6);
if (typeof window !== "undefined") {
  const _window3 = window;
  if (typeof window.EventTarget !== "undefined") {
    let _Object2 = Object;
    const _window4 = window;
    Object.setPrototypeOf(EventTarget.prototype, window.EventTarget.prototype);
  }
}

export { defineEventAttribute };
export { EventTarget };
