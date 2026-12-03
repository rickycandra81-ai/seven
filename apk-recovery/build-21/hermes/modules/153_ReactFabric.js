// Module ID: 153
// Function ID: 1946
// Name: ReactFabric
// Dependencies: [154, 189]

// Module 153 (ReactFabric)
import get_BatchedBridge from "get BatchedBridge" /* 154 */;
import module_189 from "module_189" /* 189 */;

global.RN$stopSurface = module_189.stopSurface;
if (global.RN$Bridgeless !== true) {
  const BatchedBridge = get_BatchedBridge.BatchedBridge;
  const result = BatchedBridge.registerCallableModule("ReactFabric", module_189);
}

export default module_189;
