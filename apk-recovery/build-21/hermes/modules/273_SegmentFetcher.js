// Module ID: 273
// Function ID: 3768
// Name: SegmentFetcher
// Dependencies: [274]

// Module 273 (SegmentFetcher)
const require = globalThis.__r;
let _require;

global.__fetchSegment = function __fetchSegment(arg0, arg1, arg2) {
  let closure_0;
  _require = arg2;
  const _default = require("module_274").default;
  const segment = _default.fetchSegment(arg0, arg1, function(message) {
    const tmp = message;
    if (tmp) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error(message.message);
      error.code = message.code;
      closure_0(error);
    } else {
      closure_0(null);
    }
  });
};
