// Module ID: 528
// Function ID: 6738
// Dependencies: []
// Exports: createTurboModuleToExpoProxy

// Module 528

export function createTurboModuleToExpoProxy(TurboModuleRegistry, ExpoUpdates) {
  if (TurboModuleRegistry) {
    const obj = { __turboModule: TurboModuleRegistry, addListener: (arg0, arg1) => TurboModuleRegistry[arg0](arg1) };
    const _Object = Object;
    const _Object2 = Object;
    const keys = Object.keys(Object.getPrototypeOf(TurboModuleRegistry));
    const item = keys.forEach((item) => {
      obj[item] = TurboModuleRegistry[item];
    });
    if (TurboModuleRegistry.getConstants) {
      const constants = TurboModuleRegistry.getConstants();
      const _Object3 = Object;
      const keys1 = Object.keys(constants);
      const item1 = keys1.forEach((item) => {
        obj[item] = constants[item];
      });
    }
    return obj;
  } else {
    return null;
  }
}
