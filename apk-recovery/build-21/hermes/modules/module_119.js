// Module ID: 119
// Function ID: 1714
// Dependencies: [48, 120, 121, 123]

// Module 119
import _mod120 from "module_120" /* 120 */;
import pickScale2 from "pickScale" /* 121 */;
import SourceCode_mod from "module_48" /* 48 */;
import AssetRegistry from "AssetRegistry" /* 123 */;

let c4, closure_5;

let tmp4;
function getSourceCodeScriptURL() {
  let scriptURL;
  if (scriptURL != null) {
    return scriptURL;
  } else {
    const _default = SourceCode.default;
    scriptURL = _default.getConstants().scriptURL;
    return scriptURL;
  }
}
function getDevServerURL() {
  if (c4 === undefined) {
    const str = getSourceCodeScriptURL();
    let match;
    if (str != null) {
      match = str.match(/^https?:\/\/.*?\//);
    }
    if (match) {
      c4 = match[0];
    } else {
      c4 = null;
    }
  }
  return c4;
}
function _coerceLocalScriptURL(sourceCodeScriptURL) {
  let text = sourceCodeScriptURL;
  if (sourceCodeScriptURL != null) {
    if (sourceCodeScriptURL.startsWith("assets://")) {
      return null;
    } else {
      const substr = sourceCodeScriptURL.substring(0, sourceCodeScriptURL.lastIndexOf("/") + 1);
      text = substr;
      if (!substr.includes("://")) {
        text = `file://${obj}`;
      }
    }
  }
  return text;
}
function getScriptURL() {
  if (closure_5 === undefined) {
    closure_5 = _coerceLocalScriptURL(getSourceCodeScriptURL());
  }
  return closure_5;
}
function resolveAssetSource(uri) {
  if (uri != null) {
    if (typeof uri !== "object") {
      const assetByID = AssetRegistry.getAssetByID(uri);
      if (assetByID) {
        const prototype = closure_1.prototype;
        const self = this;
        const self2 = this;
        const tmp3 = getDevServerURL();
        const tmp6 = new closure_1(tmp3, getScriptURL(), assetByID);
        const tmp7 = closure_3;
        if (tmp7) {
          for (const item10020 of closure_3) {
            let item10020Result = item10020(obj);
            if (item10020Result != null) {
              obj2.return();
              return item10020Result;
            }
          }
        }
        return tmp6.defaultAsset();
      } else {
        return null;
      }
    }
  }
  return uri;
}
let SourceCode = SourceCode_mod;
if (!SourceCode) {
  const obj2 = { default: SourceCode };
  tmp4 = obj2;
} else {
  tmp4 = SourceCode;
}
SourceCode = tmp4;
let closure_1 = _mod120.default;
const pickScale = pickScale2.pickScale;
let closure_3 = [];
resolveAssetSource.pickScale = pickScale;
resolveAssetSource.setCustomSourceTransformer = function setCustomSourceTransformer(arg0) {
  const items = [arg0];
};
resolveAssetSource.addCustomSourceTransformer = function addCustomSourceTransformer(arg0) {
  closure_3.push(arg0);
};

export default resolveAssetSource;
