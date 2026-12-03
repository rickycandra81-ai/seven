// Module ID: 355
// Function ID: 5164
// Dependencies: [38, 322, 339, 344, 81, 83, 130, 114]
// Exports: createAnimatedPropsMemoHook

// Module 355
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod81 from "module_81" /* 81 */;
import _mod83 from "module_83" /* 83 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod339 from "module_339" /* 339 */;
import attachNativeEventImpl from "attachNativeEventImpl" /* 322 */;
import module_344 from "module_344" /* 344 */;
import react from "react" /* 114 */;

function createCompositeKeyForProps(arr, style) {
  let tmp2;
  let tmp3;
  const keys = Object.keys(arr);
  let num = 0;
  let tmp = null;
  let tmp4 = null;
  if (0 < keys.length) {
    do {
      let tmp12;
      let tmp13;
      let tmp5 = keys[num];
      let tmp6 = arr[tmp5];
      let tmp9 = tmp2;
      if (style == null) {
        let tmp16;
        let tmp24Result;
        if (tmp5 === "style") {
          let defaultResult = module_81.default(tmp6);
          tmp16 = defaultResult;
          if (defaultResult != null) {
            style = undefined;
            let tmp24 = createCompositeKeyForObject;
            if (style != null) {
              style = style.style;
            }
            tmp24Result = tmp24(defaultResult, style);
            tmp16 = defaultResult;
          }
        } else {
          tmp24Result = tmp6;
          tmp16 = tmp3;
          if (!(tmp6 instanceof module_339.default)) {
            tmp24Result = tmp6;
            tmp16 = tmp3;
            if (!(tmp6 instanceof attachNativeEventImpl.AnimatedEvent)) {
              let _Array = Array;
              if (Array.isArray(tmp6)) {
                let tmp20 = tmp6;
                if (style != null) {
                  tmp20 = createCompositeKeyForArray(tmp6);
                }
                tmp24Result = tmp20;
                tmp16 = tmp3;
              } else {
                tmp16 = tmp3;
                if (module_344.isPlainObject(tmp6)) {
                  let tmp18 = tmp6;
                  if (style != null) {
                    tmp18 = createCompositeKeyForObject(tmp6);
                  }
                  tmp24Result = tmp18;
                  tmp16 = tmp3;
                }
              }
            }
          }
        }
        tmp12 = tmp;
        tmp9 = tmp24Result;
        tmp13 = tmp16;
        if (tmp24Result != null) {
          let obj = tmp;
          if (tmp == null) {
            obj = {};
          }
          obj[tmp5] = tmp24Result;
          tmp12 = obj;
          tmp9 = tmp24Result;
          tmp13 = tmp16;
        }
      } else {
        tmp12 = tmp;
        tmp13 = tmp3;
      }
      num = num + 1;
      tmp = tmp12;
      tmp2 = tmp9;
      tmp3 = tmp13;
      tmp4 = tmp12;
    } while (num < keys.length);
  }
  return tmp4;
}
function createCompositeKeyForArray(arr) {
  let num = 0;
  let tmp = null;
  let tmp2 = null;
  if (0 < arr.length) {
    do {
      let tmp3 = arr[num];
      let tmp7 = tmp3;
      if (!(tmp3 instanceof module_339.default)) {
        let _Array = Array;
        if (Array.isArray(tmp3)) {
          tmp7 = createCompositeKeyForArray(tmp3);
        } else if (module_344.isPlainObject(tmp3)) {
          tmp7 = createCompositeKeyForObject(tmp3);
        }
      }
      let tmp11 = tmp;
      if (tmp7 != null) {
        let fillResult = tmp;
        if (tmp == null) {
          let _Array2 = Array;
          let self = this;
          let self2 = this;
          let array = new Array(arr.length);
          fillResult = array.fill(null);
        }
        fillResult[num] = tmp7;
        tmp11 = fillResult;
      }
      num = num + 1;
      tmp = tmp11;
      tmp2 = tmp11;
    } while (num < arr.length);
  }
  return tmp2;
}
function createCompositeKeyForObject(arr, nullthrows) {
  let tmp2;
  let tmp3;
  const keys = Object.keys(arr);
  let num = 0;
  let tmp = null;
  let tmp4 = null;
  if (0 < keys.length) {
    do {
      let tmp11;
      let tmp5 = keys[num];
      let tmp8 = tmp2;
      let tmp9 = tmp3;
      if (nullthrows == null) {
        let tmp12 = arr[tmp5];
        let tmp14 = tmp12;
        if (!(tmp12 instanceof module_339.default)) {
          let _Array = Array;
          if (Array.isArray(tmp12)) {
            tmp14 = createCompositeKeyForArray(tmp12);
          } else if (module_344.isPlainObject(tmp12)) {
            tmp14 = createCompositeKeyForObject(tmp12);
          }
        }
        tmp11 = tmp;
        tmp8 = tmp12;
        tmp9 = tmp14;
        if (tmp14 != null) {
          let obj = tmp;
          if (tmp == null) {
            obj = {};
          }
          obj[tmp5] = tmp14;
          tmp11 = obj;
          tmp8 = tmp12;
          tmp9 = tmp14;
        }
      } else {
        tmp11 = tmp;
      }
      num = num + 1;
      tmp = tmp11;
      tmp2 = tmp8;
      tmp3 = tmp9;
      tmp4 = tmp11;
    } while (num < keys.length);
  }
  return tmp4;
}
function areCompositeKeysEqual(arr, nullthrows, arg2) {
  if (arr === nullthrows) {
    return true;
  } else {
    if (arr !== null) {
      if (nullthrows !== null) {
        const _Object = Object;
        const keys = Object.keys(arr);
        const _Object2 = Object;
        if (keys.length !== Object.keys(nullthrows).length) {
          return false;
        } else {
          let num = 0;
          if (0 < keys.length) {
            while (fn(nullthrows, keys[num])) {
              let tmp4 = arr[tmp];
              let tmp5 = nullthrows[tmp];
              if (tmp === "style") {
                if (!areCompositeKeyComponentsEqual(tmp4, tmp5)) {
                  let flag5 = false;
                  return false;
                }
              } else {
                if (!(tmp4 instanceof module_339.default)) {
                  if (!(tmp4 instanceof attachNativeEventImpl.AnimatedEvent)) {
                    if (arg2 == null) {
                      if (tmp4 !== tmp5) {
                        let flag3 = false;
                        return false;
                      }
                    } else if (!areCompositeKeyComponentsEqual(tmp4, tmp5)) {
                      let flag2 = false;
                      return false;
                    }
                  }
                }
                if (tmp4 !== tmp5) {
                  let flag4 = false;
                  return false;
                }
              }
              num = num + 1;
            }
            return false;
          }
          return true;
        }
      }
    }
    return false;
  }
}
function areCompositeKeyComponentsEqual(arr, arr2) {
  if (arr === arr) {
    return true;
  } else if (arr instanceof module_339.default) {
    return arr === arr;
  } else {
    const _Array = Array;
    if (Array.isArray(arr)) {
      const _Array2 = Array;
      if (Array.isArray(arr)) {
        if (arr.length !== arr.length) {
          return false;
        } else {
          let num2 = 0;
          if (0 < arr.length) {
            while (areCompositeKeyComponentsEqual(arr[num2], arr[num2])) {
              num2 = num2 + 1;
            }
            return false;
          }
          return true;
        }
      } else {
        return false;
      }
    } else if (module_344.isPlainObject(arr)) {
      if (module_344.isPlainObject(arr)) {
        const _Object = Object;
        const keys = Object.keys(arr);
        const _Object2 = Object;
        if (keys.length !== Object.keys(arr).length) {
          return false;
        } else {
          let num = 0;
          if (0 < keys.length) {
            while (fn(nullthrows.default(arr), keys[num])) {
              if (!areCompositeKeyComponentsEqual(arr[tmp6], arr[tmp6])) {
                break;
              } else {
                num = num + 1;
              }
            }
            return false;
          }
          return true;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  }
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const module_339 = _interopDefault(_mod339);
const module_81 = _interopDefault(_mod81);
const module_83 = _interopNamespace(_mod83);
const nullthrows = _interopDefault(nullthrows2);
let fn = Object.hasOwn;
if (fn == null) {
  fn = (arr, baseState) => hasOwnProperty.call(arr, baseState);
}

export function createAnimatedPropsMemoHook(allowlist) {
  function useAnimatedPropsMemo_ref(fn, arg1) {
    let closure_0 = arg1;
    const items = [arg1];
    const memo = React.useMemo(() => createCompositeKeyForProps(closure_0, closure_0), items);
    const ref = React.useRef();
    let current = ref.current;
    if (current == null) {
      current = { compositeKey: memo, node: fn() };
      const obj = { compositeKey: memo, node: fn() };
    }
    const items1 = [current];
    const insertionEffect = React.useInsertionEffect(() => {
      ref.current = current;
    }, items1);
    return current.node;
  }
  function useAnimatedPropsMemo_state(fn, arg1) {
    allowlist = fn;
    let closure_1 = arg1;
    const items = [arg1];
    const memo = React.useMemo(() => createCompositeKeyForProps(closure_1, allowlist), items);
    const iter = allowlist.default(React.useState(() => {
      const obj = { allowlist, compositeKey: memo, value: allowlist() };
      return obj;
    }), 2)[0];
    if (iter.allowlist !== allowlist) {
      let obj = { allowlist, compositeKey: memo, value: fn() };
      tmp3(obj);
    }
    return iter.value;
  }
  return function useAnimatedPropsMemo(arg0, arg1) {
    return module_83.avoidStateUpdateInAnimatedPropsMemo() ? useAnimatedPropsMemo_ref : useAnimatedPropsMemo_state(arg0, arg1);
  };
}
export { createCompositeKeyForProps };
export { areCompositeKeysEqual };
