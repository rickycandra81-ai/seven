// Module ID: 352
// Function ID: 5124
// Dependencies: [38, 339, 343, 329, 353, 354, 83, 355, 323, 114]

// Module 352
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod83 from "module_83" /* 83 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import flushValue2 from "flushValue" /* 329 */;
import _mod343 from "module_343" /* 343 */;
import react2 from "react" /* 354 */;
import module_339 from "module_339" /* 339 */;
import module_353 from "module_353" /* 353 */;
import module_355 from "module_355" /* 355 */;
import react from "react" /* 114 */;

function createAnimatedPropsHook(arg0) {
  let closure_0 = arg0;
  let closure_1 = module_355.createAnimatedPropsMemoHook(arg0);
  let closure_2 = module_83.shouldUseSetNativePropsInFabric();
  return function useAnimatedProps(arg0) {
    closure_0 = arg0;
    closure_1 = closure_0.default(React.useReducer((arg0) => arg0 + 1, 0), 2)[1];
    closure_2 = React.useRef(null);
    let closure_3 = React.useRef(null);
    let tmp = closure_1(() => {
      let ref;
      const _default = new closure_1.default(closure_0, () => {
        const current = ref.current;
        let currentResult;
        if (current != null) {
          currentResult = current();
        }
        return currentResult;
      }, closure_0);
      return _default;
    }, arg0);
    let closure_4 = tmp;
    const effect = React.useEffect(() => {
      if (!closure_2_7.default.shouldSignalBatch) {
        const API = closure_2_7.default.API;
        API.flushQueue();
      }
      closure_0 = null;
      if (closure_4.__isNative) {
        const nativeEventEmitter = closure_2_7.default.nativeEventEmitter;
        closure_0 = nativeEventEmitter.addListener("onUserDrivenAnimationEnded", (arg0) => {
          closure_1_4.update();
        });
      }
      return () => {
        const obj = closure_0;
        if (closure_0 != null) {
          obj.remove();
        }
      };
    });
    let tmp3 = module_83.scheduleAnimatedCleanupInMicrotask() ? useAnimatedPropsLifecycleWithCleanupInMicrotask : useAnimatedPropsLifecycleWithPrevNodeRef(tmp);
    let items = [tmp];
    let defaultResult = react.default(React.useCallback((instance) => {
      let items;
      let tmp5;
      closure_4.setNativeView(instance);
      items.current = () => {
        const tmp = isFabricInstance(instance);
        if (closure_1_4.__isNative) {
          if (tmp) {
            if (!module_83.cxxNativeAnimatedEnabled()) {
              closure_1();
            }
          }
        } else {
          if (typeof instance === "object") {
            let setNativeProps;
            if (instance != null) {
              setNativeProps = instance.setNativeProps;
            }
            if (typeof setNativeProps === "function") {
              if (tmp) {
                const tmp6 = closure_2;
                if (tmp6) {
                  instance.setNativeProps(closure_1_4.__getAnimatedValue());
                  if (ref.current != null) {
                    const _clearTimeout = clearTimeout;
                    clearTimeout(ref.current);
                  }
                  const _setTimeout = setTimeout;
                  ref.current = setTimeout(() => {
                    closure_3.current = null;
                    closure_1();
                  }, 48);
                } else {
                  return closure_1();
                }
              } else {
                return instance.setNativeProps(closure_1_4.__getAnimatedValue());
              }
            }
          }
          return closure_1();
        }
      };
      const tmp2 = getEventTarget(instance);
      closure_1 = tmp2;
      items = [];
      const result = closure_4.__getNativeAnimatedEventTuples();
      const ref = result;
      const tmp4 = result[Symbol.iterator]();
      while (tmp4 !== undefined) {
        let tmp6 = instance;
        let defaultResult = instance.default(tmp5, 2);
        let obj = defaultResult[1];
        let __attachResult = obj.__attach(tmp2, defaultResult[0]);
        let tmp12 = addListenersToPropsValue(obj, items);
        continue;
      }
      return () => {
        items.current = null;
        const tmp = ref[Symbol.iterator]();
        while (tmp !== undefined) {
          let defaultResult = instance.default(tmp2, 2);
          let obj = defaultResult[1];
          let __detachResult = obj.__detach(closure_1, defaultResult[0]);
          continue;
        }
        for (const item10023 of items) {
          let propValue = item10023.propValue;
          let removeListenerResult = propValue.removeListener(item10023.listenerId);
          continue;
        }
      };
    }, items));
    const items1 = [reduceAnimatedProps(tmp, arg0), defaultResult];
    return items1;
  };
}
function reduceAnimatedProps(__getValueWithStaticProps, style) {
  const obj = {};
  const merged = Object.assign(__getValueWithStaticProps.__getValueWithStaticProps(style));
  obj["collapsable"] = false;
  return obj;
}
function addListenersToPropsValue(item10018, arr) {
  if (item10018 instanceof flushValue.default) {
    const obj = {
      propValue: item10018,
      listenerId: item10018.addListener(() => {

        })
    };
    arr.push(obj);
  } else {
    const _Array = Array;
    if (Array.isArray(item10018)) {
      for (const item10018 of item10018) {
        let tmp8 = addListenersToPropsValue(item10018, arr);
        continue;
      }
    } else {
      const _Object = Object;
      if (item10018 instanceof Object) {
        addAnimatedValuesListenersToProps(item10018, arr);
      }
    }
  }
}
function addAnimatedValuesListenersToProps(item10018, arr) {
  for (const key10005 in item10018) {
    let tmp3 = addListenersToPropsValue(item10018[key10005], arr);
    continue;
  }
}
function useAnimatedPropsLifecycleWithPrevNodeRef(arg0) {
  let closure_0 = arg0;
  const ref = react.useRef(null);
  let closure_2 = react.useRef(false);
  const insertionEffect = react.useInsertionEffect(() => {
    closure_2.current = false;
    return () => {
      closure_1_2.current = true;
    };
  }, []);
  const items = [arg0];
  const insertionEffect1 = react.useInsertionEffect(() => {
    let current;
    current.__attach();
    if (ref.current != null) {
      current = ref.current;
      const result = current.__restoreDefaultValues();
      current.__detach();
      ref.current = null;
    }
    return () => {
      if (ref.current) {
        current.__detach();
      } else {
        closure_1_1.current = current;
      }
    };
  }, items);
}
function useAnimatedPropsLifecycleWithCleanupInMicrotask(arg0) {
  let closure_0 = arg0;
  let closure_1 = react.useRef(false);
  const items = [arg0];
  const insertionEffect = react.useInsertionEffect(() => {
    ref.current = true;
    closure_0.__attach();
    return () => {
      ref.current = false;
      queueMicrotask(() => {
        if (ref.current) {
          const result = closure_2_0.__restoreDefaultValues();
        }
        closure_2_0.__detach();
      });
    };
  }, items);
}
function getEventTarget(getScrollableNode) {
  let scrollableNode = getScrollableNode;
  if (typeof getScrollableNode === "object") {
    getScrollableNode = undefined;
    if (getScrollableNode != null) {
      getScrollableNode = getScrollableNode.getScrollableNode;
    }
    scrollableNode = getScrollableNode;
    if (typeof getScrollableNode === "function") {
      scrollableNode = getScrollableNode.getScrollableNode();
    }
  }
  return scrollableNode;
}
function isFabricInstance(getNativeScrollRef) {
  let isPublicInstanceResult = module_353.isPublicInstance(getNativeScrollRef);
  if (!isPublicInstanceResult) {
    let nativeScrollRef;
    const isPublicInstance = module_353.isPublicInstance;
    if (getNativeScrollRef != null) {
      getNativeScrollRef = getNativeScrollRef.getNativeScrollRef;
      if (getNativeScrollRef != null) {
        nativeScrollRef = getNativeScrollRef();
      }
    }
    isPublicInstanceResult = isPublicInstance(nativeScrollRef);
  }
  if (!isPublicInstanceResult) {
    let nativeScrollRef2;
    const isPublicInstance2 = module_353.isPublicInstance;
    if (getNativeScrollRef != null) {
      const getScrollResponder = getNativeScrollRef.getScrollResponder;
      if (getScrollResponder != null) {
        const scrollResponder = getScrollResponder();
        if (scrollResponder != null) {
          const getNativeScrollRef2 = scrollResponder.getNativeScrollRef;
          if (getNativeScrollRef2 != null) {
            nativeScrollRef2 = getNativeScrollRef2();
          }
        }
      }
    }
    isPublicInstanceResult = isPublicInstance2(nativeScrollRef2);
  }
  return isPublicInstanceResult;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const module_343 = _interopDefault(_mod343);
const flushValue = _interopDefault(flushValue2);
_interopDefault(react2);
const module_83 = _interopNamespace(_mod83);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);

export default createAnimatedPropsHook;
