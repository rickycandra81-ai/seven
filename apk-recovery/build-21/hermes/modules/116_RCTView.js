// Module ID: 116
// Function ID: 1688
// Name: RCTView
// Dependencies: [117, 143]

// Module 116 (RCTView)
import unstable_hasStaticViewConfig from "unstable_hasStaticViewConfig" /* 117 */;
import renderElement from "module_143" /* 143 */;

let obj4;
const module_117 = _interopNamespace(unstable_hasStaticViewConfig);
if (!renderElement) {
  obj4 = { default: renderElement };
  const obj5 = { default: renderElement };
} else {
  obj4 = renderElement;
}
const value = module_117.get("RCTView", () => ({ uiViewClassName: "RCTView" }));
let closure_0 = obj4.default({ supportedCommands: ["hotspotUpdate", "setPressed"] });

export default closure_1;
export const Commands = closure_0;
