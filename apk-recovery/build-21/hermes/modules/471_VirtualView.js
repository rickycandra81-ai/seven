// Module ID: 471
// Function ID: 6359
// Name: VirtualView
// Dependencies: [301, 117, 142]

// Module 471 (VirtualView)
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import module_301 from "module_301" /* 301 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;

let obj4;
const obj3 = { uiViewClassName: "VirtualView", directEventTypes: { topModeChange: { registrationName: "onModeChange" } }, validAttributes: obj4 };
obj4 = { initialHidden: true, renderState: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onModeChange: true }));
let closure_1 = module_117.get("VirtualView", () => obj3);

export default closure_1;
export const __INTERNAL_VIEW_CONFIG = obj3;
