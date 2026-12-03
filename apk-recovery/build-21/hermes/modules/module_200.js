// Module ID: 200
// Function ID: 2879
// Dependencies: [8, 9, 14, 19, 21, 108, 109, 167]

// Module 200
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_167 from "module_167" /* 167 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_21 = _interopDefault(_mod21);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
let closure_5 = { IndexSizeError: 1, HierarchyRequestError: 3, WrongDocumentError: 4, InvalidCharacterError: 5, NoModificationAllowedError: 7, NotFoundError: 8, NotSupportedError: 9, InUseAttributeError: 10, InvalidStateError: 11, SyntaxError: 12, InvalidModificationError: 13, NamespaceError: 14, InvalidAccessError: 15, TypeMismatchError: 17, SecurityError: 18, NetworkError: 19, AbortError: 20, URLMismatchError: 21, QuotaExceededError: 22, TimeoutError: 23, InvalidNodeTypeError: 24, DataCloneError: 25 };
let obj2 = { INDEX_SIZE_ERR: 1, DOMSTRING_SIZE_ERR: 2, HIERARCHY_REQUEST_ERR: 3, WRONG_DOCUMENT_ERR: 4, INVALID_CHARACTER_ERR: 5, NO_DATA_ALLOWED_ERR: 6, NO_MODIFICATION_ALLOWED_ERR: 7, NOT_FOUND_ERR: 8, NOT_SUPPORTED_ERR: 9, INUSE_ATTRIBUTE_ERR: 10, INVALID_STATE_ERR: 11, SYNTAX_ERR: 12, INVALID_MODIFICATION_ERR: 13, NAMESPACE_ERR: 14, INVALID_ACCESS_ERR: 15, VALIDATION_ERR: 16, TYPE_MISMATCH_ERR: 17, SECURITY_ERR: 18, NETWORK_ERR: 19, ABORT_ERR: 20, URL_MISMATCH_ERR: 21, QUOTA_EXCEEDED_ERR: 22, TIMEOUT_ERR: 23, INVALID_NODE_TYPE_ERR: 24, DATA_CLONE_ERR: 25 };
const field = _classPrivateFieldKey.default("name");
const field2 = _classPrivateFieldKey.default("code");
const tmp3 = ((module_21) => {
  class DOMException {
    constructor(Aborted, AbortError) {
      DOMException.default(this, DOMException);
      const items = [Aborted];
      const defaultResult1 = _callSuper.default(this, DOMException, items);
      Object.defineProperty(defaultResult1, closure_1_6, { writable: true, value: undefined });
      Object.defineProperty(defaultResult1, closure_1_7, { writable: true, value: undefined });
      if (typeof AbortError === "undefined") {
        _classPrivateFieldBase.default(defaultResult1, closure_1_6)[closure_1_6] = "Error";
        _classPrivateFieldBase.default(defaultResult1, closure_1_7)[closure_1_7] = 0;
      } else {
        const _String = String;
        const defaultResult2 = _classPrivateFieldBase.default(defaultResult1, closure_1_6);
        defaultResult2[closure_1_6] = String(AbortError);
        let num = closure_1_5[defaultResult1.name];
        const defaultResult3 = _classPrivateFieldBase.default(defaultResult1, closure_1_7);
        const tmp8 = closure_1_7;
        if (num == null) {
          num = 0;
        }
        defaultResult3[tmp8] = num;
      }
      return defaultResult1;
    }
  }
  _inherits.default(DOMException, module_21);
  let items = [, ];
  const obj = {
    key: "name",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "code",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_7)[closure_1_7];
    }
  };
  items[1] = obj2;
  return _createClass.default(DOMException, items);
})(module_21.default(Error));
let closure_8 = tmp3;
for (const key10064 in obj2) {
  let _Object = Object;
  let obj3 = { enumerable: true, value: obj2[key10064] };
  let definePropertyResult2 = Object.defineProperty(tmp3, key10064, obj3);
  let _Object2 = Object;
  let obj4 = { enumerable: true, value: obj2[key10064] };
  let definePropertyResult3 = Object.defineProperty(tmp3.prototype, key10064, obj4);
  continue;
}
const obj5 = {
  clone(message) {
    const tmp = new closure_8(message.message, message.name);
    return tmp;
  }
};
module_167.setPlatformObject(tmp3, obj5);

export default closure_8;
