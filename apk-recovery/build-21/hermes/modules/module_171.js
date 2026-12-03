// Module ID: 171
// Function ID: 2106
// Dependencies: [8, 9, 14, 19, 172, 174, 175, 176, 183, 185]
// Exports: createReactNativeDocument

// Module 171
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod176 from "module_176" /* 176 */;
import _mod183 from "module_183" /* 183 */;
import _mod185 from "module_185" /* 185 */;
import module_172 from "module_172" /* 172 */;
import module_174 from "module_174" /* 174 */;
import renderElement from "module_175" /* 175 */;

function createDocumentElement(arg0, arg1) {
  const reactNativeDocumentElementInstanceHandle = module_174.createReactNativeDocumentElementInstanceHandle();
  const _default1 = new module_176.default(arg0, null, reactNativeDocumentElementInstanceHandle, arg1);
  const _default = module_185.default;
  const result = module_174.setNativeElementReferenceForReactNativeDocumentElementInstanceHandle(reactNativeDocumentElementInstanceHandle, _default.linkRootNode(arg0, reactNativeDocumentElementInstanceHandle));
  const result1 = module_174.setPublicInstanceForReactNativeDocumentElementInstanceHandle(reactNativeDocumentElementInstanceHandle, _default1);
  return _default1;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_176 = _interopDefault(_mod176);
const module_183 = _interopDefault(_mod183);
const module_185 = _interopDefault(_mod185);
let closure_10 = ((module_183) => {
  class ReactNativeDocument {
    constructor(arg0, arg1) {
      ReactNativeDocument.default(this, ReactNativeDocument);
      const items = [arg1, null];
      const defaultResult1 = _callSuper.default(this, ReactNativeDocument, items);
      defaultResult1._documentElement = createDocumentElement(arg0, defaultResult1);
      return defaultResult1;
    }
  }
  _inherits.default(ReactNativeDocument, module_183);
  let items = [, , , , , , , , ];
  const obj = {
    key: "childElementCount",
    get() {
      return 1;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "children",
    get() {
      const items = [this.documentElement];
      return module_172.createHTMLCollection(items);
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "documentElement",
    get() {
      return this._documentElement;
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "firstElementChild",
    get() {
      return this.documentElement;
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "lastElementChild",
    get() {
      return this.documentElement;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "nodeName",
    get() {
      return "#document";
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "nodeType",
    get() {
      return module_183.default.DOCUMENT_NODE;
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "nodeValue",
    get() {
      return null;
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "textContent",
    get() {
      return null;
    }
  };
  items[8] = obj9;
  return _createClass.default(ReactNativeDocument, items);
})(module_183.default);

export default closure_10;
export function createReactNativeDocument(containerTag) {
  const tmp = new closure_10(containerTag, renderElement.createReactNativeDocumentInstanceHandle(containerTag));
  return tmp;
}
