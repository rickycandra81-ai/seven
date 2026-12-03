// Module ID: 574
// Function ID: 6966
// Dependencies: [67, 520, 523, 572]
// Exports: loadSingleFontAsync

// Module 574
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod572 from "module_572" /* 572 */;
import module_520 from "module_520" /* 520 */;
import module_523 from "module_523" /* 523 */;

function getAssetForSource(uri) {
  if (uri instanceof module_520.Asset) {
    return uri;
  } else if (typeof uri === "string") {
    const Asset2 = module_520.Asset;
    return Asset2.fromURI(uri);
  } else if (typeof uri === "number") {
    const Asset = module_520.Asset;
    return Asset.fromModule(uri);
  } else {
    if (typeof uri === "object") {
      if (typeof uri.uri !== "undefined") {
        return getAssetForSource(uri.uri);
      }
    }
    return uri;
  }
}
async function _loadSingleFontAsync(arg0, arg1) {
  let defaultResult;
  if (arg1.downloadAsync) {
    yield arg1.downloadAsync();
    if (arg1.downloaded) {
      const _default = module_572.default;
      yield _default.loadAsync(arg0, arg1.localUri);
    } else {
      const CodedError2 = module_523.CodedError;
      const _HermesInternal = HermesInternal;
      const prototype2 = CodedError2.prototype;
      const self3 = this;
      const self4 = this;
      const codedError2 = new CodedError2("ERR_DOWNLOAD", "Failed to download asset for font \"" + arg0 + "\"");
      throw codedError2;
    }
  } else {
    const CodedError = module_523.CodedError;
    const prototype = CodedError.prototype;
    const self = this;
    const self2 = this;
    const codedError = new CodedError("ERR_FONT_SOURCE", "`loadSingleFontAsync` expected resource of type `Asset` from expo-asset on native");
    throw codedError;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_572 = _interopDefault(_mod572);

export { getAssetForSource };
export function loadSingleFontAsync(c5, assetForSource) {
  return _loadSingleFontAsync(...arguments);
}
