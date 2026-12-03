// Module ID: 47
// Function ID: 1097
// Name: SourceCode
// Dependencies: [48]
// Exports: getBundleUrl

// Module 47 (SourceCode)
import SourceCode_mod from "module_48" /* 48 */;

let tmp3;
let SourceCode = SourceCode_mod;
if (!SourceCode) {
  tmp3 = { default: SourceCode };
  const obj = { default: SourceCode };
} else {
  tmp3 = SourceCode;
}
SourceCode = tmp3;

export function getBundleUrl() {
  const _default = SourceCode.default;
  const scriptURL = _default.getConstants().scriptURL;
  if (scriptURL == null) {
    return null;
  } else {
    let combined = scriptURL;
    if (scriptURL.startsWith("/")) {
      const _HermesInternal = HermesInternal;
      combined = "file://" + scriptURL;
    }
    const _URL = URL;
    const self = this;
    const self2 = this;
    const str3 = new URL(combined);
    return str3.toString();
  }
}
