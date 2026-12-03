// Module ID: 337
// Function ID: 4880
// Dependencies: []

// Module 337
function A(arg0, arg1) {
  return 1 - 3 * arg1 + 3 * arg0;
}
function B(arg0, arg1) {
  return 3 * arg1 - 6 * arg0;
}
function C(arg0) {
  return 3 * arg0;
}
function calcBezier(diff, arg1, arg2) {
  const result = A(arg1, arg2) * diff;
  const result1 = (result + B(arg1, arg2)) * diff;
  return (result1 + C(arg1)) * diff;
}
function getSlope(diff, arg1, arg2) {
  const result = 3 * A(arg1, arg2) * diff * diff;
  const result1 = 2 * B(arg1, arg2) * diff;
  return result + result1 + C(arg1);
}
function binarySubdivide(arg0, arg1, arg2, arg3, arg4) {
  let sum;
  let tmp = arg1;
  let tmp2 = arg2;
  let num = 0;
  while (true) {
    sum = tmp + (tmp2 - tmp) / 2;
    let diff = calcBezier(sum, arg3, arg4) - arg0;
    let tmp7 = tmp;
    let tmp9 = sum;
    if (diff <= 0) {
      tmp7 = sum;
      tmp9 = tmp2;
    }
    let _Math = Math;
    if (Math.abs(diff) <= c2) {
      break;
    } else {
      num = num + 1;
      tmp = tmp7;
      tmp2 = tmp9;
      if (num >= c3) {
        break;
      }
    }
  }
  return sum;
}
function newtonRaphsonIterate(arg0, diff, arg2, arg3) {
  let num = 0;
  let tmp2 = diff;
  if (0 < c0) {
    const tmp4 = getSlope(diff, arg2, arg3);
    while (tmp4 !== 0) {
      diff = diff - (calcBezier(diff, arg2, arg3) - arg0) / tmp4;
      num = num + 1;
      tmp2 = diff;
    }
    return diff;
  }
  return tmp2;
}
function bezier(arg0, arg1, arg2, arg3) {
  let float32Array;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let closure_2 = arg2;
  let closure_3 = arg3;
  function getTForX(arg0) {
    let num = 0;
    let num2 = 1;
    let num3 = 0;
    let num4 = 1;
    if (float32Array[1] <= arg0) {
      const sum = num + getTForX;
      const sum1 = num2 + 1;
      num3 = sum;
      num4 = sum1;
      while (sum1 !== 10) {
        num = sum;
        num2 = sum1;
        num3 = sum;
        num4 = sum1;
        if (float32Array[sum1] > arg0) {
          break;
        }
      }
    }
    const diff = num4 - 1;
    const sum2 = num3 + (arg0 - float32Array[diff]) / (float32Array[diff + 1] - float32Array[diff]) * getTForX;
    const tmp7 = getSlope(sum2, closure_0, closure_2);
    if (tmp7 >= closure_1) {
      return newtonRaphsonIterate(arg0, sum2, closure_0, closure_2);
    } else if (tmp7 === 0) {
      return sum2;
    } else {
      return binarySubdivide(arg0, num3, num3 + getTForX, closure_0, closure_2);
    }
  }
  if (arg0 >= 0) {
    let num = 1;
    if (arg0 <= 1) {
      if (arg2 >= 0) {
        if (arg2 <= 1) {
          if (closure_6) {
            const _Float32Array = Float32Array;
            const prototype2 = Float32Array.prototype;
            const self3 = this;
            const self4 = this;
            float32Array = new Float32Array(float32Array);
          } else {
            const _Array = Array;
            let tmp4 = float32Array;
            const self = this;
            const self2 = this;
            float32Array = new Array(float32Array);
          }
          if (arg0 !== arg1) {
            let tmp7 = float32Array;
            let num2 = 0;
            if (0 < float32Array) {
              do {
                float32Array[num2] = calcBezier(num2 * getTForX, arg0, arg2);
                num2 = num2 + 1;
              } while (num2 < float32Array);
            }
          }
          return function BezierEasing(arg0) {
            if (closure_0 === closure_1) {
              if (closure_2 === closure_3) {
                return arg0;
              }
            }
            if (arg0 === 0) {
              return 0;
            } else if (arg0 === 1) {
              return 1;
            } else {
              return calcBezier(getTForX(arg0), closure_1, closure_3);
            }
          };
        }
      }
    }
  }
  const error = new Error("bezier x values must be in [0, 1] range");
  throw error;
}
let c0 = 4;
let c1 = 0.001;
let c2 = 0.0000001;
let c3 = 10;
let c4 = 11;
let c5 = 0.1;
let closure_6 = typeof Float32Array === "function";

export default bezier;
