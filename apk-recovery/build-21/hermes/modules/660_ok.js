// Module ID: 660
// Function ID: 7967
// Name: ok
// Dependencies: [661]
// Exports: computeNextBackoffInterval

// Module 660 (ok)
import ok2 from "ok" /* 661 */;

let tmp = this && this.__importDefault || ((__esModule) => {
  let tmp2;
  const tmp = __esModule;
  if (!tmp) {
    tmp2 = { default: __esModule };
    const obj = { default: __esModule };
  } else {
    tmp2 = __esModule;
  }
  return tmp2;
});
const ok = tmp(ok2);

export function computeNextBackoffInterval(arg0, arg1) {
  if (arguments.length > 2) {
    let obj;
    if (arguments[2] !== undefined) {
      obj = arguments[2];
    }
    const multiplier = obj.multiplier;
    let num = 1.5;
    if (multiplier !== undefined) {
      num = multiplier;
    }
    const randomizationFactor = obj.randomizationFactor;
    let num2 = 0.25;
    if (randomizationFactor !== undefined) {
      num2 = randomizationFactor;
    }
    let minBackoff = obj.minBackoff;
    if (minBackoff === undefined) {
      minBackoff = arg0;
    }
    let _Infinity = obj.maxBackoff;
    if (_Infinity === undefined) {
      _Infinity = Infinity;
    }
    ok.default(arg0 > 0, "The initial backoff interval must be positive");
    ok.default(arg1 >= 0, "The previous retry count must not be negative");
    ok.default(num >= 1, "The backoff multiplier must be greater than or equal to 1");
    let tmp9 = 0 <= num2;
    const _default = ok.default;
    if (tmp9) {
      tmp9 = num2 <= 1;
    }
    _default(tmp9, "The randomization factor must be between 0 and 1, inclusive");
    ok.default(minBackoff >= 0, "The minimum backoff interval must be positive");
    const _Math = Math;
    const result = arg0 * num ** arg1;
    const diff = 1 - num2;
    const result1 = 2 * num2;
    const _Math2 = Math;
    const _Math3 = Math;
    return Math.min(Math.max(result * (diff + result1 * Math.random()), minBackoff), _Infinity);
  }
  obj = {};
}
