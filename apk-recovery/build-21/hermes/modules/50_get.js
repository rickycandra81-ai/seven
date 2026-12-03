// Module ID: 50
// Function ID: 1109
// Name: get
// Dependencies: [51, 52]
// Exports: get, getEnforcing

// Module 50 (get)
import _mod52 from "module_52" /* 52 */;
import invariant_mod from "invariant" /* 51 */;

let tmp3;
function requireModule(StatusBarManager) {
  if (__turboModuleProxy != null) {
    const tmp2 = __turboModuleProxy(StatusBarManager);
    if (tmp2 != null) {
      return tmp2;
    }
  }
  if (global.RN$Bridgeless === true) {
    return null;
  }
  return closure_2[StatusBarManager] != null ? closure_2[StatusBarManager] : undefined;
}
let invariant = invariant_mod;
if (!invariant) {
  tmp3 = { default: invariant };
  const obj = { default: invariant };
} else {
  tmp3 = invariant;
}
invariant = tmp3;
let closure_2 = _mod52.default;
const __turboModuleProxy = global.__turboModuleProxy;

export function get(StatusBarManager) {
  return requireModule(StatusBarManager);
}
export function getEnforcing(StatusBarManager) {
  const tmp = requireModule(StatusBarManager);
  const tmp2 = tmp != null;
  invariant.default(tmp2, `${"TurboModuleRegistry.getEnforcing(...): '" + StatusBarManager + "' could not be found. "}Verify that a module by this name is registered in the native binary.`);
  return tmp;
}
