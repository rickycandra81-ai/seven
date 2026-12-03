// Module ID: 725
// Function ID: 8334
// Name: getPolyfill
// Dependencies: [726]

// Module 725 (getPolyfill)
import is_mod from "is" /* 726 */;

let is = is_mod;

export default function getPolyfill() {
  if (typeof Object.is === "function") {
    const _Object = Object;
    is = Object.is;
  }
  return is;
};
