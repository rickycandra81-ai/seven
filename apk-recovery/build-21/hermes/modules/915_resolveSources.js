// Module ID: 915
// Function ID: 10016
// Name: resolveSources
// Dependencies: [76, 523, 916, 917, 914]
// Exports: resolveSources

// Module 915 (resolveSources)
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod916 from "module_916" /* 916 */;
import module_523 from "module_523" /* 523 */;
import _slicedToArray from "_slicedToArray" /* 917 */;
import resolveContentFit from "resolveContentFit" /* 914 */;

function isBlurhashString(uri) {
  const obj = /^(blurhash:\/)+[\w#$%*+,\-.:;=?@[\]^_{}|~]+(\/[\d.]+)*$/;
  return obj.test(uri);
}
function isThumbhashString(uri) {
  return uri.startsWith("thumbhash:/");
}
function resolveSource(uri) {
  if (typeof uri === "string") {
    if (isBlurhashString(uri)) {
      return _slicedToArray.resolveBlurhashString(uri);
    } else if (isThumbhashString(uri)) {
      return _slicedToArray.resolveThumbhashString(uri);
    } else {
      return { uri };
    }
  } else if (typeof uri === "number") {
    return module_916.default(uri);
  } else {
    if (typeof uri === "object") {
      let thumbhashString;
      let blurhash1;
      if (uri != null) {
        blurhash1 = uri.blurhash;
      }
      if (!blurhash1) {
        let thumbhash1;
        if (uri != null) {
          thumbhash1 = uri.thumbhash;
        }
      }
      const thumbhash = uri.thumbhash;
      const blurhash = uri.blurhash;
      const defaultResult = _objectWithoutProperties.default(uri, closure_0);
      if (thumbhash) {
        thumbhashString = obj.resolveThumbhashString(thumbhash);
      } else {
        thumbhashString = obj.resolveBlurhashString(blurhash);
      }
      const obj3 = {};
      const merged = Object.assign(thumbhashString);
      const merged1 = Object.assign(defaultResult);
      return obj3;
    }
    let tmp6 = uri;
    if (uri == null) {
      tmp6 = null;
    }
    return tmp6;
  }
}
let closure_0 = ["blurhash", "thumbhash"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_916 = _interopDefault(_mod916);

export { isBlurhashString };
export { isThumbhashString };
export { resolveSource };
export function resolveSources(placeholder) {
  if (Array.isArray(placeholder)) {
    const mapped = placeholder.map(resolveSource);
    const _Boolean2 = Boolean;
    return mapped.filter(Boolean);
  } else if (resolveContentFit.isImageRef(placeholder)) {
    return placeholder.__expo_shared_object_id__;
  } else {
    const items = [resolveSource(placeholder)];
    const _Boolean = Boolean;
    return items.filter(Boolean);
  }
}
