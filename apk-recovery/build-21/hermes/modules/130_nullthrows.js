// Module ID: 130
// Function ID: 1780
// Name: nullthrows
// Dependencies: []

// Module 130 (nullthrows)
function nullthrows(getDefaultEventTypes, arg1) {
  let text = arg1;
  if (getDefaultEventTypes != null) {
    return getDefaultEventTypes;
  } else {
    const _Error = Error;
    if (text === undefined) {
      text = `Got unexpected ${getDefaultEventTypes}`;
    }
    const prototype = _Error.prototype;
    const self = this;
    const self2 = this;
    const _Error1 = new _Error(text);
    _Error1.framesToPop = 1;
    throw _Error1;
  }
}
module.exports.default = nullthrows;

export default nullthrows;
