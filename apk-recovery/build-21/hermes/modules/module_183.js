// Module ID: 183
// Function ID: 2264
// Dependencies: [38, 8, 9, 167, 184, 178, 185, 179]

// Module 183
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod179 from "module_179" /* 179 */;
import _mod185 from "module_185" /* 185 */;
import module_167 from "module_167" /* 167 */;
import module_184 from "module_184" /* 184 */;
import module_178 from "module_178" /* 178 */;

let closure_9;

function getChildNodes(arg0) {
  let publicInstanceFromInstanceHandle;
  const nativeNodeReference = module_178.getNativeNodeReference(arg0);
  if (nativeNodeReference == null) {
    return [];
  } else {
    const _default = module_185.default;
    const childNodes = _default.getChildNodes(nativeNodeReference);
    const mapped = childNodes.map((item) => publicInstanceFromInstanceHandle.getPublicInstanceFromInstanceHandle(item));
    const _Boolean = Boolean;
    return mapped.filter(Boolean);
  }
}
function getNodeSiblingsAndPosition(parentNode) {
  parentNode = parentNode.parentNode;
  if (parentNode == null) {
    const items = [parentNode];
    const items1 = [items, 0];
    return items1;
  } else {
    const arr = getChildNodes(parentNode);
    const index = arr.indexOf(parentNode);
    if (index === -1) {
      const _TypeError = TypeError;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Missing node in parent's child node list");
      throw typeError;
    } else {
      const items2 = [arr, index];
      return items2;
    }
  }
}
function getReadOnlyElementClass() {
  if (closure_9 == null) {
    closure_9 = _mod179.default;
  }
  return closure_9;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_185 = _interopDefault(_mod185);
let tmp3 = (() => {
  class ReadOnlyNode {
    constructor(__internalInstanceHandle, arg1) {
      _classCallCheck.default(this, ReadOnlyNode);
      module_178.setOwnerDocument(this, arg1);
      module_178.setInstanceHandle(this, __internalInstanceHandle);
    }
  }
  const items = [, , , , , , , , , , , , , , , , ];
  const obj = {
    key: "childNodes",
    get() {
      return module_184.createNodeList(getChildNodes(this));
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "firstChild",
    get() {
      const arr = getChildNodes(this);
      if (arr.length === 0) {
        return null;
      } else {
        return arr[0];
      }
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "isConnected",
    get() {
      const nativeNodeReference = module_178.getNativeNodeReference(this);
      if (nativeNodeReference == null) {
        return false;
      } else {
        const _default = module_185.default;
        return _default.isConnected(nativeNodeReference);
      }
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "lastChild",
    get() {
      const arr = getChildNodes(this);
      if (arr.length === 0) {
        return null;
      } else {
        return arr[arr.length - 1];
      }
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "nextSibling",
    get() {
      const defaultResult = _slicedToArray.default(getNodeSiblingsAndPosition(this), 2);
      const first = defaultResult[0];
      if (defaultResult[1] === first.length - 1) {
        return null;
      } else {
        return first[defaultResult[1] + 1];
      }
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "nodeName",
    get() {
      const typeError = new TypeError("`nodeName` is abstract and must be implemented in a subclass of `ReadOnlyNode`");
      throw typeError;
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "nodeType",
    get() {
      const typeError = new TypeError("`nodeType` is abstract and must be implemented in a subclass of `ReadOnlyNode`");
      throw typeError;
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "nodeValue",
    get() {
      const typeError = new TypeError("`nodeValue` is abstract and must be implemented in a subclass of `ReadOnlyNode`");
      throw typeError;
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "ownerDocument",
    get() {
      return module_178.getOwnerDocument(this);
    }
  };
  items[8] = obj9;
  const obj10 = {
    key: "parentElement",
    get() {
      const parentNode = this.parentNode;
      if (parentNode instanceof getReadOnlyElementClass()) {
        return parentNode;
      } else {
        return null;
      }
    }
  };
  items[9] = obj10;
  const obj11 = {
    key: "parentNode",
    get() {
      const nativeNodeReference = module_178.getNativeNodeReference(this);
      if (nativeNodeReference == null) {
        return null;
      } else {
        const _default = module_185.default;
        const parentNode = _default.getParentNode(nativeNodeReference);
        if (parentNode == null) {
          return null;
        } else {
          let publicInstanceFromInstanceHandle = module_178.getPublicInstanceFromInstanceHandle(parentNode);
          if (publicInstanceFromInstanceHandle == null) {
            publicInstanceFromInstanceHandle = null;
          }
          return publicInstanceFromInstanceHandle;
        }
      }
    }
  };
  items[10] = obj11;
  const obj12 = {
    key: "previousSibling",
    get() {
      const tmp3 = _slicedToArray.default(getNodeSiblingsAndPosition(this), 2)[1];
      if (tmp3 === 0) {
        return null;
      } else {
        return tmp2[tmp3 - 1];
      }
    }
  };
  items[11] = obj12;
  const obj13 = {
    key: "textContent",
    get() {
      const typeError = new TypeError("`textContent` is abstract and must be implemented in a subclass of `ReadOnlyNode`");
      throw typeError;
    }
  };
  items[12] = obj13;
  const entry = {
    key: "compareDocumentPosition",
    value: function compareDocumentPosition(arg0) {
      if (arg0 === this) {
        return 0;
      } else {
        const nativeNodeReference = module_178.getNativeNodeReference(tmp);
        const nativeNodeReference1 = module_178.getNativeNodeReference(arg0);
        if (nativeNodeReference != null) {
          if (nativeNodeReference1 != null) {
            const _default = module_185.default;
            return _default.compareDocumentPosition(nativeNodeReference, nativeNodeReference1);
          }
        }
        return ReadOnlyNode.DOCUMENT_POSITION_DISCONNECTED;
      }
    }
  };
  items[13] = entry;
  const entry1 = {
    key: "contains",
    value: function contains(arg0) {
      const self = this;
      if (arg0 === this) {
        return true;
      } else {
        return (self.compareDocumentPosition(arg0) & ReadOnlyNode.DOCUMENT_POSITION_CONTAINED_BY) !== 0;
      }
    }
  };
  items[14] = entry1;
  const entry2 = {
    key: "getRootNode",
    value: function getRootNode() {
      const self = this;
      if (this.isConnected) {
        let ownerDocument = self.ownerDocument;
        if (ownerDocument == null) {
          ownerDocument = self;
        }
        return ownerDocument;
      } else {
        return self;
      }
    }
  };
  items[15] = entry2;
  const entry3 = {
    key: "hasChildNodes",
    value: function hasChildNodes() {
      return getChildNodes(this).length > 0;
    }
  };
  items[16] = entry3;
  return _createClass.default(ReadOnlyNode, items);
})();
let closure_8 = tmp3;
tmp3.ELEMENT_NODE = 1;
tmp3.ATTRIBUTE_NODE = 2;
tmp3.TEXT_NODE = 3;
tmp3.CDATA_SECTION_NODE = 4;
tmp3.ENTITY_REFERENCE_NODE = 5;
tmp3.ENTITY_NODE = 6;
tmp3.PROCESSING_INSTRUCTION_NODE = 7;
tmp3.COMMENT_NODE = 8;
tmp3.DOCUMENT_NODE = 9;
tmp3.DOCUMENT_TYPE_NODE = 10;
tmp3.DOCUMENT_FRAGMENT_NODE = 11;
tmp3.NOTATION_NODE = 12;
tmp3.DOCUMENT_POSITION_DISCONNECTED = 1;
tmp3.DOCUMENT_POSITION_PRECEDING = 2;
tmp3.DOCUMENT_POSITION_FOLLOWING = 4;
tmp3.DOCUMENT_POSITION_CONTAINS = 8;
tmp3.DOCUMENT_POSITION_CONTAINED_BY = 16;
tmp3.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC = 32;
module_167.setPlatformObject(tmp3);

export default closure_8;
export { getChildNodes };
