// Module ID: 143
// Function ID: 1876
// Dependencies: [144]

// Module 143
import _mod144 from "module_144" /* 144 */;

const dispatchCommand = _mod144.dispatchCommand;
function codegenNativeCommands(supportedCommands) {
  const obj = {};
  supportedCommands = supportedCommands.supportedCommands;
  const item = supportedCommands.forEach((item) => {
    let closure_0 = item;
    closure_0[item] = function(arg0) {
      let num2;
      const length = arguments.length;
      const _Array = Array;
      let num = 0;
      if (length > 1) {
        num = length - 1;
      }
      const _Array1 = new _Array(num);
      for (let num2 = 1; num2 < length; num2 = num2 + 1) {
        _Array1[num2 - 1] = arguments[num2];
      }
      obj(arg0, closure_0, _Array1);
    };
  });
  return obj;
}

export default codegenNativeCommands;
