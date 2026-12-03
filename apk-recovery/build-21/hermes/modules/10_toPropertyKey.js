// Module ID: 10
// Function ID: 665
// Name: toPropertyKey
// Dependencies: [11, 12]

// Module 10 (toPropertyKey)
import _typeof from "_typeof" /* 11 */;
import toPrimitive from "toPrimitive" /* 12 */;

let closure_0 = _typeof.default;

export default function toPropertyKey(key) {
  const tmp = toPrimitive(key, "string");
  let text = tmp;
  if ("symbol" != closure_0(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
