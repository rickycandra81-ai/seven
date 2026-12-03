// Module ID: 4
// Function ID: 613
// Dependencies: [5, 6, 7, 13, 24, 46, 61]

// Module 4
import _mod7 from "module_7" /* 7 */;
import _mod13 from "module_13" /* 13 */;
import percentDecode from "percentDecode" /* 24 */;
import get_url from "get url" /* 46 */;
import installFormDataPatch from "installFormDataPatch" /* 5 */;
import installGlobal from "installGlobal" /* 6 */;

const require = globalThis.__r;

installGlobal.installGlobal("TextDecoder", () => _mod7.TextDecoder);
installGlobal.installGlobal("TextDecoderStream", () => _mod13.TextDecoderStream);
installGlobal.installGlobal("TextEncoderStream", () => _mod13.TextEncoderStream);
installGlobal.installGlobal("URL", () => percentDecode.URL);
installGlobal.installGlobal("URLSearchParams", () => percentDecode.URLSearchParams);
installGlobal.installGlobal("__ExpoImportMetaRegistry", () => get_url.ImportMetaRegistry);
installGlobal.installGlobal("structuredClone", () => require("deserialize").default);
installFormDataPatch.installFormDataPatch(FormData);
if (Symbol.asyncIterator == null) {
  const _Symbol = Symbol;
  tmp9.asyncIterator = Symbol.for("Symbol.asyncIterator");
}
