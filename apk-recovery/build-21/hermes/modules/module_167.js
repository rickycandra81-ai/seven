// Module ID: 167
// Function ID: 2050
// Dependencies: []
// Exports: getPlatformObjectClone, isPlatformObject

// Module 167
let closure_0 = Symbol("isPlatformObject");
let closure_1 = Symbol("clonePlatformObject");
function setPlatformObject(fn, clone) {
  if (typeof fn === "function") {
    fn.prototype[closure_0] = true;
    if (clone) {
      fn.prototype[closure_1] = clone.clone;
    }
  } else {
    fn[closure_0] = true;
    if (clone) {
      fn[closure_1] = clone.clone;
    }
  }
}

export { setPlatformObject };
export function isPlatformObject(arg0) {
  return closure_0 in arg0;
}
export function getPlatformObjectClone(arg0) {
  return arg0[closure_1];
}
