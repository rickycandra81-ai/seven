// Module ID: 586
// Function ID: 7057
// Dependencies: [301, 117, 142]

// Module 586
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import module_301 from "module_301" /* 301 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;

let obj4;
const obj3 = { uiViewClassName: "RNCSafeAreaProvider", directEventTypes: { topInsetsChange: { registrationName: "onInsetsChange" } }, validAttributes: obj4 };
obj4 = {};
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onInsetsChange: true }));
let closure_1 = module_117.get("RNCSafeAreaProvider", () => obj3);

export default closure_1;
export const __INTERNAL_VIEW_CONFIG = obj3;
