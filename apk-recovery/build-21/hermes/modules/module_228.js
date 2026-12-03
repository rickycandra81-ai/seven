// Module ID: 228
// Function ID: 3173
// Dependencies: [195, 229, 245, 248, 250, 237, 255, 256, 259, 261]

// Module 228
import polyfillObjectProperty from "polyfillObjectProperty" /* 195 */;
import _mod248 from "module_248" /* 248 */;
import _mod259 from "module_259" /* 259 */;
import _mod261 from "module_261" /* 261 */;

const require = globalThis.__r;

const polyfillGlobal = polyfillObjectProperty.polyfillGlobal;
polyfillGlobal("XMLHttpRequest", () => require("module_229").default);
polyfillGlobal("FormData", () => require("module_245").default);
polyfillGlobal("fetch", () => _mod248.fetch);
polyfillGlobal("Headers", () => _mod248.Headers);
polyfillGlobal("Request", () => _mod248.Request);
polyfillGlobal("Response", () => _mod248.Response);
polyfillGlobal("WebSocket", () => require("module_250").default);
polyfillGlobal("Blob", () => require("module_237").default);
polyfillGlobal("File", () => require("module_255").default);
polyfillGlobal("FileReader", () => require("module_256").default);
polyfillGlobal("URL", () => _mod259.URL);
polyfillGlobal("URLSearchParams", () => _mod259.URLSearchParams);
polyfillGlobal("AbortController", () => _mod261.AbortController);
polyfillGlobal("AbortSignal", () => _mod261.AbortSignal);
