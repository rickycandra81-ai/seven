// Module ID: 666
// Function ID: 8153
// Name: hasToStringTagShams
// Dependencies: [667]

// Module 666 (hasToStringTagShams)
import hasSymbols from "hasSymbols" /* 667 */;


export default function hasToStringTagShams() {
  let toStringTag = hasSymbols();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};
