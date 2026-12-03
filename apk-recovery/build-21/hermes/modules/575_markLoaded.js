// Module ID: 575
// Function ID: 6973
// Name: markLoaded
// Dependencies: [572]
// Exports: isLoadedNative, markLoaded, purgeCache, purgeFontFamilyFromCache

// Module 575 (markLoaded)
import module_572_mod from "module_572" /* 572 */;

let tmp4;
function isLoadedInCache(item) {
  return item in closure_2;
}
let module_572 = module_572_mod;
if (!module_572) {
  tmp4 = { default: module_572 };
  const obj2 = { default: module_572 };
} else {
  tmp4 = module_572;
}
module_572 = tmp4;
let closure_1 = {};
let closure_2 = {};

export const loadPromises = closure_1;
export function markLoaded(arg0) {
  closure_2[arg0] = true;
}
export { isLoadedInCache };
export function isLoadedNative(item) {
  if (isLoadedInCache(item)) {
    return true;
  } else {
    const _default = module_572.default;
    const loadedFonts = _default.getLoadedFonts();
    let length;
    if (loadedFonts != null) {
      length = loadedFonts.length;
    }
    if (length) {
      item = loadedFonts.forEach((item) => {
        closure_1_2[item] = true;
      });
      return item in closure_2;
    } else {
      return false;
    }
  }
}
export function purgeFontFamilyFromCache(arg0) {
  delete closure_2[arg0];
}
export function purgeCache() {
  closure_2 = {};
}
