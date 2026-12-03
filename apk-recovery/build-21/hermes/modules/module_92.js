// Module ID: 92
// Function ID: 1498
// Dependencies: [93, 94]

// Module 92
import _mod94 from "module_94" /* 94 */;
import normalizeColor_mod from "normalizeColor" /* 93 */;

let normalizeColor = normalizeColor_mod;
if (!normalizeColor) {
  const tmp4 = { default: normalizeColor };
  const obj2 = { default: normalizeColor };
}
normalizeColor = function normalizeColor(arg0) {
  if (typeof arg0 === "object") {
    if (arg0 != null) {
      const normalizeColorObjectResult = _mod94.normalizeColorObject(arg0);
      if (normalizeColorObjectResult != null) {
        return normalizeColorObjectResult;
      }
    }
  }
  return normalizeColor.default(arg0);
};

export default normalizeColor;
