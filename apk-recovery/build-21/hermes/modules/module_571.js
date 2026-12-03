// Module ID: 571
// Function ID: 6932
// Dependencies: [67, 523, 572, 573, 574, 575, 576]
// Exports: getLoadedFonts, isLoading, loadAsync, unloadAllAsync, unloadAsync

// Module 571
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod572 from "module_572" /* 572 */;
import module_523 from "module_523" /* 523 */;
import module_573 from "module_573" /* 573 */;
import module_574 from "module_574" /* 574 */;
import markLoaded from "markLoaded" /* 575 */;
import module_576 from "registerStaticFont" /* 576 */;

function isLoaded(item) {
  return markLoaded.isLoadedNative(item);
}
function loadFontInNamespaceAsync(arg0, c5) {
  return _loadFontInNamespaceAsync(...arguments);
}
async function _loadFontInNamespaceAsync(arg0, arg1) {
  let CodedError;
  let defaultResult;
  let closure_0 = arg0;
  let assetForSource;
  if (arg1) {
    if (!isLoaded(arg0)) {
      const tmp9 = markLoaded;
      const loadPromises = markLoaded.loadPromises;
      if (loadPromises.hasOwnProperty(arg0)) {
        return markLoaded.loadPromises[arg0];
      } else {
        assetForSource = module_574.getAssetForSource(arg1);
        markLoaded.loadPromises[arg0] = (async () => {
          try {
            await closure_4_4.loadSingleFontAsync(closure_1_0, closure_1_1);
            markLoaded.markLoaded(closure_1_0);
            delete markLoaded.loadPromises[closure_1_0];
          } catch (tmp9) {
            delete markLoaded.loadPromises[closure_1_0];
            throw tmp9;
          }
        })();
        yield closure_2_5.loadPromises[arg0];
      }
    }
  } else {
    CodedError = CodedError.CodedError;
    const tmp2 = globalThis;
    const _HermesInternal = HermesInternal;
    const prototype = CodedError.prototype;
    const self = this;
    const self2 = this;
    const codedError = new CodedError("ERR_FONT_SOURCE", "Cannot load null or undefined font source: { \"" + arg0 + "\": " + arg1 + " }. Expected asset of type `FontSource` for fontFamily of name: \"" + arg0 + "\"");
    throw codedError;
  }
}
async function _unloadAllAsync() {
  let defaultResult;
  if (module_572.default.unloadAllAsync) {
    const _Object = Object;
    if (Object.keys(markLoaded.loadPromises).length) {
      const CodedError = module_523.CodedError;
      const _Object2 = Object;
      const keys = Object.keys(markLoaded.loadPromises);
      const _HermesInternal = HermesInternal;
      const prototype2 = CodedError.prototype;
      const self3 = this;
      const self4 = this;
      const codedError = new CodedError("ERR_UNLOAD", "Cannot unload fonts while they're still loading: " + keys.join(", "));
      throw codedError;
    } else {
      markLoaded.purgeCache();
      const _default = module_572.default;
      yield _default.unloadAllAsync();
    }
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-font", "unloadAllAsync");
    throw unavailabilityError;
  }
}
async function _unloadAsync(arg0, arg1) {
  let defaultResult;
  let closure_0;
  if (module_572.default.unloadAsync) {
    if (typeof arg0 === "object") {
      if (arg1) {
        const CodedError = module_523.CodedError;
        const _HermesInternal = HermesInternal;
        const prototype2 = CodedError.prototype;
        const self3 = this;
        const self4 = this;
        const codedError = new CodedError("ERR_FONT_API", "No fontFamily can be used for the provided options: " + arg1 + ". The second argument of `unloadAsync()` can only be used with a `string` value as the first argument.");
        throw codedError;
      } else {
        closure_0 = arg0;
        const _Object = Object;
        const keys = Object.keys(arg0);
        yield all(keys.map((item) => unloadFontInNamespaceAsync(item, closure_0[item])));
      }
    } else {
      return yield closure_2_11(arg0, arg1);
    }
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-font", "unloadAsync");
    throw unavailabilityError;
  }
}
function unloadFontInNamespaceAsync(arg0, arg1) {
  return _unloadFontInNamespaceAsync(...arguments);
}
async function _unloadFontInNamespaceAsync(arg0, arg1) {
  let defaultResult;
  if (isLoaded(arg0)) {
    const result = markLoaded.purgeFontFamilyFromCache(arg0);
    if (arg0) {
      if (module_572.default.unloadAsync) {
        const _default = module_572.default;
        yield _default.unloadAsync(arg0, arg1);
      } else {
        const UnavailabilityError = module_523.UnavailabilityError;
        const prototype2 = UnavailabilityError.prototype;
        const self3 = this;
        const self4 = this;
        const unavailabilityError = new UnavailabilityError("expo-font", "unloadAsync");
        throw unavailabilityError;
      }
    } else {
      const CodedError = module_523.CodedError;
      const prototype = CodedError.prototype;
      const self = this;
      const self2 = this;
      const codedError = new CodedError("ERR_FONT_FAMILY", "Cannot unload an empty name");
      throw codedError;
    }
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_572 = _interopDefault(_mod572);

export { isLoaded };
export function getLoadedFonts() {
  const _default = module_572.default;
  return _default.getLoadedFonts();
}
export function isLoading(arg0) {
  return arg0 in markLoaded.loadPromises;
}
export function loadAsync(obj, c5) {
  if (typeof obj === "object") {
    if (c5) {
      const CodedError = module_523.CodedError;
      const _HermesInternal = HermesInternal;
      const prototype = CodedError.prototype;
      const self = this;
      const self2 = this;
      const codedError = new CodedError("ERR_FONT_API", "No fontFamily can be used for the provided source: " + c5 + ". The second argument of `loadAsync()` can only be used with a `string` value as the first argument.");
      return reject(codedError);
    } else {
      let closure_0 = obj;
      const _Object = Object;
      const keys = Object.keys(obj);
      const allPromises = Promise.all(keys.map((item) => loadFontInNamespaceAsync(item, closure_0[item])));
      return allPromises.then(() => {

      });
    }
  } else {
    return loadFontInNamespaceAsync(obj, c5);
  }
}
export function unloadAllAsync() {
  return _unloadAllAsync(...arguments);
}
export function unloadAsync(arg0, arg1) {
  return _unloadAsync(...arguments);
}
export const FontDisplay = module_573.FontDisplay;
