// Module ID: 786
// Function ID: 8808
// Dependencies: [74, 787]

// Module 786
import react_native from "react-native" /* 74 */;
import module_787 from "module_787" /* 787 */;

function extractBrush(str) {
  if (str === "none") {
    return null;
  } else if (str === "currentColor") {
    return closure_3;
  } else if (str === "context-fill") {
    return closure_4;
  } else if (str === "context-stroke") {
    return closure_5;
  } else {
    const match = typeof str === "string" && str.match(closure_2);
    if (match) {
      return { type: 1, brushRef: match[1] };
    } else {
      const processColorResult = react_native.processColor(module_787.convertPercentageColor(str));
      if (typeof processColorResult === "number") {
        return { type: 0, payload: processColorResult };
      } else {
        if (typeof processColorResult === "object") {
          if (processColorResult !== null) {
            return { type: 0, payload: processColorResult };
          }
        }
        const _console = console;
        const _String = String;
        const _HermesInternal = HermesInternal;
        console.warn("\"" + String(str) + "\" is not a valid color or brush");
        return null;
      }
    }
  }
}
const re2 = /^url\(#(.+)\)$/;
let closure_3 = { type: 2 };
let closure_4 = { type: 3 };
let closure_5 = { type: 4 };

export default extractBrush;
