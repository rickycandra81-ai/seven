// Module ID: 664
// Function ID: 8105
// Dependencies: [665, 702, 706, 716]
// Exports: isAnyArrayBuffer, isArrayBufferView, isAsyncFunction, isBigInt64Array, isBigUint64Array, isBoxedPrimitive, isFloat32Array, isFloat64Array, isGeneratorObject, isInt16Array, isInt32Array, isInt8Array, isMap, isMapIterator, isPromise, isSet, isSetIterator, isUint16Array, isUint32Array, isUint8Array, isUint8ClampedArray, isWeakMap, isWeakSet, isWebAssemblyCompiledModule

// Module 664
import isArguments from "isArguments" /* 665 */;
import isGeneratorFunction from "isGeneratorFunction" /* 702 */;
import module_706 from "module_706" /* 706 */;
import isTypedArray from "isTypedArray" /* 716 */;

function uncurryThis(valueOf) {
  const call = valueOf.call;
  return call.bind(valueOf);
}
function checkBoxedPrimitive(obj, fn) {
  if (typeof obj !== "object") {
    return false;
  } else {
    try {
      fn(obj);
      return true;
    } catch (err) {
      return false;
    }
  }
}
function isMapToString(map) {
  return closure_5(map) === "[object Map]";
}
function isSetToString(set) {
  return closure_5(set) === "[object Set]";
}
function isWeakMapToString(weakMap) {
  return closure_5(weakMap) === "[object WeakMap]";
}
function isWeakSetToString(weakSet) {
  return closure_5(weakSet) === "[object WeakSet]";
}
function isArrayBufferToString(arrayBuffer) {
  return closure_5(arrayBuffer) === "[object ArrayBuffer]";
}
function isArrayBuffer(arrayBuffer) {
  if (typeof ArrayBuffer === "undefined") {
    return false;
  } else {
    let tmp2;
    if (isArrayBufferToString.working) {
      tmp2 = isArrayBufferToString(arrayBuffer);
    } else {
      const _ArrayBuffer = ArrayBuffer;
      tmp2 = arrayBuffer instanceof ArrayBuffer;
    }
    return tmp2;
  }
}
function isDataViewToString(dataView) {
  return closure_5(dataView) === "[object DataView]";
}
function isDataView(dataView) {
  if (typeof DataView === "undefined") {
    return false;
  } else {
    let tmp2;
    if (isDataViewToString.working) {
      tmp2 = isDataViewToString(dataView);
    } else {
      const _DataView = DataView;
      tmp2 = dataView instanceof DataView;
    }
    return tmp2;
  }
}
function isSharedArrayBufferToString(arg0) {
  return closure_5(arg0) === "[object SharedArrayBuffer]";
}
function isSharedArrayBuffer(arg0) {
  if (typeof _SharedArrayBuffer === "undefined") {
    return false;
  } else {
    let tmp8;
    if (typeof isSharedArrayBufferToString.working === "undefined") {
      const prototype = _SharedArrayBuffer.prototype;
      const self = this;
      const self2 = this;
      const tmp4 = new _SharedArrayBuffer();
      isSharedArrayBufferToString.working = isSharedArrayBufferToString(tmp4);
    }
    if (isSharedArrayBufferToString.working) {
      tmp8 = isSharedArrayBufferToString(arg0);
    } else {
      tmp8 = arg0 instanceof _SharedArrayBuffer;
    }
    return tmp8;
  }
}
function isNumberObject(arg0) {
  return checkBoxedPrimitive(arg0, closure_6);
}
function isStringObject(arg0) {
  return checkBoxedPrimitive(arg0, closure_7);
}
function isBooleanObject(arg0) {
  return checkBoxedPrimitive(arg0, closure_8);
}
function isBigIntObject(arg0) {
  const tmp = closure_3 && checkBoxedPrimitive(arg0, closure_9);
  return tmp;
}
function isSymbolObject(arg0) {
  const tmp = closure_4 && checkBoxedPrimitive(arg0, closure_10);
  return tmp;
}
let tmp4 = typeof BigInt !== "undefined";
let closure_3 = tmp4;
let closure_4 = tmp5;
let closure_5 = uncurryThis(Object.prototype.toString);
let closure_6 = uncurryThis(Number.prototype.valueOf);
let closure_7 = uncurryThis(String.prototype.valueOf);
let closure_8 = uncurryThis(Boolean.prototype.valueOf);
if (tmp4) {
  const _BigInt = BigInt;
  let closure_9 = uncurryThis(BigInt.prototype.valueOf);
}
if (typeof Symbol !== "undefined") {
  const _Symbol = Symbol;
  let closure_10 = uncurryThis(Symbol.prototype.valueOf);
}
let isMapToStringResult = typeof Map !== "undefined";
if (isMapToStringResult) {
  let _Map = Map;
  let self = this;
  let self2 = this;
  const map = new Map();
  let tmp8 = map;
  isMapToStringResult = isMapToString(map);
}
isMapToString.working = isMapToStringResult;
let isSetToStringResult = typeof Set !== "undefined";
if (isSetToStringResult) {
  let _Set = Set;
  const prototype2 = Set.prototype;
  const self3 = this;
  const self4 = this;
  const set = new Set();
  isSetToStringResult = isSetToString(set);
}
isSetToString.working = isSetToStringResult;
let isWeakMapToStringResult = typeof WeakMap !== "undefined";
if (isWeakMapToStringResult) {
  let _WeakMap = WeakMap;
  const prototype3 = WeakMap.prototype;
  const self5 = this;
  const self6 = this;
  const weakMap = new WeakMap();
  isWeakMapToStringResult = isWeakMapToString(weakMap);
}
isWeakMapToString.working = isWeakMapToStringResult;
let isWeakSetToStringResult = typeof WeakSet !== "undefined";
if (isWeakSetToStringResult) {
  const _WeakSet = WeakSet;
  const prototype4 = WeakSet.prototype;
  const self7 = this;
  const self8 = this;
  const weakSet = new WeakSet();
  isWeakSetToStringResult = isWeakSetToString(weakSet);
}
isWeakSetToString.working = isWeakSetToStringResult;
let result = typeof ArrayBuffer !== "undefined";
if (result) {
  let _ArrayBuffer = ArrayBuffer;
  const prototype5 = ArrayBuffer.prototype;
  const self9 = this;
  const self10 = this;
  const arrayBuffer = new ArrayBuffer();
  result = isArrayBufferToString(arrayBuffer);
}
isArrayBufferToString.working = result;
let isDataViewToStringResult = typeof ArrayBuffer !== "undefined";
if (isDataViewToStringResult) {
  let _DataView = DataView;
  isDataViewToStringResult = typeof DataView !== "undefined";
}
if (isDataViewToStringResult) {
  const _DataView2 = DataView;
  let _ArrayBuffer2 = ArrayBuffer;
  const prototype6 = ArrayBuffer.prototype;
  const self11 = this;
  const self12 = this;
  const arrayBuffer2 = new ArrayBuffer(1);
  const prototype7 = DataView.prototype;
  const self13 = this;
  const self14 = this;
  const dataView = new DataView(arrayBuffer2, 0, 1);
  isDataViewToStringResult = isDataViewToString(dataView);
}
isDataViewToString.working = isDataViewToStringResult;
let _SharedArrayBuffer;
if (typeof SharedArrayBuffer !== "undefined") {
  _SharedArrayBuffer = SharedArrayBuffer;
}
const items = ["isProxy", "isExternal", "isModuleNamespaceObject"];
const item = items.forEach((item) => {
  let closure_0 = item;
  const obj = {
    enumerable: false,
    value() {
      const error = new Error(closure_0 + " is not supported in userland");
      throw error;
    }
  };
  Object.defineProperty(closure_0, item, obj);
});

export const isArgumentsObject = isArguments;
export { isGeneratorFunction };
export { isTypedArray };
export function isPromise(obj) {
  let tmp = typeof Promise !== "undefined" && obj instanceof Promise;
  if (!tmp) {
    tmp = obj !== null && typeof obj === "object" && typeof obj.then === "function" && typeof obj.catch === "function";
    const tmp3 = obj !== null && typeof obj === "object" && typeof obj.then === "function" && typeof obj.catch === "function";
  }
  return tmp;
}
export function isArrayBufferView(arg0) {
  if (typeof ArrayBuffer !== "undefined") {
    const _ArrayBuffer = ArrayBuffer;
    if (ArrayBuffer.isView) {
      const _ArrayBuffer2 = ArrayBuffer;
      return ArrayBuffer.isView(arg0);
    }
  }
  const tmp = isTypedArray(arg0) || isDataView(arg0);
  return tmp;
}
export function isUint8Array(arg0) {
  return module_706(arg0) === "Uint8Array";
}
export function isUint8ClampedArray(arg0) {
  return module_706(arg0) === "Uint8ClampedArray";
}
export function isUint16Array(arg0) {
  return module_706(arg0) === "Uint16Array";
}
export function isUint32Array(arg0) {
  return module_706(arg0) === "Uint32Array";
}
export function isInt8Array(arg0) {
  return module_706(arg0) === "Int8Array";
}
export function isInt16Array(arg0) {
  return module_706(arg0) === "Int16Array";
}
export function isInt32Array(arg0) {
  return module_706(arg0) === "Int32Array";
}
export function isFloat32Array(arg0) {
  return module_706(arg0) === "Float32Array";
}
export function isFloat64Array(arg0) {
  return module_706(arg0) === "Float64Array";
}
export function isBigInt64Array(arg0) {
  return module_706(arg0) === "BigInt64Array";
}
export function isBigUint64Array(arg0) {
  return module_706(arg0) === "BigUint64Array";
}
export function isMap(map) {
  if (typeof Map === "undefined") {
    return false;
  } else {
    let tmp2;
    if (isMapToString.working) {
      tmp2 = isMapToString(map);
    } else {
      const _Map = Map;
      tmp2 = map instanceof Map;
    }
    return tmp2;
  }
}
export function isSet(set) {
  if (typeof Set === "undefined") {
    return false;
  } else {
    let tmp2;
    if (isSetToString.working) {
      tmp2 = isSetToString(set);
    } else {
      const _Set = Set;
      tmp2 = set instanceof Set;
    }
    return tmp2;
  }
}
export function isWeakMap(weakMap) {
  if (typeof WeakMap === "undefined") {
    return false;
  } else {
    let tmp2;
    if (isWeakMapToString.working) {
      tmp2 = isWeakMapToString(weakMap);
    } else {
      const _WeakMap = WeakMap;
      tmp2 = weakMap instanceof WeakMap;
    }
    return tmp2;
  }
}
export function isWeakSet(weakSet) {
  return isWeakSetToString(weakSet);
}
export { isArrayBuffer };
export { isDataView };
export { isSharedArrayBuffer };
export function isAsyncFunction(arg0) {
  return closure_5(arg0) === "[object AsyncFunction]";
}
export function isMapIterator(arg0) {
  return closure_5(arg0) === "[object Map Iterator]";
}
export function isSetIterator(arg0) {
  return closure_5(arg0) === "[object Set Iterator]";
}
export function isGeneratorObject(arg0) {
  return closure_5(arg0) === "[object Generator]";
}
export function isWebAssemblyCompiledModule(arg0) {
  return closure_5(arg0) === "[object WebAssembly.Module]";
}
export { isNumberObject };
export { isStringObject };
export { isBooleanObject };
export { isBigIntObject };
export { isSymbolObject };
export function isBoxedPrimitive(arg0) {
  const tmp = isNumberObject(arg0) || isStringObject(arg0) || isBooleanObject(arg0) || isBigIntObject(arg0) || isSymbolObject(arg0);
  return tmp;
}
export function isAnyArrayBuffer(arg0) {
  let tmp = typeof Uint8Array !== "undefined";
  if (tmp) {
    tmp = isArrayBuffer(arg0) || isSharedArrayBuffer(arg0);
    const tmp3 = isArrayBuffer(arg0) || isSharedArrayBuffer(arg0);
  }
  return tmp;
}
