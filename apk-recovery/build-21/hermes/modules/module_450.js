// Module ID: 450
// Function ID: 6178
// Dependencies: [301, 117, 142]

// Module 450
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import module_301 from "module_301" /* 301 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;

let obj4;
const obj3 = { uiViewClassName: "RCTModalHostView", directEventTypes: { topRequestClose: { registrationName: "onRequestClose" }, topShow: { registrationName: "onShow" }, topDismiss: { registrationName: "onDismiss" }, topOrientationChange: { registrationName: "onOrientationChange" } }, validAttributes: obj4 };
obj4 = { animationType: true, presentationStyle: true, transparent: true, statusBarTranslucent: true, navigationBarTranslucent: true, hardwareAccelerated: true, visible: true, animated: true, allowSwipeDismissal: true, supportedOrientations: true, identifier: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onRequestClose: true, onShow: true, onDismiss: true, onOrientationChange: true }));
let closure_1 = module_117.get("RCTModalHostView", () => obj3);

export default closure_1;
export const __INTERNAL_VIEW_CONFIG = obj3;
