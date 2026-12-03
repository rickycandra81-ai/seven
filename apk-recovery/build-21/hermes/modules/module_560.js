// Module ID: 560
// Function ID: 6885
// Dependencies: [553]
// Exports: getLocalAssetUri

// Module 560
import _mod553 from "module_553" /* 553 */;

const localAssets = _mod553.getLocalAssets();

export function getLocalAssetUri(hash, type) {
  let str = type;
  if (type == null) {
    str = "";
  }
  const combined = "" + hash + "." + str;
  if (hash in closure_0 === true) {
    return closure_0[hash];
  } else if (combined in closure_0 === true) {
    return closure_0[combined];
  } else {
    return null;
  }
}
