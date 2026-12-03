// Module ID: 51
// Function ID: 1113
// Name: invariant
// Dependencies: []

// Module 51 (invariant)

export default function invariant(ActionSheetManager, str, arg2, arg3, arg4, arg5, arg6, arg7) {
  const tmp = ActionSheetManager;
  if (!tmp) {
    let error;
    if (str === undefined) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      error = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    } else {
      const items = [arg2, arg3, arg4, arg5, arg6, arg7];
      let c1 = 0;
      const _Error2 = Error;
      const prototype2 = Error.prototype;
      const self3 = this;
      const self4 = this;
      const error1 = new Error(str.replace(/%s/g, () => {
        let closure_1 = tmp + 1;
        return items[+closure_1];
      }));
      error = error1;
      error1.name = "Invariant Violation";
    }
    error.framesToPop = 1;
    throw error;
  }
};
