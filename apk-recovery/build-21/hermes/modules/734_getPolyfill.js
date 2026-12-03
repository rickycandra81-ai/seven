// Module ID: 734
// Function ID: 8390
// Name: getPolyfill
// Dependencies: [733]

// Module 734 (getPolyfill)
import isNaN from "isNaN" /* 733 */;


export default function getPolyfill() {
  if (Number.isNaN) {
    const _Number = Number;
    const _NaN = NaN;
    if (Number.isNaN(NaN)) {
      const _Number2 = Number;
      if (!Number.isNaN("a")) {
        const _Number3 = Number;
        return Number.isNaN;
      }
    }
  }
  return isNaN;
};
