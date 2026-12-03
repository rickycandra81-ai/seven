// Module ID: 188
// Function ID: 2349
// Dependencies: [8, 9, 14, 19, 178, 182, 183, 185]

// Module 188
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod183 from "module_183" /* 183 */;
import _mod185 from "module_185" /* 185 */;
import module_178 from "module_178" /* 178 */;
import module_182 from "module_182" /* 182 */;

let nativeTextReference;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_183 = _interopDefault(_mod183);
const module_185 = _interopDefault(_mod185);
let closure_7 = ((module_183) => {
  class ReadOnlyCharacterData {
    constructor() {
      ReadOnlyCharacterData.default(this, ReadOnlyCharacterData);
      return _callSuper.default(this, ReadOnlyCharacterData, arguments);
    }
  }
  _inherits.default(ReadOnlyCharacterData, module_183);
  const items = [, , , , , , ];
  const obj = {
    key: "nextElementSibling",
    get() {
      return module_182.getElementSibling(this, "next");
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "previousElementSibling",
    get() {
      return module_182.getElementSibling(this, "previous");
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "data",
    get() {
      nativeTextReference = nativeTextReference.getNativeTextReference(this);
      if (nativeTextReference != null) {
        const _default = module_185.default;
        return _default.getTextContent(nativeTextReference);
      } else {
        return "";
      }
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "length",
    get() {
      return this.data.length;
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "textContent",
    get() {
      return this.data;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "nodeValue",
    get() {
      return this.data;
    }
  };
  items[5] = obj6;
  const entry = {
    key: "substringData",
    value: function substringData(c5, arg1) {
      let length = arg1;
      const data = this.data;
      if (c5 < 0) {
        const _TypeError2 = TypeError;
        const _HermesInternal2 = HermesInternal;
        const prototype2 = TypeError.prototype;
        const self3 = this;
        const self4 = this;
        const typeError = new TypeError("Failed to execute 'substringData' on 'CharacterData': The offset " + c5 + " is negative.");
        throw typeError;
      } else if (c5 > data.length) {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const typeError1 = new TypeError("Failed to execute 'substringData' on 'CharacterData': The offset " + c5 + " is greater than the node's length (" + data.length + ").");
        throw typeError1;
      } else {
        if (length < 0) {
          length = data.length;
        }
        return data.slice(c5, c5 + length);
      }
    }
  };
  items[6] = entry;
  return _createClass.default(ReadOnlyCharacterData, items);
})(module_183.default);

export default closure_7;
