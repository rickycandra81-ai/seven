// Module ID: 243
// Function ID: 3398
// Dependencies: [237, 244, 245]

// Module 243
import _mod237 from "module_237" /* 237 */;
import _mod244 from "module_244" /* 244 */;
import _mod245 from "module_245" /* 245 */;

let closure_0 = _mod237.default;
let closure_1 = _mod244.default;
let closure_2 = _mod245.default;
function convertRequestBody(string) {
  if (typeof string === "string") {
    return { string };
  } else if (string instanceof closure_0) {
    return { blob: string.data };
  } else if (string instanceof closure_2) {
    const obj4 = { formData: string.getParts() };
    return obj4;
  } else {
    const _ArrayBuffer = ArrayBuffer;
    if (!(string instanceof ArrayBuffer)) {
      const _ArrayBuffer2 = ArrayBuffer;
      if (!ArrayBuffer.isView(string)) {
        return string;
      }
    }
    const obj = { base64: closure_1(string) };
    return obj;
  }
}

export default convertRequestBody;
