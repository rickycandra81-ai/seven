// Module ID: 398
// Function ID: 5727
// Dependencies: [143, 301, 114, 117, 142, 144, 88]

// Module 398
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
const obj4 = { uiViewClassName: "RCTRefreshControl", directEventTypes: { topRefresh: { registrationName: "onRefresh" } }, validAttributes: obj5 };
obj5 = { tintColor: { process: _mod88.default }, titleColor: { process: _mod88.default }, title: true, progressViewOffset: true, refreshing: true };
({ process: _mod88.default });
({ process: _mod88.default });
const merged = Object.assign(ConditionallyIgnoredEventHandlers({ onRefresh: true }));
let closure_2 = module_117.get("RCTRefreshControl", () => obj4);
let closure_3 = {
  setNativeRefreshing(nodeFromPublicInstance, arg1) {
    const items = [arg1];
    dispatchCommand(nodeFromPublicInstance, "setNativeRefreshing", items);
  }
};

export default closure_2;
export const __INTERNAL_VIEW_CONFIG = obj4;
export const Commands = closure_3;
