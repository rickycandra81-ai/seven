// Module ID: 396
// Function ID: 5717
// Dependencies: [143, 301, 114, 117, 142, 144, 124, 88]

// Module 396
import _mod88 from "module_88" /* 88 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import _mod144 from "module_144" /* 144 */;
import renderElement from "module_143" /* 143 */;
import module_301 from "module_301" /* 301 */;
import react from "react" /* 114 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;
import module_124_mod from "module_124" /* 124 */;

let module_124;
let obj5;
let obj6;
const ConditionallyIgnoredEventHandlers = DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers;
const dispatchCommand = _mod144.dispatchCommand;
const obj4 = { uiViewClassName: "AndroidSwipeRefreshLayout", directEventTypes: { topRefresh: { registrationName: "onRefresh" } }, validAttributes: obj5 };
obj5 = { enabled: true, colors: obj6, progressBackgroundColor: { process: _mod88.default }, size: true, progressViewOffset: true, refreshing: true };
obj6 = { process: module_124 };
module_124 = module_124_mod;
if ("default" in module_124) {
  module_124 = module_124.default;
}
({ process: _mod88.default });
const merged = Object.assign(ConditionallyIgnoredEventHandlers({ onRefresh: true }));
let closure_2 = module_117.get("AndroidSwipeRefreshLayout", () => obj4);
let closure_3 = {
  setNativeRefreshing(nodeFromPublicInstance, arg1) {
    const items = [arg1];
    dispatchCommand(nodeFromPublicInstance, "setNativeRefreshing", items);
  }
};

export default closure_2;
export const __INTERNAL_VIEW_CONFIG = obj4;
export const Commands = closure_3;
