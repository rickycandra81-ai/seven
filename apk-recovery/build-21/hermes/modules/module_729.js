// Module ID: 729
// Function ID: 8379
// Dependencies: [730, 711, 726, 725, 731]

// Module 729
import defineProperties from "defineProperties" /* 730 */;
import callBind from "callBind" /* 711 */;
import is from "is" /* 726 */;
import getPolyfill from "getPolyfill" /* 725 */;
import shimObjectIs from "shimObjectIs" /* 731 */;

const _module1Result = callBind(getPolyfill(), Object);
defineProperties(_module1Result, { getPolyfill, implementation: is, shim: shimObjectIs });

export default _module1Result;
