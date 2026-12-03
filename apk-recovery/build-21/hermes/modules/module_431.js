// Module ID: 431
// Function ID: 6022
// Dependencies: [143, 301, 114, 117, 142, 144, 88]

// Module 431
import _mod88 from "module_88" /* 88 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import _mod144 from "module_144" /* 144 */;
import renderElement from "module_143" /* 143 */;
import module_301 from "module_301" /* 301 */;
import react from "react" /* 114 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;

let obj5;
const ConditionallyIgnoredEventHandlers = DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers;
const dispatchCommand = _mod144.dispatchCommand;
const obj4 = { uiViewClassName: "AndroidDrawerLayout", directEventTypes: { topDrawerSlide: { registrationName: "onDrawerSlide" }, topDrawerStateChanged: { registrationName: "onDrawerStateChanged" }, topDrawerOpen: { registrationName: "onDrawerOpen" }, topDrawerClose: { registrationName: "onDrawerClose" } }, validAttributes: obj5 };
obj5 = { keyboardDismissMode: true, drawerBackgroundColor: { process: _mod88.default }, drawerPosition: true, drawerWidth: true, drawerLockMode: true, statusBarBackgroundColor: { process: _mod88.default } };
({ process: _mod88.default });
({ process: _mod88.default });
const merged = Object.assign(ConditionallyIgnoredEventHandlers({ onDrawerSlide: true, onDrawerStateChanged: true, onDrawerOpen: true, onDrawerClose: true }));
let closure_2 = module_117.get("AndroidDrawerLayout", () => obj4);
let closure_3 = {
  openDrawer(nodeFromPublicInstance) {
    dispatchCommand(nodeFromPublicInstance, "openDrawer", []);
  },
  closeDrawer(nodeFromPublicInstance) {
    dispatchCommand(nodeFromPublicInstance, "closeDrawer", []);
  }
};

export default closure_2;
export const __INTERNAL_VIEW_CONFIG = obj4;
export const Commands = closure_3;
