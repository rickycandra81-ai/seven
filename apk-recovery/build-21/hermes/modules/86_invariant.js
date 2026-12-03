// Module ID: 86
// Function ID: 1460
// Name: invariant
// Dependencies: [51]

// Module 86 (invariant)
import invariant from "invariant" /* 51 */;

function processAspectRatio(str) {
  if (typeof str === "number") {
    return str;
  } else if (typeof str === "string") {
    const parts = str.split("/");
    const mapped = parts.map((item) => item.trim());
    if (!mapped.includes("auto")) {
      if (!mapped.some((item) => Number.isNaN(Number(item)))) {
        if (mapped.length === 2) {
          const _Number2 = Number;
          const _Number3 = Number;
          const NumberResult = Number(mapped[0]);
          return NumberResult / Number(mapped[1]);
        } else {
          const _Number = Number;
          return Number(mapped[0]);
        }
      }
    }
  }
}

export default processAspectRatio;
