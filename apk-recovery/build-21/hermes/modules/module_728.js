// Module ID: 728
// Function ID: 8341
// Dependencies: [729, 732, 663]

// Module 728
import _mod663 from "module_663" /* 663 */;
import _mod729 from "module_729" /* 729 */;
import _mod732 from "module_732" /* 732 */;

let is;

let closure_10;
let closure_11;
let closure_12;
let closure_13;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_23;
let closure_9;
function _slicedToArray(arg0, arg1) {
  const tmp = _arrayWithHoles(arg0) || _iterableToArrayLimit(arg0, 2) || _unsupportedIterableToArray(arg0, 2);
  if (!tmp) {
    _nonIterableRest();
  }
  return tmp;
}
function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
}
function _unsupportedIterableToArray(arr, arg1) {
  if (arr) {
    if (typeof arr === "string") {
      return _arrayLikeToArray(arr, arg1);
    } else {
      const _Object = Object;
      const callResult = toString.call(arr);
      const substr = callResult.slice(8, -1);
      let name = substr;
      if (substr === "Object") {
        name = substr;
        if (arr.constructor) {
          name = arr.constructor.name;
        }
      }
      if (name !== "Map") {
        if (name !== "Set") {
          return _arrayLikeToArray(arr, arg1);
        }
      }
      const _Array = Array;
      return Array.from(arr);
    }
  }
}
function _arrayLikeToArray(arg0, arg1) {
  let num;
  let length = arg1;
  if (arg1 == null) {
    length = arg0.length;
  }
  const array = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    array[num] = arg0[num];
  }
  return array;
}
function _iterableToArrayLimit(iterable, arg1) {
  let tmp2 = null;
  if (null != iterable) {
    const _Symbol = Symbol;
    let prop = "undefined" !== typeof Symbol;
    if (prop) {
      const _Symbol2 = Symbol;
      prop = iterable[Symbol.iterator];
    }
    if (!prop) {
      prop = iterable[Symbol.iterator];
    }
    tmp2 = prop;
  }
  let obj = tmp2;
  if (null != tmp2) {
    const items = [];
    let flag = true;
    try {
      const iter = obj.call(iterable);
      obj = iter;
      const next = iter.next;
      if (0 === arg1) {
        const _Object = Object;
        if (Object(obj) !== obj) {
          try {
            const tmp21 = flag;
            if (!tmp21) {
              if (null != obj.return) {
                const returnResult = obj.return();
                const _Object2 = Object;
                if (Object(returnResult) !== returnResult) {
                  if (false) {
                    throw tmp;
                  }
                }
              }
            }
            if (false) {
              throw tmp;
            }
          } catch (tmp29) {
            if (false) {
              throw tmp;
            } else {
              throw tmp29;
            }
          }
        } else {
          flag = false;
        }
      } else {
        flag = next.call(obj).done;
        const iter4 = next.call(obj);
        if (!flag) {
          items.push(iter5.value);
          if (items.length !== arg1) {
            const iter2 = next.call(obj);
            const done = iter2.done;
            flag = done;
            while (!done) {
              let arr3 = items.push(iter3.value);
              if (items.length !== arg1) {
                continue;
              } else {
                break;
              }
              break;
            }
          }
        }
      }
      try {
        const tmp32 = flag;
        if (!tmp32) {
          if (null != obj.return) {
            const returnResult1 = obj.return();
            const _Object3 = Object;
            if (Object(returnResult1) !== returnResult1) {
              if (false) {
                throw tmp;
              }
            }
          }
        }
        if (false) {
          throw tmp;
        } else {
          return items;
        }
      } catch (tmp41) {
        if (false) {
          throw tmp;
        } else {
          throw tmp41;
        }
      }
    } catch (tmp44) {
      try {
        if (!flag) {
          if (null != obj.return) {
            const returnResult2 = obj.return();
            const _Object4 = Object;
            if (Object(returnResult2) !== returnResult2) {
              if (false) {
                throw tmp;
              }
            }
          }
        }
        if (false) {
          throw tmp;
        } else {
          throw tmp44;
        }
      } catch (tmp53) {
        if (false) {
          throw tmp;
        } else {
          throw tmp53;
        }
      }
    }
  }
}
function _arrayWithHoles(arg0) {
  if (Array.isArray(arg0)) {
    return arg0;
  }
}
function _typeof(arg0) {
  if ("function" === typeof Symbol) {
    let _Symbol = Symbol;
    if ("symbol" === typeof Symbol.iterator) {
      fn = (arg0) => typeof arg0;
    }
    let tmp = arg0;
    return fn(arg0);
  }
  fn = (arg0) => {
    const tmp = arg0;
    if (tmp) {
      const _Symbol = Symbol;
      if ("function" === typeof Symbol) {
        let str2;
        const _Symbol2 = Symbol;
        if (arg0.constructor === Symbol) {
          const _Symbol3 = Symbol;
          str2 = "symbol";
        }
        return str2;
      }
    }
    str2 = typeof arg0;
  };
}
function uncurryThis(hasOwnProperty) {
  const call = hasOwnProperty.call;
  return call.bind(hasOwnProperty);
}
function isNonIndex(str) {
  if (str.length !== 0) {
    if (str.length <= 10) {
      let num4 = 0;
      if (0 < str.length) {
        const charCodeAtResult = str.charCodeAt(num4);
        while (charCodeAtResult >= 48) {
          if (charCodeAtResult > 57) {
            break;
          } else {
            num4 = num4 + 1;
          }
        }
        return true;
      }
      let tmp3 = str.length === 10;
      if (tmp3) {
        const _Math = Math;
        tmp3 = str >= Math.pow(2, 32);
      }
      return tmp3;
    }
  }
  return true;
}
function getOwnNonIndexProperties(size) {
  const keys = Object.keys(size);
  const found = keys.filter(isNonIndex);
  const concat = found.concat;
  const arr2 = fn(size);
  return concat(arr2.filter(propertyIsEnumerable.bind(size)));
}
function compare(arg0, arg1) {
  if (arg0 === arg1) {
    return 0;
  } else {
    const _Math = Math;
    const bound = Math.min(length, length2);
    let num2 = 0;
    let tmp3 = length;
    let tmp4 = length2;
    if (0 < bound) {
      while (arg0[num2] === arg1[num2]) {
        num2 = num2 + 1;
        tmp3 = length;
        tmp4 = length2;
      }
      tmp3 = arg0[num2];
      tmp4 = arg1[num2];
    }
    if (tmp3 < tmp4) {
      return -1;
    } else if (tmp4 < tmp3) {
      return 1;
    } else {
      return 0;
    }
  }
}
function areSimilarRegExps(source, source2) {
  let tmp4;
  const tmp = closure_0;
  if (tmp) {
    tmp4 = source.source === source2.source && source.flags === source2.flags;
  } else {
    const _RegExp = RegExp;
    const _RegExp2 = RegExp;
    const toString2 = RegExp.prototype.toString;
    const callResult = toString.call(source);
    tmp4 = callResult === toString2.call(source2);
  }
  return tmp4;
}
function areSimilarFloatArrays(byteLength, byteLength2) {
  if (byteLength.byteLength !== byteLength2.byteLength) {
    return false;
  } else {
    let num = 0;
    if (0 < byteLength.byteLength) {
      while (byteLength[num] === byteLength2[num]) {
        num = num + 1;
      }
      return false;
    }
    return true;
  }
}
function areSimilarTypedArrays(byteLength, byteLength2) {
  if (byteLength.byteLength !== byteLength2.byteLength) {
    return false;
  } else {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    const uint8Array = new Uint8Array(byteLength.buffer, byteLength.byteOffset, byteLength.byteLength);
    const _Uint8Array2 = Uint8Array;
    const prototype2 = Uint8Array.prototype;
    const self3 = this;
    const self4 = this;
    const uint8Array1 = new Uint8Array(byteLength2.buffer, byteLength2.byteOffset, byteLength2.byteLength);
    return compare(uint8Array, uint8Array1) === 0;
  }
}
function areEqualArrayBuffers(byteLength, byteLength2) {
  let tmp = byteLength.byteLength === byteLength2.byteLength;
  if (tmp) {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    const uint8Array = new Uint8Array(byteLength);
    const _Uint8Array2 = Uint8Array;
    const prototype2 = Uint8Array.prototype;
    const self3 = this;
    const self4 = this;
    const uint8Array1 = new Uint8Array(byteLength2);
    tmp = compare(uint8Array, uint8Array1) === 0;
  }
  return tmp;
}
function isEqualBoxedPrimitive(size, value) {
  if (closure_17(size)) {
    let tmp21 = closure_17(value);
    if (tmp21) {
      const _Number = Number;
      const valueOf2 = Number.prototype.valueOf;
      const _Number2 = Number;
      const valueOf3 = Number.prototype.valueOf;
      const callResult = valueOf2.call(size);
      tmp21 = is(callResult, valueOf3.call(value));
    }
    return tmp21;
  } else if (closure_18(size)) {
    let tmp17 = closure_18(value);
    if (tmp17) {
      const _String = String;
      const valueOf4 = String.prototype.valueOf;
      const _String2 = String;
      const valueOf5 = String.prototype.valueOf;
      const callResult1 = valueOf4.call(size);
      tmp17 = callResult1 === valueOf5.call(value);
    }
    return tmp17;
  } else if (closure_19(size)) {
    let tmp13 = closure_19(value);
    if (tmp13) {
      const _Boolean = Boolean;
      const valueOf6 = Boolean.prototype.valueOf;
      const _Boolean2 = Boolean;
      const valueOf7 = Boolean.prototype.valueOf;
      const callResult2 = valueOf6.call(size);
      tmp13 = callResult2 === valueOf7.call(value);
    }
    return tmp13;
  } else if (closure_20(size)) {
    let tmp9 = closure_20(value);
    if (tmp9) {
      const _BigInt = BigInt;
      const valueOf8 = BigInt.prototype.valueOf;
      const _BigInt2 = BigInt;
      const valueOf9 = BigInt.prototype.valueOf;
      const callResult3 = valueOf8.call(size);
      tmp9 = callResult3 === valueOf9.call(value);
    }
    return tmp9;
  } else {
    let tmp5 = closure_21(value);
    if (tmp5) {
      const _Symbol = Symbol;
      const _Symbol2 = Symbol;
      const valueOf10 = Symbol.prototype.valueOf;
      const callResult4 = valueOf.call(size);
      tmp5 = callResult4 === valueOf10.call(value);
    }
    return tmp5;
  }
}
function innerDeepEqual(size, value, c24, arg3) {
  if (size === value) {
    if (size !== 0) {
      return true;
    } else {
      let flag19 = true;
      if (c24) {
        flag19 = is(size, value);
      }
      return flag19;
    }
  } else {
    if (c24) {
      if (_typeof(size) !== "object") {
        const tmp67 = typeof size === "number" && _isNaN(size) && _isNaN(value);
        return tmp67;
      } else {
        if (_typeof(value) === "object") {
          if (size !== null) {
            if (value !== null) {
              const _Object = Object;
              const _Object2 = Object;
              const prototypeOf = Object.getPrototypeOf(size);
              if (prototypeOf !== Object.getPrototypeOf(value)) {
                return false;
              }
            }
          }
        }
        return false;
      }
    } else {
      if (size !== null) {
        if (_typeof(size) === "object") {
          return false;
        }
      }
      if (value !== null) {
        if (_typeof(value) === "object") {
          return false;
        }
      }
      return size == value;
    }
    const tmp7 = closure_8(size);
    if (tmp7 !== closure_8(value)) {
      return false;
    } else {
      const _Array = Array;
      if (Array.isArray(size)) {
        if (size.length !== value.length) {
          return false;
        } else {
          const arr2 = getOwnNonIndexProperties(size, undefined);
          if (arr2.length !== getOwnNonIndexProperties(value, undefined).length) {
            return false;
          } else {
            return keyCheck(size, value, c24, arg3, c27, arr2);
          }
        }
      } else {
        if (tmp7 === "[object Object]") {
          return false;
        }
        if (closure_11(size)) {
          if (closure_11(value)) {
            const _Date = Date;
            const _Date2 = Date;
            const getTime2 = Date.prototype.getTime;
            getTime.call(size);
          }
          return false;
        } else if (closure_13(size)) {
          return false;
        } else {
          if (!closure_15(size)) {
            const _Error = Error;
            if (!(size instanceof Error)) {
              if (closure_10(size)) {
                if (c24) {
                  if (!areSimilarTypedArrays(size, value)) {
                    return false;
                  }
                } else if (!areSimilarFloatArrays(size, value)) {
                  return false;
                }
                const arr = getOwnNonIndexProperties(size, undefined);
                if (arr.length !== getOwnNonIndexProperties(value, undefined).length) {
                  return false;
                } else {
                  return keyCheck(size, value, c24, arg3, c26, arr);
                }
              } else if (closure_14(size)) {
                if (closure_14(value)) {
                  if (size.size === value.size) {
                    return keyCheck(size, value, c24, arg3, c28);
                  }
                }
                return false;
              } else if (closure_12(size)) {
                if (closure_12(value)) {
                  if (size.size === value.size) {
                    return keyCheck(size, value, c24, arg3, c29);
                  }
                }
                return false;
              } else if (closure_9(size)) {
                if (!areEqualArrayBuffers(size, value)) {
                  return false;
                }
              } else if (closure_16(size)) {
                if (!isEqualBoxedPrimitive(size, value)) {
                  return false;
                }
              }
            }
          }
          return false;
        }
        return keyCheck(size, value, c24, arg3, c26);
      }
    }
  }
}
function getEnumerables(value, arr3) {
  closure_0 = value;
  return arr3.filter((item) => closure_1_7(closure_0, item));
}
function keyCheck(size, value, c24, arg3, c26, arr) {
  let map;
  let map1;
  let tmp = arg3;
  if (arguments.length === 5) {
    const _Object = Object;
    const keys = Object.keys(size);
    const _Object2 = Object;
    arr = keys;
    if (keys.length !== Object.keys(value).length) {
      return false;
    }
  }
  let num = 0;
  if (0 < arr.length) {
    while (closure_6(value, arr[num])) {
      num = num + 1;
    }
    return false;
  }
  if (c24) {
    if (arguments.length === 5) {
      const arr5 = fn(size);
      if (arr5.length !== 0) {
        let num2 = 0;
        let num3 = 0;
        let num4 = 0;
        if (0 < arr5.length) {
          while (true) {
            let sum;
            let tmp6 = arr5[num2];
            let tmp8 = closure_7(size, tmp6);
            let tmp10 = closure_7(value, tmp6);
            if (tmp8) {
              if (tmp10) {
                let arr2 = arr.push(tmp6);
                sum = num3 + 1;
              } else {
                let flag3 = false;
                return false;
              }
            } else {
              sum = num3;
              if (tmp10) {
                break;
              }
            }
            num2 = num2 + 1;
            num3 = sum;
            num4 = sum;
          }
          return false;
        }
        const arr4 = fn(value);
        if (arr5.length !== arr4.length) {
          if (getEnumerables(value, arr4).length !== num4) {
            return false;
          }
        }
      } else {
        const arr3 = fn(value);
        if (arr3.length !== 0) {
          if (getEnumerables(value, arr3).length !== 0) {
            return false;
          }
        }
      }
    }
  }
  if (arr.length === 0) {
    return true;
  }
  if (tmp === undefined) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    const obj = { val1: map, val2: map1, position: 0 };
    const _Map2 = Map;
    const prototype2 = Map.prototype;
    const self3 = this;
    const self4 = this;
    map = new Map();
    tmp = obj;
    map1 = new Map();
  } else {
    const val1 = tmp.val1;
    value = val1.get(size);
    if (value !== undefined) {
      const val2 = tmp.val2;
      const value2 = val2.get(value);
      if (value2 !== undefined) {
        return value === value2;
      }
    }
    tmp.position = tmp.position + 1;
  }
  const val12 = tmp.val1;
  const result = val12.set(size, tmp.position);
  const val22 = tmp.val2;
  const result1 = val22.set(value, tmp.position);
  const val13 = tmp.val1;
  const tmp27 = objEquiv(size, value, c24, arr, tmp, c26);
  val13.delete(size);
  const val23 = tmp.val2;
  val23.delete(value);
  return tmp27;
}
function setHasEqualElement(arr, size, c24, arg3) {
  arr = arrayFromSet(arr);
  let num = 0;
  if (0 < arr.length) {
    while (!innerDeepEqual(size, arr[num], c24, arg3)) {
      num = num + 1;
    }
    arr.delete(arr[num]);
    return true;
  }
  return false;
}
function findLooseMatchingPrimitives(arg0) {
  const tmp = _typeof(arg0);
  if ("undefined" === tmp) {
    return null;
  } else if ("object" !== tmp) {
    if ("symbol" === tmp) {
      return false;
    } else {
      let tmp2;
      if ("string" === tmp) {
        tmp2 = +arg0;
      } else {
        tmp2 = arg0;
        return true;
      }
      if (_isNaN(tmp2)) {
        return false;
      }
    }
  }
}
function setMightHaveLoosePrim(has, has2, arg2) {
  const tmp = findLooseMatchingPrimitives(arg2);
  if (tmp != null) {
    return tmp;
  } else {
    const tmp2 = has2.has(tmp) && !has.has(tmp);
    return tmp2;
  }
}
function mapMightHaveLoosePrim(has, get, arg2, size, arg4) {
  const tmp = findLooseMatchingPrimitives(arg2);
  if (tmp != null) {
    return tmp;
  } else {
    const value = get.get(tmp);
    if (value !== undefined) {
      if (innerDeepEqual(size, value, false, arg4)) {
        const tmp7 = !has.has(tmp) && innerDeepEqual(size, value, false, arg4);
        return tmp7;
      }
    }
    return false;
  }
}
function setEquiv(has, has2, c24, arg3) {
  const arr = arrayFromSet(has);
  let tmp = null;
  let num = 0;
  let tmp2 = null;
  if (0 < arr.length) {
    while (true) {
      let tmp7;
      let tmp3 = arr[num];
      if (_typeof(tmp3) === "object") {
        if (tmp3 !== null) {
          let set = tmp;
          if (tmp === null) {
            let _Set2 = Set;
            let prototype2 = Set.prototype;
            let self3 = this;
            let self4 = this;
            set = new Set();
          }
          let addResult = set.add(tmp3);
          tmp7 = set;
          num = num + 1;
          tmp = tmp7;
          tmp2 = tmp7;
        }
      }
      tmp7 = tmp;
      if (!has2.has(tmp3)) {
        if (c24) {
          break;
        } else if (setMightHaveLoosePrim(has, has2, tmp3)) {
          let set1 = tmp;
          if (tmp === null) {
            let _Set = Set;
            let self = this;
            let self2 = this;
            set1 = new Set();
          }
          let addResult1 = set1.add(tmp3);
          tmp7 = set1;
        } else {
          let flag = false;
          return false;
        }
      }
    }
    return false;
  }
  if (tmp2 !== null) {
    const arr2 = arrayFromSet(has2);
    let num2 = 0;
    if (0 < arr2.length) {
      while (true) {
        let tmp12 = arr2[num2];
        if (_typeof(tmp12) === "object") {
          if (tmp12 !== null) {
            if (setHasEqualElement(tmp2, tmp12, c24, arg3)) {
              num2 = num2 + 1;
            } else {
              let flag5 = false;
              return false;
            }
          }
        }
        if (!c24) {
          if (!has.has(tmp12)) {
            if (!setHasEqualElement(tmp2, tmp12, c24, arg3)) {
              break;
            }
          }
        }
      }
      return false;
    }
    return tmp2.size === 0;
  } else {
    return true;
  }
}
function mapHasEqualEntry(arr, get, size, size2, c24, arg5) {
  let tmp;
  arr = arrayFromSet(arr);
  let num = 0;
  if (0 < arr.length) {
    while (true) {
      tmp = arr[num];
      if (innerDeepEqual(size, tmp, c24, arg5)) {
        if (innerDeepEqual(size, get.get(tmp), c24, arg5)) {
          break;
        }
      }
      num = num + 1;
    }
    arr.delete(tmp);
    return true;
  }
  return false;
}
function mapEquiv(has, get, c24, arg3) {
  let tmp2;
  let tmp31;
  let tmp32;
  let tmp6;
  let tmp7;
  const arr = arrayFromMap(has);
  let tmp = null;
  let num = 0;
  let tmp3 = null;
  if (0 < arr.length) {
    while (true) {
      let tmp18;
      let tmp19;
      let tmp5 = _slicedToArray(arr[num], 2);
      [tmp6, tmp7] = tmp5;
      if (_typeof(tmp6) === "object") {
        if (tmp6 !== null) {
          let set = tmp;
          if (tmp === null) {
            let _Set2 = Set;
            let prototype2 = Set.prototype;
            let self3 = this;
            let self4 = this;
            set = new Set();
          }
          let addResult = set.add(tmp6);
          tmp18 = set;
          tmp19 = tmp2;
          num = num + 1;
          tmp = tmp18;
          tmp2 = tmp19;
          tmp3 = tmp18;
        }
      }
      let value = get.get(tmp6);
      if (value !== undefined) {
        tmp18 = tmp;
        tmp19 = value;
      }
      if (c24) {
        break;
      } else if (mapMightHaveLoosePrim(has, get, tmp6, tmp7, arg3)) {
        let set1 = tmp;
        if (tmp === null) {
          let _Set = Set;
          let self = this;
          let self2 = this;
          set1 = new Set();
        }
        let addResult1 = set1.add(tmp6);
        tmp18 = set1;
        tmp19 = value;
      } else {
        let flag = false;
        return false;
      }
    }
    return false;
  }
  if (tmp3 !== null) {
    const arr2 = arrayFromMap(get);
    let num2 = 0;
    if (0 < arr2.length) {
      while (true) {
        let tmp30 = _slicedToArray(arr2[num2], 2);
        [tmp31, tmp32] = tmp30;
        if (_typeof(tmp31) === "object") {
          if (tmp31 !== null) {
            if (mapHasEqualEntry(tmp3, has, tmp31, tmp32, c24, arg3)) {
              num2 = num2 + 1;
            } else {
              return false;
            }
          }
        }
        if (!c24) {
          if (!has.has(tmp31)) {
            let flag6 = false;
            if (!mapHasEqualEntry(tmp3, has, tmp31, tmp32, false, arg3)) {
              break;
            }
          } else {
            let flag5 = false;
          }
        }
      }
      return false;
    }
    return tmp3.size === 0;
  } else {
    return true;
  }
}
function objEquiv(size, value, c24, arr, arg4, c26) {
  if (c26 === c28) {
    if (!setEquiv(size, value, c24, arg4)) {
      return false;
    }
  } else if (c26 === c29) {
    if (!mapEquiv(size, value, c24, arg4)) {
      return false;
    }
  } else if (c26 === c27) {
    let num = 0;
    if (0 < size.length) {
      const tmp2 = closure_6(size, num);
      const tmp4 = closure_6(value, num);
      while (tmp2) {
        if (tmp4) {
          if (innerDeepEqual(size[num], value[num], c24, arg4)) {
            num = num + 1;
          }
        }
        let flag5 = false;
        return false;
      }
      if (tmp4) {
        return false;
      } else {
        const _Object = Object;
        const keys = Object.keys(size);
        let sum = num;
        if (num < keys.length) {
          while (closure_6(value, keys[sum])) {
            if (!innerDeepEqual(size[tmp8], value[tmp8], c24, arg4)) {
              break;
            } else {
              sum = sum + 1;
            }
          }
          return false;
        }
        const _Object2 = Object;
        if (keys.length !== Object.keys(value).length) {
          return false;
        } else {
          return true;
        }
      }
    }
  }
  let num2 = 0;
  if (0 < arr.length) {
    while (innerDeepEqual(size[arr[num2]], value[arr[num2]], c24, arg4)) {
      num2 = num2 + 1;
    }
    return false;
  }
  return true;
}
let closure_0 = /a/g.flags !== undefined;
function arrayFromSet(arr) {
  const items = [];
  const item = arr.forEach((item) => items.push(item));
  return items;
}
function arrayFromMap(arr) {
  let items = [];
  const item = arr.forEach((item, index) => {
    items = [index, item];
    return items.push(items);
  });
  return items;
}
if (Object.is) {
  let _Object = Object;
} else {
  let num = 0;
  is = _mod729;
}
if (Object.getOwnPropertySymbols) {
  let _Object2 = Object;
  let fn = Object.getOwnPropertySymbols;
} else {
  fn = () => [];
}
if (Number.isNaN) {
  let _Number = Number;
  let _isNaN = Number.isNaN;
} else {
  let num2 = 1;
  _isNaN = _mod732;
}
let closure_6 = uncurryThis(Object.prototype.hasOwnProperty);
let closure_7 = uncurryThis(Object.prototype.propertyIsEnumerable);
let closure_8 = uncurryThis(Object.prototype.toString);
({ isAnyArrayBuffer: closure_9, isArrayBufferView: closure_10, isDate: closure_11, isMap: closure_12, isRegExp: closure_13, isSet: closure_14, isNativeError: closure_15, isBoxedPrimitive: closure_16, isNumberObject: closure_17, isStringObject: closure_18, isBooleanObject: closure_19, isBigIntObject: closure_20, isSymbolObject: closure_21, isFloat32Array: closure_22, isFloat64Array: closure_23 } = _mod663.types);
let c24 = true;
let c25 = false;
let c26 = 0;
let c27 = 1;
let c28 = 2;
let c29 = 3;
let obj = {
  isDeepEqual(size, value) {
    return innerDeepEqual(size, value, c25);
  },
  isDeepStrictEqual(size, value) {
    return innerDeepEqual(size, value, c24);
  }
};

export default obj;
