// Module ID: 84
// Function ID: 1445
// Dependencies: [85]
// Exports: createJavaScriptFlagGetter, createNativeFlagGetter, getOverrides, setOverrides

// Module 84
import NativeReactNativeFeatureFlagsCxx_mod from "NativeReactNativeFeatureFlagsCxx" /* 85 */;

let closure_2;

let tmp3;
function createGetter(arg0, arg1, arg2) {
  let closure_0 = arg1;
  let closure_1 = arg2;
  return () => {
    if (closure_2 == null) {
      let tmp2 = closure_0();
      if (tmp2 == null) {
        tmp2 = closure_1;
      }
      closure_2 = tmp2;
    }
    return closure_2;
  };
}
function maybeLogUnavailableNativeModuleError(c5) {
  if (!NativeReactNativeFeatureFlagsCxx.default) {
    if (!set1.has(c5)) {
      const tmp2 = closure_4;
      if (tmp2) {
        set1.add(c5);
        const _console = console;
        const _HermesInternal = HermesInternal;
        console.error("Could not access feature flag '" + c5 + "' because native module method was not available");
      }
    }
  }
}
let NativeReactNativeFeatureFlagsCxx = NativeReactNativeFeatureFlagsCxx_mod;
if (!NativeReactNativeFeatureFlagsCxx) {
  tmp3 = { default: NativeReactNativeFeatureFlagsCxx };
  const obj = { default: NativeReactNativeFeatureFlagsCxx };
} else {
  tmp3 = NativeReactNativeFeatureFlagsCxx;
}
NativeReactNativeFeatureFlagsCxx = tmp3;
let set = new Set();
const set1 = new Set();
let tmp6 = global.RN$Bridgeless === true;
if (!tmp6) {
  tmp6 = global.__turboModuleProxy != null;
}
let closure_4 = tmp6;

export function createJavaScriptFlagGetter(alwaysFlattenAnimatedStyles, arg1) {
  let closure_0 = alwaysFlattenAnimatedStyles;
  set = arg1;
  return createGetter(undefined, () => {
    set.add(closure_0);
    let tmp5Result;
    const tmp2 = closure_1_2;
    if (closure_1_2 != null) {
      if (tmp2[closure_0] != null) {
        tmp5Result = tmp5(set);
      }
    }
    return tmp5Result;
  }, arg1);
}
export function createNativeFlagGetter(animatedShouldSignalBatch, arg1) {
  return createGetter(undefined, () => {
    maybeLogUnavailableNativeModuleError(animatedShouldSignalBatch);
    let tmp4Result;
    if (animatedShouldSignalBatch.default != null) {
      if (animatedShouldSignalBatch.default[animatedShouldSignalBatch] != null) {
        tmp4Result = tmp4();
      }
    }
    return tmp4Result;
  }, arg1);
}
export function getOverrides() {
  return closure_2;
}
export function setOverrides(arg0) {
  if (closure_2 != null) {
    const _Error2 = Error;
    const prototype2 = Error.prototype;
    const self3 = this;
    const self4 = this;
    const error = new Error("Feature flags cannot be overridden more than once");
    throw error;
  } else if (set.size > 0) {
    const _Array = Array;
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const arr = Array.from(set);
    const error1 = new Error("Feature flags were accessed before being overridden: " + arr.join(", "));
    throw error1;
  } else {
    closure_2 = arg0;
  }
}
