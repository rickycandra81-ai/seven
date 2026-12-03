// Module ID: 162
// Function ID: 2016
// Dependencies: [147]

// Module 162
import module_147_mod from "module_147" /* 147 */;

let tmp4;
let module_147 = module_147_mod;
if (!module_147) {
  tmp4 = { default: module_147 };
  const obj2 = { default: module_147 };
} else {
  tmp4 = module_147;
}
module_147 = tmp4;
let closure_2 = {
  showErrorDialog(error) {
    let syntheticError2;
    error = error.error;
    const componentStack = error.componentStack;
    if (error instanceof Error) {
      syntheticError2 = error;
    } else if (typeof error === "string") {
      const SyntheticError2 = module_147.SyntheticError;
      const prototype2 = SyntheticError2.prototype;
      const self3 = this;
      const self4 = this;
      syntheticError2 = new SyntheticError2(error);
    } else {
      const SyntheticError = module_147.SyntheticError;
      const prototype = SyntheticError.prototype;
      const self = this;
      const self2 = this;
      syntheticError2 = new SyntheticError("Unspecified error");
    }
    try {
      syntheticError2.componentStack = componentStack;
      syntheticError2.isComponentError = true;
      const _default = module_147.default;
      _default.handleException(syntheticError2, false);
      return false;
    } catch (err) {
    }
  }
};

export default closure_2;
