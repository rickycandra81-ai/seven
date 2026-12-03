// Module ID: 191
// Function ID: 2826
// Dependencies: [192, 239]

// Module 191
import _mod239 from "module_239" /* 239 */;
import module_192_mod from "module_192" /* 192 */;

const timestamp = Date.now();
let module_192 = module_192_mod;
module_192 = module_192.default();
const _default = _mod239.default;
const markPoint = _default.markPoint;
const currentTimestampResult = _default.currentTimestamp();
markPoint("initializeCore_start", currentTimestampResult - (Date.now() - timestamp));
_default.markPoint("initializeCore_end");
