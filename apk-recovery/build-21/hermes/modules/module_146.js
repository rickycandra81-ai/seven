// Module ID: 146
// Function ID: 1897
// Dependencies: [147, 114]
// Exports: onCaughtError, onRecoverableError, onUncaughtError

// Module 146
import module_147_mod from "module_147" /* 147 */;
import react from "react" /* 114 */;

let tmp3;
function getExtendedError(value, componentStack) {
  let syntheticError2;
  if (value instanceof Error) {
    syntheticError2 = value;
  } else if (typeof value === "string") {
    const SyntheticError2 = module_147.SyntheticError;
    const prototype2 = SyntheticError2.prototype;
    const self3 = this;
    const self4 = this;
    syntheticError2 = new SyntheticError2(value);
  } else {
    const SyntheticError = module_147.SyntheticError;
    const prototype = SyntheticError.prototype;
    const self = this;
    const self2 = this;
    syntheticError2 = new SyntheticError("Unspecified error");
  }
  try {
    syntheticError2.componentStack = componentStack.componentStack;
    syntheticError2.isComponentError = true;
    return syntheticError2;
  } catch (err) {
  }
}
let module_147 = module_147_mod;
if (!module_147) {
  tmp3 = { default: module_147 };
  const obj = { default: module_147 };
} else {
  tmp3 = module_147;
}
module_147 = tmp3;

export function onUncaughtError(value, componentStack) {
  const _default = module_147.default;
  _default.handleException(getExtendedError(value, componentStack), true);
}
export function onCaughtError(value, componentStack) {
  const _default = module_147.default;
  _default.handleException(getExtendedError(value, componentStack), false);
}
export function onRecoverableError(value, componentStack) {
  console.warn(getExtendedError(value, componentStack));
}
