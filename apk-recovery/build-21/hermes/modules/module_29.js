// Module ID: 29
// Function ID: 789
// Dependencies: []

// Module 29
function isObject(arg0) {
  return tmp === "object" && arg0 !== null || tmp === "function";
}
function hasOwn(arr, baseState) {
  return hasOwnProperty.call(arr, baseState);
}
function getSameObject(self, searchParams, fn) {
  if (!self[closure_2]) {
    const _Object = Object;
    self[closure_2] = Object.create(null);
  }
  if (searchParams in self[closure_2]) {
    return self[closure_2][searchParams];
  } else {
    self[closure_2][searchParams] = fn();
    return self[closure_2][searchParams];
  }
}
function tryWrapperForImpl(searchParams) {
  let tmp = searchParams;
  const tmp2 = wrapperForImpl(searchParams);
  if (tmp2) {
    tmp = tmp2;
  }
  return tmp;
}
function tryImplForWrapper(arg0) {
  let tmp = arg0;
  const tmp2 = implForWrapper(arg0);
  if (tmp2) {
    tmp = tmp2;
  }
  return tmp;
}
function isArrayIndexPropName(str) {
  if (typeof str !== "string") {
    return false;
  } else {
    const _Math = Math;
    if (str >>> 0 === Math.pow(2, 32) - 1) {
      return false;
    } else {
      const _HermesInternal = HermesInternal;
      if (str !== "" + str >>> 0) {
        return false;
      } else {
        return true;
      }
    }
  }
}
function isArrayBuffer(arr) {
  try {
    get.call(arr);
    return true;
  } catch (err) {
    return false;
  }
}
function wrapperForImpl(searchParams) {
  let tmp = null;
  if (searchParams) {
    tmp = searchParams[closure_0];
  }
  return tmp;
}
function implForWrapper(arg0) {
  let tmp = null;
  if (arg0) {
    tmp = arg0[SymbolResult1];
  }
  return tmp;
}
const SymbolResult = Symbol("wrapper");
const SymbolResult1 = Symbol("impl");
let closure_2 = Symbol("SameObject caches");
const items = [];
const forResult = Symbol.for("[webidl2js]  constructor registry");
const SymbolResult2 = Symbol("internal");
const prototypeOf = Object.getPrototypeOf(Object.getPrototypeOf(items[Symbol.iterator]()));
const get = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
const SymbolResult3 = Symbol("supports property index");
const SymbolResult4 = Symbol("supported property indices");
const SymbolResult5 = Symbol("supports property name");
const SymbolResult6 = Symbol("supported property names");
const SymbolResult7 = Symbol("indexed property get");
const SymbolResult8 = Symbol("indexed property set new");
const SymbolResult9 = Symbol("indexed property set existing");
const SymbolResult10 = Symbol("named property get");
const SymbolResult11 = Symbol("named property set new");
const SymbolResult12 = Symbol("named property set existing");
({ isObject, hasOwn, wrapperSymbol: SymbolResult, implSymbol: SymbolResult1, getSameObject, ctorRegistrySymbol: forResult, wrapperForImpl, implForWrapper, tryWrapperForImpl, tryImplForWrapper, iterInternalSymbol: SymbolResult2, IteratorPrototype: prototypeOf, isArrayBuffer, isArrayIndexPropName, supportsPropertyIndex: SymbolResult3, supportedPropertyIndices: SymbolResult4, supportsPropertyName: SymbolResult5, supportedPropertyNames: SymbolResult6, indexedGet: SymbolResult7, indexedSetNew: SymbolResult8, indexedSetExisting: SymbolResult9, namedGet: SymbolResult10, namedSetNew: SymbolResult11, namedSetExisting: SymbolResult12, namedDelete: Symbol("named property delete") });

export default { isObject, hasOwn, wrapperSymbol: SymbolResult, implSymbol: SymbolResult1, getSameObject, ctorRegistrySymbol: forResult, wrapperForImpl, implForWrapper, tryWrapperForImpl, tryImplForWrapper, iterInternalSymbol: SymbolResult2, IteratorPrototype: prototypeOf, isArrayBuffer, isArrayIndexPropName, supportsPropertyIndex: SymbolResult3, supportedPropertyIndices: SymbolResult4, supportsPropertyName: SymbolResult5, supportedPropertyNames: SymbolResult6, indexedGet: SymbolResult7, indexedSetNew: SymbolResult8, indexedSetExisting: SymbolResult9, namedGet: SymbolResult10, namedSetNew: SymbolResult11, namedSetExisting: SymbolResult12, namedDelete: Symbol("named property delete") };
