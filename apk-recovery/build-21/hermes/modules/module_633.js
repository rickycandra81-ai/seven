// Module ID: 633
// Function ID: 7578
// Dependencies: [42, 634, 8, 9, 636, 637]

// Module 633
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _arrayLikeToArray2 from "_arrayLikeToArray" /* 42 */;
import _toArray2 from "_toArray" /* 634 */;
import format2 from "format" /* 636 */;
import encodeURLChars from "encodeURLChars" /* 637 */;

function uriObjectToString(uri) {
  if (typeof uri !== "string") {
    uri = uri.uri;
  }
  return uri;
}
const _arrayLikeToArray = _interopDefault(_arrayLikeToArray2);
const _toArray = _interopDefault(_toArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const format = _interopNamespace(format2);
let closure_6 = (() => {
  class PathUtilities {
    constructor() {
      _classCallCheck.default(this, PathUtilities);
    }
  }
  const entry = {
    key: "join",
    value: function join() {
      let num;
      const length = arguments.length;
      const self = this;
      const arr = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        arr[num] = arguments[num];
      }
      const defaultResult = _toArray.default(arr.map(uriObjectToString));
      const first = defaultResult[0];
      const defaultResult1 = PathUtilities.default(defaultResult);
      const substr = defaultResult1.slice(1);
      const str = encodeURLChars.asUrl(first);
      const join = format.join;
      const items = [];
      if (str) {
        items[0] = str.pathname;
        HermesBuiltin.arraySpread(items, substr.map(encodeURLChars.encodeURLChars), 1);
        str.pathname = HermesBuiltin.apply(join, items, format);
        return str.toString();
      } else {
        items[0] = first;
        HermesBuiltin.arraySpread(items, substr.map(encodeURLChars.encodeURLChars), 1);
        return HermesBuiltin.apply(join, items, format);
      }
    }
  };
  let items = [entry, , , , , , , ];
  const entry1 = {
    key: "relative",
    value: function relative(arg0, arg1) {
      const tmp = uriObjectToString(arg0);
      const tmp2 = uriObjectToString(arg1);
      if (encodeURLChars.isUrl(tmp)) {
        const pathname = encodeURLChars.asUrl(tmp).pathname;
      }
      if (encodeURLChars.isUrl(tmp2)) {
        const pathname2 = encodeURLChars.asUrl(tmp2).pathname;
      }
      return format.relative(tmp, tmp2);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "isAbsolute",
    value: function isAbsolute(arg0) {
      const tmp = uriObjectToString(arg0);
      if (encodeURLChars.isUrl(tmp)) {
        return true;
      } else {
        return format.isAbsolute(tmp);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "normalize",
    value: function normalize(arg0) {
      const tmp = uriObjectToString(arg0);
      const str = encodeURLChars.asUrl(encodeURLChars.encodeURLChars(tmp));
      if (str) {
        const _decodeURIComponent = decodeURIComponent;
        str.pathname = encodeURLChars.encodeURLChars(format.normalize(decodeURIComponent(str.pathname)));
        return str.toString();
      } else {
        return format.normalize(tmp);
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "dirname",
    value: function dirname(arg0) {
      const tmp = uriObjectToString(arg0);
      const str = encodeURLChars.asUrl(tmp);
      if (str) {
        const _decodeURIComponent = decodeURIComponent;
        str.pathname = encodeURLChars.encodeURLChars(format.dirname(decodeURIComponent(str.pathname)));
        return str.toString();
      } else {
        return format.dirname(tmp);
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "basename",
    value: function basename(arg0, arg1) {
      const tmp = uriObjectToString(arg0);
      const asUrlResult = encodeURLChars.asUrl(tmp);
      const basename = format.basename;
      if (asUrlResult) {
        const _decodeURIComponent = decodeURIComponent;
        return basename(decodeURIComponent(asUrlResult.pathname));
      } else {
        return basename(tmp, arg1);
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "extname",
    value: function extname(arg0) {
      const tmp = uriObjectToString(arg0);
      const asUrlResult = encodeURLChars.asUrl(tmp);
      const extname = format.extname;
      if (asUrlResult) {
        const _decodeURIComponent = decodeURIComponent;
        return extname(decodeURIComponent(asUrlResult.pathname));
      } else {
        return extname(tmp);
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "parse",
    value: function parse(arg0) {
      const tmp = uriObjectToString(arg0);
      const asUrlResult = encodeURLChars.asUrl(tmp);
      const parse = format.parse;
      if (asUrlResult) {
        const _decodeURIComponent = decodeURIComponent;
        return parse(decodeURIComponent(asUrlResult.pathname));
      } else {
        return parse(tmp);
      }
    }
  };
  items[7] = entry7;
  return _createClass.default(PathUtilities, null, items);
})();
const PathUtilities_export = closure_6;

export { PathUtilities_export as PathUtilities };
