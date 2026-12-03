// Module ID: 316
// Function ID: 4508
// Dependencies: [139, 128, 303]

// Module 316
import _mod128 from "module_128" /* 128 */;
import _mod303 from "module_303" /* 303 */;
import module_139 from "module_139" /* 139 */;

let get_BatchedBridge;

const module_128 = _interopDefault(_mod128);
get_BatchedBridge = _interopDefault(_mod303);
let closure_1 = { validAttributes: { isHighlighted: true, isPressable: true, numberOfLines: true, ellipsizeMode: true, allowFontScaling: true, dynamicTypeRamp: true, maxFontSizeMultiplier: true, disabled: true, selectable: true, selectionColor: true, adjustsFontSizeToFit: true, minimumFontScale: true, textBreakStrategy: true, onTextLayout: true, dataDetectorType: true, android_hyphenationFrequency: true, lineBreakStrategyIOS: true }, directEventTypes: { topTextLayout: { registrationName: "onTextLayout" } }, uiViewClassName: "RCTText" };
let closure_2 = { validAttributes: { isHighlighted: true, isPressable: true, maxFontSizeMultiplier: true }, uiViewClassName: "RCTVirtualText" };
get_BatchedBridge.default("RCTText", () => module_139.createViewConfig(closure_1));
if (global.RN$Bridgeless) {
  get_BatchedBridge.default("RCTVirtualText", () => module_139.createViewConfig(closure_2));
}

export const NativeText = closure_3;
export const NativeVirtualText = closure_4;
