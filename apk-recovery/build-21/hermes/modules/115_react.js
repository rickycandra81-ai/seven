// Module ID: 115
// Function ID: 1621
// Name: react
// Dependencies: []
// Exports: cache, cloneElement, createContext, createElement, createRef, forwardRef, lazy, memo, startTransition, unstable_useCacheRefresh, use, useActionState, useCallback, useContext, useDebugValue, useDeferredValue, useEffect, useId, useImperativeHandle, useInsertionEffect, useLayoutEffect, useMemo, useOptimistic, useReducer, useRef, useState, useSyncExternalStore, useTransition

// Module 115 (react)
const require = globalThis.__r;

function getIteratorFn(iterable) {
  if (null !== iterable) {
    if ("object" === typeof iterable) {
      const prop = iterator && iterable[iterator] || iterable[Symbol.iterator];
      let tmp3 = null;
      if ("function" === typeof prop) {
        tmp3 = prop;
      }
      return tmp3;
    }
  }
  return null;
}
class Component {
  constructor(props, context, arg2) {
    let tmp = arg2;
    this.props = props;
    this.context = context;
    this.refs = refs;
    if (!arg2) {
      tmp = closure_8;
    }
    this.updater = tmp;
  }
  setState(arg0, arg1) {
    const self = this;
    if ("object" !== typeof arg0) {
      if ("function" !== typeof arg0) {
        if (null != arg0) {
          const _Error = Error;
          throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        }
      }
    }
    const updater = self.updater;
    updater.enqueueSetState(self, arg0, arg1, "setState");
  }
  forceUpdate(arg0) {
    const updater = this.updater;
    updater.enqueueForceUpdate(this, arg0, "forceUpdate");
  }
}
class ComponentDummy {
  constructor() {

  }
}
class PureComponent {
  constructor(props, context, arg2) {
    let tmp = arg2;
    this.props = props;
    this.context = context;
    this.refs = refs;
    if (!arg2) {
      tmp = closure_8;
    }
    this.updater = tmp;
  }
}
function ReactElement(type, key, arg2, arg3, arg4, props) {
  let tmp;
  obj = { $$typeof: _typeof, type, key, ref: tmp, props };
  tmp = null;
  if (undefined !== props.ref) {
    tmp = ref;
  }
  return obj;
}
function cloneAndReplaceKey(type, key) {
  return ReactElement(type.type, key, undefined, undefined, undefined, type.props);
}
function isValidElement(ItemSeparatorComponent) {
  return "object" === typeof ItemSeparatorComponent && null !== ItemSeparatorComponent && ItemSeparatorComponent.$$typeof === closure_0;
}
function escape(str) {
  let closure_0 = { "=": "=0", ":": "=2" };
  return "$" + str.replace(/[=:]/g, (arg0) => closure_0[arg0]);
}
function getElementKey(value, arg1) {
  if ("object" === typeof value) {
    if (null !== value) {
      let str;
      if (null != value.key) {
        str = escape("" + value.key);
      }
      return str;
    }
  }
  str = require("module_36");
}
function noop$1() {

}
function resolveThenable(status) {
  status = status.status;
  if ("fulfilled" === status) {
    return status.value;
  } else if ("rejected" === status) {
    throw status.reason;
  } else {
    if ("string" === typeof status.status) {
      status.then(noop$1, noop$1);
    } else {
      status.status = "pending";
      status.then((value) => {
        if ("pending" === status.status) {
          status.status = "fulfilled";
          status.value = value;
        }
      }, (reason) => {
        if ("pending" === status.status) {
          status.status = "rejected";
          status.reason = reason;
        }
      });
    }
    const status2 = status.status;
    if ("fulfilled" === status2) {
      return status.value;
    } else if ("rejected" === status2) {
      throw status.reason;
    } else {
      throw status;
    }
  }
}
function mapIntoArray(value, items, arg2, arg3, fn) {
  let length;
  let tmp = value;
  if ("undefined" === typeof value) {
    tmp = null;
  }
  let flag = true;
  if (null !== tmp) {
    if ("bigint" !== typeof value) {
      if ("string" !== typeof value) {
        if ("number" !== typeof value) {
          flag = false;
          if ("object" === typeof value) {
            const $$typeof = tmp.$$typeof;
            flag = true;
            if (closure_0 !== $$typeof) {
              flag = true;
              if (closure_1 !== $$typeof) {
                flag = false;
                if (closure_6 === $$typeof) {
                  return mapIntoArray(tmp._init(tmp._payload), items, arg2, arg3, fn);
                }
              }
            }
          }
        }
      }
    }
    flag = true;
  }
  if (flag) {
    const tmp35 = fn(tmp);
    let str15 = arg3;
    if ("" === arg3) {
      str15 = `.${getElementKey(tmp, 0)}`;
    }
    if (isArray(tmp35)) {
      let str20 = "";
      if (null != str15) {
        str20 = `${str15.replace(closure_14, "$&/")}/`;
      }
      mapIntoArray(tmp35, items, str20, "", (arg0) => arg0);
    } else if (null != tmp35) {
      let tmp38Result = tmp35;
      if (isValidElement(tmp35)) {
        let str17 = "";
        const tmp38 = cloneAndReplaceKey;
        if (null != tmp35.key) {
          if (!tmp) {
            const text = `${tmp35.key}`;
            str17 = `${`${tmp35.key}`.replace(closure_14, "$&/")}/`;
          } else {
            str17 = "";
          }
        }
        tmp38Result = tmp38(tmp35, arg2 + str17 + str15);
      }
      items.push(tmp38Result);
    }
    return 1;
  } else {
    let num3;
    let str6 = ".";
    if ("" !== arg3) {
      str6 = `${arg3}:`;
    }
    if (isArray(tmp)) {
      let num5 = 0;
      let num6 = 0;
      num3 = 0;
      if (0 < tmp.length) {
        do {
          let tmp28 = tmp[num6];
          num5 = num5 + mapIntoArray(tmp28, items, arg2, str6 + getElementKey(tmp28, num6), fn);
          num6 = num6 + 1;
          num3 = num5;
          length = tmp.length;
        } while (num6 < length);
      }
    } else {
      obj = getIteratorFn(tmp);
      if ("function" === typeof obj) {
        const iter = obj.call(tmp);
        const iter2 = iter.next();
        let num = 0;
        let iter3 = iter2;
        num3 = 0;
        if (!iter2.done) {
          value = iter3.value;
          num = num + mapIntoArray(value, items, arg2, str6 + getElementKey(value, tmp22), fn);
          iter3 = iter.next();
          num3 = num;
          const iter4 = iter.next();
        }
      } else {
        num3 = 0;
        if ("object" === typeof value) {
          if ("function" === typeof tmp.then) {
            return mapIntoArray(resolveThenable(tmp), items, arg2, arg3, fn);
          } else {
            const _String = String;
            let StringResult = String(tmp);
            const _Error = Error;
            if ("[object Object]" === StringResult) {
              const _Object = Object;
              const keys = Object.keys(tmp);
              StringResult = `${"object with keys {" + obj2.join(", ")}}`;
            }
            throw _Error("Objects are not valid as a React child (found: " + StringResult + "). If you meant to render a collection of children, use an array instead.");
          }
        }
      }
    }
    return num3;
  }
}
function mapChildren(children, arg1, arg2) {
  let closure_0 = arg1;
  closure_1 = arg2;
  if (null == children) {
    return children;
  } else {
    const items = [];
    let c2 = 0;
    const tmp = mapIntoArray;
    mapIntoArray(children, items, "", "", (baseState) => {
      let closure_2 = tmp + 1;
      return closure_0.call(closure_1, baseState, +closure_2);
    });
    return items;
  }
}
function lazyInitializer(_status) {
  if (-1 === _status._status) {
    const _resultResult = _status._result();
    _resultResult.then((_result) => {
      if (0 === _status._status) {
        _status._status = 1;
        _status._result = _result;
      }
    }, (_result) => {
      if (0 === _status._status) {
        _status._status = 2;
        _status._result = _result;
      }
    });
    if (-1 === _status._status) {
      _status._status = 0;
      _status._result = _resultResult;
    }
  }
  if (1 === _status._status) {
    return _status._result.default;
  } else {
    throw _status._result;
  }
}
function noop() {

}
const _typeof = Symbol.for("react.transitional.element");
let closure_1 = Symbol.for("react.portal");
const forResult = Symbol.for("react.fragment");
const forResult1 = Symbol.for("react.strict_mode");
const forResult2 = Symbol.for("react.profiler");
const _typeof2 = Symbol.for("react.consumer");
const _typeof3 = Symbol.for("react.context");
const _typeof4 = Symbol.for("react.forward_ref");
const forResult3 = Symbol.for("react.suspense");
const _typeof5 = Symbol.for("react.memo");
const _typeof6 = Symbol.for("react.lazy");
let closure_8 = {
  isMounted() {
    return false;
  },
  enqueueForceUpdate() {

  },
  enqueueReplaceState() {

  },
  enqueueSetState() {

  }
};
const refs = {};
Component.prototype.isReactComponent = {};
ComponentDummy.prototype = Component.prototype;
const componentDummy = new ComponentDummy();
PureComponent.prototype = componentDummy;
componentDummy.constructor = PureComponent;
assign(componentDummy, Component.prototype);
componentDummy.isPureReactComponent = true;
let obj = { H: null, A: null, T: null, S: null, V: null };
const re14 = /\/+/g;
let closure_15 = "function" === typeof reportError ? reportError : (function(message) {
  if ("object" === typeof window) {
    const _window = window;
    if ("function" === typeof window.ErrorEvent) {
      const _window2 = window;
      obj = { bubbles: true, cancelable: true };
      if ("object" === typeof message) {
        if (null !== message) {
          let StringResult;
          if ("string" === typeof message.message) {
            const _String2 = String;
            StringResult = String(message.message);
          }
          obj.message = StringResult;
          obj.error = message;
          const prototype = ErrorEvent.prototype;
          const self = this;
          const self2 = this;
          const errorEvent = new ErrorEvent("error", obj);
          const _window3 = window;
        }
      }
      const _String = String;
      StringResult = String(message);
    }
    const _console = console;
    console.error(message);
  }
  if ("object" === typeof process) {
    const _process = process;
    if ("function" === typeof process.emit) {
      const _process2 = process;
      process.emit("uncaughtException", message);
    }
  }
});
const obj4 = Object.create(null);
obj4.c = function c(arg0) {
  const H = obj.H;
  return H.useMemoCache(arg0);
};

export const Children = {
  map: mapChildren,
  forEach(children, arg1, arg2) {
    let closure_0 = arg1;
    mapChildren(children, function() {
      closure_0(...arguments);
    }, arg2);
  },
  count(children) {
    let c0 = 0;
    mapChildren(children, () => {
      closure_0 = closure_0 + 1;
    });
    return c0;
  },
  toArray(children) {
    const tmp = mapChildren(children, (arg0) => arg0) || [];
    return tmp;
  },
  only(children) {
    if (isValidElement(children)) {
      return children;
    } else {
      const _Error = Error;
      throw Error("React.Children.only expected to receive a single React element child.");
    }
  }
};
export { Component };
export const Fragment = forResult;
export const Profiler = forResult2;
export { PureComponent };
export const StrictMode = forResult1;
export const Suspense = forResult3;
export const __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = obj;
export const __COMPILER_RUNTIME = obj4;
export const cache = (arg0) => {
  let closure_0 = arg0;
  return function() {
    return closure_0(...arguments);
  };
};
export const cloneElement = function(props, ref, children) {
  if (null !== props) {
    if (undefined !== props) {
      const tmp16 = assign({}, props.props);
      let key = props.key;
      let tmp3 = key;
      if (null != ref) {
        if (undefined !== ref.key) {
          key = `${ref.key}`;
        }
        tmp3 = key;
        const keys = Object.keys();
        if (keys !== undefined) {
          tmp3 = key;
          while (keys[tmp] !== undefined) {
            let tmp6 = !hasOwnProperty.call(ref, tmp5) || "key" === tmp5 || "__self" === tmp5 || "__source" === tmp5;
            if (!tmp6) {
              let tmp7 = "ref" === tmp5 && undefined === ref.ref;
              tmp6 = tmp7;
            }
            if (tmp6) {
              continue;
            } else {
              tmp16[tmp5] = ref[tmp5];
              continue;
            }
            continue;
          }
        }
      }
      const diff = arguments.length - 2;
      if (1 === diff) {
        tmp16.children = children;
      } else if (1 < diff) {
        const _Array = Array;
        const ArrayResult = Array(diff);
        let num3 = 0;
        if (0 < diff) {
          do {
            ArrayResult[num3] = arguments[num3 + 2];
            num3 = num3 + 1;
          } while (num3 < diff);
        }
        tmp16.children = ArrayResult;
      }
      return ReactElement(props.type, tmp3, undefined, undefined, undefined, tmp16);
    }
  }
  throw Error("The argument must be a React element, but you passed " + props + ".");
};
export const createContext = (_currentValue) => {
  let _context;
  _context = { $$typeof: _typeof3, _currentValue, _currentValue2: _currentValue, _threadCount: 0, Provider: _context, Consumer: obj2 };
  return _context;
};
export const createElement = function(defaultProps, key, children) {
  obj = {};
  let tmp2 = null;
  if (null != key) {
    let text = null;
    if (undefined !== key.key) {
      text = `${key.key}`;
    }
    tmp2 = text;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp2 = text;
      while (keys[tmp] !== undefined) {
        let tmp7 = hasOwnProperty.call(key, tmp6) && "key" !== tmp6 && "__self" !== tmp6 && "__source" !== tmp6;
        if (!tmp7) {
          continue;
        } else {
          obj[tmp6] = key[tmp6];
          continue;
        }
        continue;
      }
    }
  }
  const diff = arguments.length - 2;
  if (1 === diff) {
    obj.children = children;
  } else if (1 < diff) {
    const _Array = Array;
    const ArrayResult = Array(diff);
    let num = 0;
    if (0 < diff) {
      do {
        ArrayResult[num] = arguments[num + 2];
        num = num + 1;
      } while (num < diff);
    }
    obj.children = ArrayResult;
  }
  if (defaultProps) {
    if (defaultProps.defaultProps) {
      defaultProps = defaultProps.defaultProps;
      const keys1 = Object.keys();
      if (keys1 !== undefined) {
        while (keys1[2] !== undefined) {
          if (undefined !== obj[tmp14]) {
            continue;
          } else {
            obj[tmp14] = defaultProps[tmp14];
            continue;
          }
          continue;
        }
      }
    }
  }
  return ReactElement(defaultProps, tmp2, undefined, undefined, undefined, obj);
};
export const createRef = () => ({ current: null });
export const forwardRef = (render) => ({ $$typeof: _typeof4, render });
export { isValidElement };
export const lazy = (_result) => ({ $$typeof: _typeof6, _payload: obj2, _init: lazyInitializer });
export const memo = (type, arg1) => {
  let tmp;
  obj = { $$typeof: _typeof5, type, compare: tmp };
  tmp = null;
  if (undefined !== arg1) {
    tmp = arg1;
  }
  return obj;
};
export const startTransition = (fn) => {
  let T;
  T = T.T;
  T = { T };
  try {
    const promise = fn();
    const S = T.S;
    if (null !== S) {
      tmp3(tmp, promise);
    }
    let tmp11 = "object" === typeof promise;
    if (tmp11) {
      tmp11 = null !== promise;
    }
    const tmp13 = tmp11 && "function" === typeof promise.then;
    if (tmp13) {
      promise.then(noop, closure_15);
    }
    T.T = T;
  } catch (tmp21) {
    T.T = T;
    throw tmp21;
  }
};
export const unstable_useCacheRefresh = () => {
  const H = obj.H;
  return H.useCacheRefresh();
};
export const use = (arg0) => {
  const H = obj.H;
  return H.use(arg0);
};
export const useActionState = (arg0, arg1, arg2) => {
  const H = obj.H;
  return H.useActionState(arg0, arg1, arg2);
};
export const useCallback = (arg0, arg1) => {
  const H = obj.H;
  return H.useCallback(arg0, arg1);
};
export const useContext = (arg0) => {
  const H = obj.H;
  return H.useContext(arg0);
};
export const useDebugValue = () => {

};
export const useDeferredValue = (arg0, arg1) => {
  const H = obj.H;
  return H.useDeferredValue(arg0, arg1);
};
export const useEffect = (arg0, arg1, arg2) => {
  const H = obj.H;
  if ("function" === typeof arg2) {
    const _Error = Error;
    throw Error("useEffect CRUD overload is not enabled in this build of React.");
  } else {
    return H.useEffect(arg0, arg1);
  }
};
export const useId = () => {
  const H = obj.H;
  return H.useId();
};
export const useImperativeHandle = (arg0, arg1, arg2) => {
  const H = obj.H;
  return H.useImperativeHandle(arg0, arg1, arg2);
};
export const useInsertionEffect = (arg0, arg1) => {
  const H = obj.H;
  return H.useInsertionEffect(arg0, arg1);
};
export const useLayoutEffect = (arg0, arg1) => {
  const H = obj.H;
  return H.useLayoutEffect(arg0, arg1);
};
export const useMemo = (arg0, arg1) => {
  const H = obj.H;
  return H.useMemo(arg0, arg1);
};
export const useOptimistic = (arg0, arg1) => {
  const H = obj.H;
  return H.useOptimistic(arg0, arg1);
};
export const useReducer = (arg0, arg1, arg2) => {
  const H = obj.H;
  return H.useReducer(arg0, arg1, arg2);
};
export const useRef = (arg0) => {
  const H = obj.H;
  return H.useRef(arg0);
};
export const useState = (arg0) => {
  const H = obj.H;
  return H.useState(arg0);
};
export const useSyncExternalStore = (arg0, arg1, arg2) => {
  const H = obj.H;
  return H.useSyncExternalStore(arg0, arg1, arg2);
};
export const useTransition = () => {
  const H = obj.H;
  return H.useTransition();
};
export const version = "19.1.0";
