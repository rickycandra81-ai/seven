// Module ID: 194
// Function ID: 2831
// Dependencies: [195, 180, 181, 196, 172, 184, 183, 171, 188, 187, 179, 176]

// Module 194
import polyfillObjectProperty from "polyfillObjectProperty" /* 195 */;

const require = globalThis.__r;

function setUpDOM() {
  const tmp = c3;
  if (!tmp) {
    c3 = true;
    polyfillObjectProperty.polyfillGlobal("DOMRect", () => require("module_180").default);
    polyfillObjectProperty.polyfillGlobal("DOMRectReadOnly", () => require("module_181").default);
    polyfillObjectProperty.polyfillGlobal("DOMRectList", () => require("module_196").default);
    polyfillObjectProperty.polyfillGlobal("HTMLCollection", () => require("module_172").default);
    polyfillObjectProperty.polyfillGlobal("NodeList", () => require("module_184").default);
    polyfillObjectProperty.polyfillGlobal("Node", () => require("module_183").default);
    polyfillObjectProperty.polyfillGlobal("Document", () => require("module_171").default);
    polyfillObjectProperty.polyfillGlobal("CharacterData", () => require("module_188").default);
    polyfillObjectProperty.polyfillGlobal("Text", () => require("module_187").default);
    polyfillObjectProperty.polyfillGlobal("Element", () => require("module_179").default);
    polyfillObjectProperty.polyfillGlobal("HTMLElement", () => require("module_176").default);
  }
}
let c3 = false;

export default setUpDOM;
