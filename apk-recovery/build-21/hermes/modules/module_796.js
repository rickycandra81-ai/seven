// Module ID: 796
// Function ID: 8955
// Dependencies: [786, 797, 74]

// Module 796
import react_native from "react-native" /* 74 */;
import _mod786 from "module_786" /* 786 */;
import _mod797 from "module_797" /* 797 */;

function extractFill(arg0, arg1, arr) {
  let fill;
  let fillOpacity;
  let fillRule;
  ({ fill, fillRule, fillOpacity } = arg1);
  if (fill != null) {
    arr.push("fill");
    if (!fill) {
      let defaultResult;
      if (typeof fill !== "number") {
        defaultResult = action;
      }
      arg0.fill = defaultResult;
    }
    defaultResult = module_786.default(fill);
  } else {
    arg0.fill = action;
  }
  if (fillOpacity != null) {
    arr.push("fillOpacity");
    arg0.fillOpacity = module_797.default(fillOpacity);
  }
  if (fillRule != null) {
    arr.push("fillRule");
    let num2 = 1;
    if (fillRule) {
      num2 = 1;
      if (closure_2[fillRule] === 0) {
        num2 = 0;
      }
    }
    arg0.fillRule = num2;
  }
}
const module_786 = _interopDefault(_mod786);
const module_797 = _interopDefault(_mod797);
let closure_2 = { evenodd: 0, nonzero: 1 };
const action = { type: 0, payload: react_native.processColor("black") };

export default extractFill;
