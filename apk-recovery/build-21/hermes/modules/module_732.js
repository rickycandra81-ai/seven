// Module ID: 732
// Function ID: 8387
// Dependencies: [711, 730, 733, 734, 735]

// Module 732
import callBind from "callBind" /* 711 */;
import defineProperties from "defineProperties" /* 730 */;
import isNaN from "isNaN" /* 733 */;
import getPolyfill from "getPolyfill" /* 734 */;
import shimNumberIsNaN from "shimNumberIsNaN" /* 735 */;

const _moduleResult = callBind(getPolyfill(), Number);
defineProperties(_moduleResult, { getPolyfill, implementation: isNaN, shim: shimNumberIsNaN });

export default _moduleResult;
