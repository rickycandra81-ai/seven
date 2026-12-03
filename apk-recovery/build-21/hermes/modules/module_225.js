// Module ID: 225
// Function ID: 3115
// Dependencies: [226, 195, 227]

// Module 225
import polyfillObjectProperty from "polyfillObjectProperty" /* 195 */;
import _mod226 from "module_226" /* 226 */;
import _mod227 from "module_227" /* 227 */;

let flag;
const hasNativeConstructor = _mod226.hasNativeConstructor;
const polyfillGlobal = polyfillObjectProperty.polyfillGlobal;
try {
  flag = hasNativeConstructor(async () => obj ? obj.resume() : undefined, "GeneratorFunction");
  if (!flag) {
    polyfillGlobal("regeneratorRuntime", () => {
      delete global.regeneratorRuntime;
      return _mod227;
    });
  }
} catch (err) {
  flag = false;
}
