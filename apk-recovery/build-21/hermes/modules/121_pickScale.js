// Module ID: 121
// Function ID: 1741
// Name: pickScale
// Dependencies: [101]
// Exports: getUrlCacheBreaker, pickScale, setUrlCacheBreaker

// Module 121 (pickScale)
import module_101_mod from "module_101" /* 101 */;

let tmp3;
let module_101 = module_101_mod;
if (!module_101) {
  tmp3 = { default: module_101 };
  const obj = { default: module_101 };
} else {
  tmp3 = module_101;
}
module_101 = tmp3;

export function pickScale(scales, PixelRatio) {
  let value = PixelRatio;
  if (PixelRatio == null) {
    const _default = module_101.default;
    value = _default.get();
  }
  let num = 0;
  if (0 < scales.length) {
    while (scales[num] < value) {
      num = num + 1;
    }
    return scales[num];
  }
  return scales[scales.length - 1] || 1;
}
export function setUrlCacheBreaker(arg0) {
  let closure_1 = arg0;
}
export function getUrlCacheBreaker() {
  if (closure_1 == null) {
    return "";
  } else {
    return closure_1;
  }
}
