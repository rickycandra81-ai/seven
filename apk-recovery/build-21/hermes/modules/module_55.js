// Module ID: 55
// Function ID: 1163
// Dependencies: []
// Exports: beginAsyncEvent, beginEvent, counterEvent, endAsyncEvent, endEvent, setEnabled

// Module 55
let closure_2;

function isEnabled() {
  let nativeTraceIsTracingResult;
  if (global.nativeTraceIsTracing) {
    nativeTraceIsTracingResult = global.nativeTraceIsTracing(c1);
  } else {
    const _Boolean = Boolean;
    nativeTraceIsTracingResult = Boolean(global.__RCTProfileIsProfiling);
  }
  return nativeTraceIsTracingResult;
}
let c1 = 8192;
let c2 = 0;

export { isEnabled };
export function setEnabled(arg0) {

}
export function beginEvent(fn, arg1) {
  if (isEnabled()) {
    let tmp = fn;
    if (typeof fn === "function") {
      tmp = fn();
    }
    const result = global.nativeTraceBeginSection(c1, tmp, arg1);
  }
}
export function endEvent(arg0) {
  if (isEnabled()) {
    const result = global.nativeTraceEndSection(c1, arg0);
  }
}
export function beginAsyncEvent(fn, arg1) {
  if (isEnabled()) {
    closure_2 = closure_2 + 1;
    let tmp3 = fn;
    if (typeof fn === "function") {
      tmp3 = fn();
    }
    const result = global.nativeTraceBeginAsyncSection(c1, tmp3, tmp, arg1);
  }
  return closure_2;
}
export function endAsyncEvent(fn, arg1, arg2) {
  if (isEnabled()) {
    let tmp = fn;
    if (typeof fn === "function") {
      tmp = fn();
    }
    const result = global.nativeTraceEndAsyncSection(c1, tmp, arg1, arg2);
  }
}
export function counterEvent(pending_js_to_native_queue, length) {
  if (isEnabled()) {
    let tmp = pending_js_to_native_queue;
    if (typeof pending_js_to_native_queue === "function") {
      tmp = pending_js_to_native_queue();
    }
    if (global.nativeTraceCounter) {
      global.nativeTraceCounter(c1, tmp, length);
    }
  }
}
