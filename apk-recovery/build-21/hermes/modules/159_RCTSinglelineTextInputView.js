// Module ID: 159
// Function ID: 2001
// Name: RCTSinglelineTextInputView
// Dependencies: [117, 143, 160]

// Module 159 (RCTSinglelineTextInputView)
import unstable_hasStaticViewConfig from "unstable_hasStaticViewConfig" /* 117 */;
import _mod143 from "module_143" /* 143 */;
import _mod160 from "module_160" /* 160 */;

const module_117 = _interopNamespace(unstable_hasStaticViewConfig);
const renderElement = _interopDefault(_mod143);
const module_160 = _interopDefault(_mod160);
let closure_0 = renderElement.default({ supportedCommands: ["focus", "blur", "setTextAndSelection"] });
const obj5 = { uiViewClassName: "RCTSinglelineTextInputView" };
const merged = Object.assign(module_160.default);
let closure_2 = module_117.get("RCTSinglelineTextInputView", () => obj5);

export default closure_2;
export const Commands = closure_0;
export const __INTERNAL_VIEW_CONFIG = obj5;
