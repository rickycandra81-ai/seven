// Module ID: 538
// Function ID: 6767
// Dependencies: [539, 540]

// Module 538
import _mod540 from "module_540" /* 540 */;
import module_539_mod from "module_539" /* 539 */;

let tmp4;
let module_539 = module_539_mod;
if (!module_539) {
  tmp4 = { default: module_539 };
  const obj2 = { default: module_539 };
} else {
  tmp4 = module_539;
}
module_539 = tmp4;
const obj3 = {
  v4: function uuidv4() {
    let uuidv4;
    if (globalThis != null) {
      if (expo != null) {
        uuidv4 = expo.uuidv4;
      }
    }
    if (uuidv4) {
      return uuidv4();
    } else {
      const _Error = Error;
      throw Error("Native UUID version 4 generator implementation wasn't found in `expo-modules-core`");
    }
  },
  v5: function uuidv5(arg0, defaultResult) {
    if (Array.isArray(defaultResult)) {
      if (defaultResult.length === 16) {
        defaultResult = module_539.default(defaultResult);
      }
    }
    if (Array.isArray(defaultResult)) {
      const _Error2 = Error;
      const self = this;
      const self2 = this;
      const error = new Error("`namespace` must be a valid UUID string or an Array of 16 byte values");
      throw error;
    } else {
      let uuidv5;
      if (globalThis != null) {
        if (expo != null) {
          uuidv5 = expo.uuidv5;
        }
      }
      if (uuidv5) {
        return uuidv5(arg0, defaultResult);
      } else {
        const _Error = Error;
        throw Error("Native UUID type 5 generator implementation wasn't found in `expo-modules-core`");
      }
    }
  },
  namespace: _mod540.Uuidv5Namespace
};

export default obj3;
