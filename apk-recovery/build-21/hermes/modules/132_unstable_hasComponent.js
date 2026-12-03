// Module ID: 132
// Function ID: 1816
// Name: unstable_hasComponent
// Dependencies: []
// Exports: unstable_hasComponent

// Module 132 (unstable_hasComponent)
const map = new Map();

export function unstable_hasComponent(unstable_hasComponent) {
  let value = map.get(unstable_hasComponent);
  if (value == null) {
    if (global.__nativeComponentRegistry__hasComponent) {
      const result = global.__nativeComponentRegistry__hasComponent(unstable_hasComponent);
      const result1 = map.set(unstable_hasComponent, result);
      value = result;
    } else {
      const _HermesInternal = HermesInternal;
      throw "unstable_hasComponent('" + unstable_hasComponent + "'): Global function is not registered";
    }
  }
  return value;
}
