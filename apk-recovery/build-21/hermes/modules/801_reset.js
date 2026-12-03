// Module ID: 801
// Function ID: 8979
// Name: reset
// Dependencies: []
// Exports: appendTransform, reset, toArray

// Module 801 (reset)
function append(arg0, arg1, arg2, arg3, arg4, arg5) {
  let closure_6;
  let closure_7;
  const tmp = arg0 !== 1 || arg1 !== 0 || arg2 !== 0 || arg3 !== 1;
  const tmp3 = c8;
  if (tmp3) {
    c8 = false;
    let closure_2 = arg0;
    let closure_3 = arg1;
    let closure_4 = arg2;
    let closure_5 = arg3;
    closure_6 = arg4;
    closure_7 = arg5;
  } else {
    if (tmp) {
      closure_2 = tmp4 * arg0 + tmp6 * arg1;
      closure_3 = tmp5 * arg0 + tmp7 * arg1;
      closure_4 = tmp4 * arg2 + tmp6 * arg3;
      closure_5 = tmp5 * arg2 + tmp7 * arg3;
    }
    if (arg4 !== 0 || arg5 !== 0) {
      closure_6 = tmp4 * arg4 + tmp6 * arg5 + closure_6;
      closure_7 = tmp5 * arg4 + tmp7 * arg5 + closure_7;
    }
  }
}
let closure_0 = Math.PI / 180;
let closure_1 = [1, 0, 0, 1, 0, 0];
let c2 = 1;
let c3 = 0;
let c4 = 0;
let c5 = 1;
let c6 = 0;
let c7 = 0;
let c8 = true;

export const identity = closure_1;
export function reset() {
  const tmp = c8;
  if (!tmp) {
    c5 = 1;
    c2 = 1;
    c7 = 0;
    c6 = 0;
    c4 = 0;
    c3 = 0;
    c8 = true;
  }
}
export function toArray() {
  const tmp = c8;
  if (tmp) {
    return closure_1;
  } else {
    const items = [c2, c3, c4, c5, c6, c7];
    return items;
  }
}
export { append };
export function appendTransform(arg0, arg1, scaleX, scaleY, rotation, skewX, skewY, originX, originY) {
  let num2 = 1;
  let num3 = 0;
  if (rotation % 360) {
    const result = rotation * closure_0;
    const _Math = Math;
    num2 = Math.cos(result);
    const _Math2 = Math;
    num3 = Math.sin(result);
  }
  const result1 = num2 * scaleX;
  const result2 = num3 * scaleX;
  const result3 = -num3 * scaleY;
  const result4 = num2 * scaleY;
  if (!skewX) {
    if (!skewY) {
      append(result1, result2, result3, result4, arg0, arg1);
    }
    if (originX) {
      closure_6 = closure_6 - (originX * c2 + originY * c4);
      closure_7 = closure_7 - (originX * c3 + originY * c5);
      c8 = false;
    }
  }
  const tanResult = Math.tan(skewY * closure_0);
  const tanResult1 = Math.tan(skewX * closure_0);
  append(result1 + tanResult1 * result2, tanResult * result1 + result2, result3 + tanResult1 * result4, tanResult * result3 + result4, arg0, arg1);
}
