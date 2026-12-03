// Module ID: 821
// Function ID: 9193
// Name: RNSVGImage
// Dependencies: [301, 117, 142, 88, 119]

// Module 821 (RNSVGImage)
import _mod88 from "module_88" /* 88 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;
import module_301 from "module_301" /* 301 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;
import module_119_mod from "module_119" /* 119 */;

let module_119;
let obj4;
let obj5;
let size;
const obj3 = { uiViewClassName: "RNSVGImage", directEventTypes: { topLoad: { registrationName: "onLoad" } }, validAttributes: size };
size = { name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, color: obj4, fill: true, fillOpacity: true, fillRule: true, stroke: true, strokeOpacity: true, strokeWidth: true, strokeLinecap: true, strokeLinejoin: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, vectorEffect: true, propList: true, filter: true, x: true, y: true, width: true, height: true, src: obj5, align: true, meetOrSlice: true };
obj4 = { process: _mod88.default };
const ConditionallyIgnoredEventHandlers = DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers;
obj5 = { process: module_119 };
module_119 = module_119_mod;
if ("default" in module_119) {
  module_119 = module_119.default;
}
const merged = Object.assign(ConditionallyIgnoredEventHandlers({ onLoad: true }));
let closure_1 = module_117.get("RNSVGImage", () => obj3);

export default closure_1;
export const __INTERNAL_VIEW_CONFIG = obj3;
