// Module ID: 917
// Function ID: 10024
// Name: _slicedToArray
// Dependencies: [38]
// Exports: resolveBlurhashString, resolveThumbhashString

// Module 917 (_slicedToArray)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;

let tmp3;
function hashToUri(blurhash, defaultResult) {
  const str = encodeURI(defaultResult);
  const str2 = str.replace(/#/g, "%23");
  return "" + blurhash + ":/" + str2.replace(/\?/g, "%3F");
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;

export function resolveBlurhashString(blurhash) {
  const str = blurhash.replace(/^blurhash:\//, "");
  const defaultResult = _slicedToArray.default(str.split("/"), 3);
  const obj = { uri: hashToUri("blurhash", defaultResult[0]), width: parseInt(defaultResult[1], 10) || 16, height: parseInt(tmp2, 10) || 16 };
  parseInt(defaultResult[1], 10) || 16;
  parseInt(defaultResult[2], 10) || 16;
  return obj;
}
export function resolveThumbhashString(thumbhash) {
  const str = thumbhash.replace(/^thumbhash:\//, "");
  const obj = { uri: hashToUri("thumbhash", str.replace(/\//g, "\\")) };
  return obj;
}
