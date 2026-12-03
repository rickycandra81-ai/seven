// Module ID: 805
// Function ID: 9104
// Name: warnOnce
// Dependencies: [806]
// Exports: pickNotNil

// Module 805 (warnOnce)
import warnOnce_mod from "warnOnce" /* 806 */;

let tmp6;
let warnOnce = warnOnce_mod;
if (!warnOnce) {
  tmp6 = { default: warnOnce };
  const obj4 = { default: warnOnce };
} else {
  tmp6 = warnOnce;
}
warnOnce = tmp6;
const re1 = /#([^)]+)'?\)?$/;
function getRandomNumber() {
  const random = Math.random();
  const floor2 = Math.floor;
  const random1 = Math.random();
  return floor(random * floor2(random1 * Date.now()));
}
function warnUnimplementedFilter() {
  warnOnce.default(true, "Some of the used filters are not yet supported on native platforms. Please check the USAGE.md for more info. Not implemented filters:\n", JSON.stringify(["FeComponentTransfer", "FeConvolveMatrix", "FeDiffuseLighting", "FeDisplacementMap", "FeFuncA", "FeFuncB", "FeFuncG", "FeFuncR", "FeImage", "FeMorphology", "FePointLight", "FeSpecularLighting", "FeSpotLight", "FeTile", "FeTurbulence"], null, 2));
}

export function pickNotNil(arr) {
  const obj = {};
  for (const key10008 in arr) {
    let _Object = Object;
    if (!hasOwnProperty.call(arr, key10008)) {
      continue;
    } else {
      let tmp = arr[key10008];
      if (tmp === undefined) {
        continue;
      } else {
        if (tmp === null) {
          continue;
        } else {
          obj[key10008] = tmp;
          continue;
        }
        continue;
      }
      continue;
    }
    continue;
  }
  return obj;
}
export const idPattern = closure_1;
export { getRandomNumber };
export { warnUnimplementedFilter };
