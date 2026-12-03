// Module ID: 179
// Function ID: 2188
// Dependencies: [8, 9, 14, 19, 180, 172, 178, 182, 183, 185]

// Module 179
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod180 from "module_180" /* 180 */;
import _mod185 from "module_185" /* 185 */;
import module_172 from "module_172" /* 172 */;
import module_178 from "module_178" /* 178 */;
import module_182 from "module_182" /* 182 */;
import module_183_mod from "module_183" /* 183 */;

function getChildElements(arg0) {
  const childNodes = module_183.getChildNodes(arg0);
  return childNodes.filter((item) => item instanceof closure_1_11);
}
function _getBoundingClientRect(arg0, includeTransform) {
  includeTransform = includeTransform.includeTransform;
  const nativeElementReference = module_178.getNativeElementReference(arg0);
  if (nativeElementReference != null) {
    const _default2 = module_185.default;
    const boundingClientRect = _default2.getBoundingClientRect(nativeElementReference, includeTransform);
    const prototype2 = _default3.prototype;
    const self3 = this;
    const self4 = this;
    const _default31 = new module_180.default(boundingClientRect[0], boundingClientRect[1], boundingClientRect[2], boundingClientRect[3]);
    return _default31;
  } else {
    const prototype = _default.prototype;
    const self = this;
    const self2 = this;
    const _default1 = new module_180.default(0, 0, 0, 0);
    return _default1;
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_180 = _interopDefault(_mod180);
let module_183 = module_183_mod;
module_183 = _interopDefault(module_183);
const module_185 = _interopDefault(_mod185);
let closure_11 = ((module_183) => {
  class ReadOnlyElement {
    constructor() {
      ReadOnlyElement.default(this, ReadOnlyElement);
      return _callSuper.default(this, ReadOnlyElement, arguments);
    }
  }
  _inherits.default(ReadOnlyElement, module_183);
  const items = [, , , , , , , , , , , , , , , , , , , , , , , ];
  const obj = {
    key: "childElementCount",
    get() {
      return getChildElements(this).length;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "children",
    get() {
      return module_172.createHTMLCollection(getChildElements(this));
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "clientHeight",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getInnerSize(nativeElementReference)[1];
      } else {
        return 0;
      }
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "clientLeft",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getBorderWidth(nativeElementReference)[3];
      } else {
        return 0;
      }
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "clientTop",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getBorderWidth(nativeElementReference)[0];
      } else {
        return 0;
      }
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "clientWidth",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getInnerSize(nativeElementReference)[0];
      } else {
        return 0;
      }
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "firstElementChild",
    get() {
      const arr = getChildElements(this);
      if (arr.length === 0) {
        return null;
      } else {
        return arr[0];
      }
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "id",
    get() {
      const instanceHandle = module_178.getInstanceHandle(this);
      let currentProps;
      if (instanceHandle != null) {
        const stateNode = instanceHandle.stateNode;
        if (stateNode != null) {
          const canonical = stateNode.canonical;
          if (canonical != null) {
            currentProps = canonical.currentProps;
          }
        }
      }
      let str;
      if (currentProps != null) {
        str = currentProps.id;
      }
      if (str == null) {
        let nativeID;
        if (currentProps != null) {
          nativeID = currentProps.nativeID;
        }
        str = nativeID;
      }
      if (str == null) {
        str = "";
      }
      return str;
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "lastElementChild",
    get() {
      const arr = getChildElements(this);
      if (arr.length === 0) {
        return null;
      } else {
        return arr[arr.length - 1];
      }
    }
  };
  items[8] = obj9;
  const obj10 = {
    key: "nextElementSibling",
    get() {
      return module_182.getElementSibling(this, "next");
    }
  };
  items[9] = obj10;
  const obj11 = {
    key: "nodeName",
    get() {
      return this.tagName;
    }
  };
  items[10] = obj11;
  const obj12 = {
    key: "nodeType",
    get() {
      return module_183.default.ELEMENT_NODE;
    }
  };
  items[11] = obj12;
  const obj13 = {
    key: "nodeValue",
    get() {
      return null;
    },
    set(arg0) {

    }
  };
  items[12] = obj13;
  const obj14 = {
    key: "previousElementSibling",
    get() {
      return module_182.getElementSibling(this, "previous");
    }
  };
  items[13] = obj14;
  const obj15 = {
    key: "scrollHeight",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getScrollSize(nativeElementReference)[1];
      } else {
        return 0;
      }
    }
  };
  items[14] = obj15;
  const obj16 = {
    key: "scrollLeft",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getScrollPosition(nativeElementReference)[0];
      } else {
        return 0;
      }
    }
  };
  items[15] = obj16;
  const obj17 = {
    key: "scrollTop",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getScrollPosition(nativeElementReference)[1];
      } else {
        return 0;
      }
    }
  };
  items[16] = obj17;
  const obj18 = {
    key: "scrollWidth",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getScrollSize(nativeElementReference)[0];
      } else {
        return 0;
      }
    }
  };
  items[17] = obj18;
  const obj19 = {
    key: "tagName",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getTagName(nativeElementReference);
      } else {
        return "";
      }
    }
  };
  items[18] = obj19;
  const obj20 = {
    key: "textContent",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.getTextContent(nativeElementReference);
      } else {
        return "";
      }
    }
  };
  items[19] = obj20;
  const entry = {
    key: "getBoundingClientRect",
    value: function getBoundingClientRect() {
      return _getBoundingClientRect(this, { includeTransform: true });
    }
  };
  items[20] = entry;
  const entry1 = {
    key: "hasPointerCapture",
    value: function hasPointerCapture(arg0) {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        return _default.hasPointerCapture(nativeElementReference, arg0);
      } else {
        return false;
      }
    }
  };
  items[21] = entry1;
  const entry2 = {
    key: "setPointerCapture",
    value: function setPointerCapture(arg0) {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        _default.setPointerCapture(nativeElementReference, arg0);
      }
    }
  };
  items[22] = entry2;
  const entry3 = {
    key: "releasePointerCapture",
    value: function releasePointerCapture(arg0) {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        const result = _default.releasePointerCapture(nativeElementReference, arg0);
      }
    }
  };
  items[23] = entry3;
  return _createClass.default(ReadOnlyElement, items);
})(module_183.default);

export default closure_11;
export const getBoundingClientRect = _getBoundingClientRect;
