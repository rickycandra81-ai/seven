// Module ID: 798
// Function ID: 8962
// Dependencies: [786, 797, 799]

// Module 798
import _mod786 from "module_786" /* 786 */;
import _mod797 from "module_797" /* 797 */;
import _mod799 from "module_799" /* 799 */;

function extractStroke(arg0, arg1, arr) {
  let stroke;
  let strokeDasharray;
  let strokeDashoffset;
  let strokeLinecap;
  let strokeLinejoin;
  let strokeMiterlimit;
  let strokeOpacity;
  let strokeWidth;
  let vectorEffect;
  ({ stroke, strokeOpacity, strokeLinecap, strokeLinejoin, strokeDasharray, strokeWidth, strokeDashoffset, strokeMiterlimit, vectorEffect } = arg1);
  if (stroke != null) {
    arr.push("stroke");
    arg0.stroke = module_786.default(stroke);
  }
  if (strokeWidth != null) {
    arr.push("strokeWidth");
    arg0.strokeWidth = strokeWidth;
  }
  if (strokeOpacity != null) {
    arr.push("strokeOpacity");
    arg0.strokeOpacity = module_797.default(strokeOpacity);
  }
  if (strokeDasharray != null) {
    arr.push("strokeDasharray");
    let defaultResult = null;
    if (strokeDasharray) {
      defaultResult = null;
      if (strokeDasharray !== "none") {
        defaultResult = module_799.default(strokeDasharray);
      }
    }
    let combined = defaultResult;
    if (combined) {
      combined = defaultResult;
      if (defaultResult.length % 2 === 1) {
        combined = defaultResult.concat(defaultResult);
      }
    }
    arg0.strokeDasharray = combined;
  }
  if (strokeDashoffset != null) {
    arr.push("strokeDashoffset");
    let tmp11 = null;
    if (strokeDasharray) {
      tmp11 = null;
      if (strokeDashoffset) {
        tmp11 = +strokeDashoffset || 0;
      }
    }
    arg0.strokeDashoffset = tmp11;
  }
  if (strokeLinecap != null) {
    arr.push("strokeLinecap");
    const num3 = strokeLinecap && closure_3[strokeLinecap] || 0;
    arg0.strokeLinecap = num3;
  }
  if (strokeLinejoin != null) {
    arr.push("strokeLinejoin");
    const num4 = strokeLinejoin && closure_4[strokeLinejoin] || 0;
    arg0.strokeLinejoin = num4;
  }
  if (strokeMiterlimit != null) {
    arr.push("strokeMiterlimit");
    let num5 = strokeMiterlimit;
    if (num5) {
      num5 = strokeMiterlimit;
      if (typeof strokeMiterlimit !== "number") {
        const _parseFloat = parseFloat;
        num5 = parseFloat(strokeMiterlimit);
      }
    }
    if (!num5) {
      num5 = 4;
    }
    arg0.strokeMiterlimit = num5;
  }
  if (vectorEffect != null) {
    const num6 = vectorEffect && closure_5[vectorEffect] || 0;
    arg0.vectorEffect = num6;
  }
}
const module_786 = _interopDefault(_mod786);
const module_797 = _interopDefault(_mod797);
const module_799 = _interopDefault(_mod799);
let closure_3 = { butt: 0, square: 2, round: 1 };
let closure_4 = { miter: 0, bevel: 2, round: 1 };
let closure_5 = { none: 0, default: 0, nonScalingStroke: 1, "non-scaling-stroke": 1, inherit: 2, uri: 3 };

export default extractStroke;
