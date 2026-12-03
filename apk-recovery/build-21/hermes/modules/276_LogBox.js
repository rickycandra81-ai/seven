// Module ID: 276
// Function ID: 3780
// Name: LogBox
// Dependencies: [156, 277]

// Module 276 (LogBox)
import _mod277 from "module_277" /* 277 */;
import module_156 from "module_156" /* 156 */;

let obj2;
if (!module_156) {
  obj2 = { default: module_156 };
  const obj3 = { default: module_156 };
} else {
  obj2 = module_156;
}
const module_277 = _interopNamespace(_mod277);
module_277.registerComponent("LogBox", () => (function NoOp() {
  return null;
}));
global.RN$AppRegistry = module_277;
global.RN$SurfaceRegistry = { renderSurface: module_277.runApplication, setSurfaceProps: module_277.setSurfaceProps };
obj2.default("AppRegistry", module_277);

export const AppRegistry = module_277;
