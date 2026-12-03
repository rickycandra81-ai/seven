// Module ID: 245
// Function ID: 3404
// Dependencies: [38, 8, 9]

// Module 245
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;

function encodeFilename(str) {
  return encodeURIComponent(str.replace(/\//g, "_"));
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_3 = (() => {
  class FormData {
    constructor() {
      _classCallCheck.default(this, FormData);
      this._parts = [];
    }
  }
  const entry = {
    key: "append",
    value: function append(arg0, arg1) {
      const _parts = this._parts;
      const items = [arg0, arg1];
      _parts.push(items);
    }
  };
  let items = [entry, , ];
  const entry1 = {
    key: "getAll",
    value: function getAll(arg0) {
      let closure_0 = arg0;
      const _parts = this._parts;
      const found = _parts.filter((item) => FormData.default(item, 1)[0] === closure_0);
      return found.map((item) => FormData.default(item, 2)[1]);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "getParts",
    value: function getParts() {
      const _parts = this._parts;
      return _parts.map((item) => {
        const defaultResult = FormData.default(item, 2);
        const first = defaultResult[0];
        const obj = { "content-disposition": `form-data; name="${tmp2}"` };
        if (typeof defaultResult[1] === "object") {
          const _Array = Array;
          if (!Array.isArray(defaultResult[1])) {
            if (defaultResult[1]) {
              if (typeof defaultResult[1].name === "string") {
                const _HermesInternal = HermesInternal;
                obj["content-disposition"] = obj["content-disposition"] + "; filename=\"" + encodeFilename(defaultResult[1].name) + "\"";
              }
              if (typeof defaultResult[1].type === "string") {
                obj["content-type"] = defaultResult[1].type;
              }
              const obj2 = {};
              const merged = Object.assign(tmp3);
              obj2["headers"] = obj;
              obj2["fieldName"] = first;
              return obj2;
            }
          }
        }
        const obj3 = { string: String(defaultResult[1]), headers: obj, fieldName: first };
        return obj3;
      });
    }
  };
  items[2] = entry2;
  return _createClass.default(FormData, items);
})();

export default closure_3;
