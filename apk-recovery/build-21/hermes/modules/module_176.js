// Module ID: 176
// Function ID: 2156
// Dependencies: [8, 9, 14, 19, 157, 169, 177, 178, 179, 185]

// Module 176
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod157 from "module_157" /* 157 */;
import _mod177 from "module_177" /* 177 */;
import _mod185 from "module_185" /* 185 */;
import create from "create" /* 169 */;
import module_178 from "module_178" /* 178 */;
import module_179_mod from "module_179" /* 179 */;

let setInstanceHandleResult, setOwnerDocumentResult;

function replaceConstructorWithoutSuper(arg0) {
  class ReactNativeElement {
    constructor(arg0, arg1, arg2, arg3) {
      setOwnerDocumentResult = closure_1_6.setOwnerDocument(this, arg3);
      setInstanceHandleResult = closure_1_6.setInstanceHandle(this, arg2);
      this.__nativeTag = arg0;
      this.__internalInstanceHandle = arg2;
      this.__viewConfig = arg1;
      return;
    }
  }
  ReactNativeElement.prototype = arg0.prototype;
  return ReactNativeElement;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_157 = _interopDefault(_mod157);
const module_177 = _interopDefault(_mod177);
let module_179 = module_179_mod;
module_179 = _interopDefault(module_179);
const module_185 = _interopDefault(_mod185);
function noop() {

}
let closure_10 = replaceConstructorWithoutSuper(((module_179) => {
  class ReactNativeElement {
    constructor(__nativeTag, __viewConfig, __internalInstanceHandle, arg3) {
      ReactNativeElement.default(this, ReactNativeElement);
      const items = [__internalInstanceHandle, arg3];
      const defaultResult1 = _callSuper.default(this, ReactNativeElement, items);
      defaultResult1.__nativeTag = __nativeTag;
      defaultResult1.__internalInstanceHandle = __internalInstanceHandle;
      defaultResult1.__viewConfig = __viewConfig;
      return defaultResult1;
    }
  }
  _inherits.default(ReactNativeElement, module_179);
  let obj = {
    key: "offsetHeight",
    get() {
      return Math.round(module_179.getBoundingClientRect(this, { includeTransform: false }).height);
    }
  };
  let items = [obj, , , , , , , , , , ];
  const obj2 = {
    key: "offsetLeft",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _Math = Math;
        const _default = module_185.default;
        return Math.round(_default.getOffset(nativeElementReference)[2]);
      } else {
        return 0;
      }
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "offsetParent",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        const offset = _default.getOffset(nativeElementReference);
        if (offset[0] != null) {
          return module_178.getPublicInstanceFromInstanceHandle(offset[0]);
        }
      }
      return null;
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "offsetTop",
    get() {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _Math = Math;
        const _default = module_185.default;
        return Math.round(_default.getOffset(nativeElementReference)[1]);
      } else {
        return 0;
      }
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "offsetWidth",
    get() {
      return Math.round(module_179.getBoundingClientRect(this, { includeTransform: false }).width);
    }
  };
  items[4] = obj5;
  const entry = {
    key: "blur",
    value: function blur() {
      const _default = module_157.default;
      _default.blurTextInput(this);
    }
  };
  items[5] = entry;
  const entry1 = {
    key: "focus",
    value: function focus() {
      const _default = module_157.default;
      _default.focusTextInput(this);
    }
  };
  items[6] = entry1;
  const entry2 = {
    key: "measure",
    value: function measure(arg0) {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        _default.measure(nativeElementReference, arg0);
      }
    }
  };
  items[7] = entry2;
  const entry3 = {
    key: "measureInWindow",
    value: function measureInWindow(arg0) {
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        const _default = module_185.default;
        _default.measureInWindow(nativeElementReference, arg0);
      }
    }
  };
  items[8] = entry3;
  const entry4 = {
    key: "measureLayout",
    value: function measureLayout(arg0, arg1, arg2) {
      let tmp = arg1;
      let tmp2 = arg2;
      if (arg0 instanceof ReactNativeElement) {
        const self = this;
        const nativeElementReference = module_178.getNativeElementReference(this);
        const nativeElementReference1 = module_178.getNativeElementReference(arg0);
        if (nativeElementReference != null) {
          if (nativeElementReference1 != null) {
            const measureLayout = _default.measureLayout;
            if (tmp2 == null) {
              tmp2 = noop;
            }
            if (tmp == null) {
              tmp = noop;
            }
            measureLayout(nativeElementReference, nativeElementReference1, tmp2, tmp);
          }
        }
      }
    }
  };
  items[9] = entry4;
  const entry5 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      const obj = create.create(arg0, this.__viewConfig.validAttributes);
      const nativeElementReference = module_178.getNativeElementReference(this);
      if (nativeElementReference != null) {
        if (obj != null) {
          const _default = module_185.default;
          _default.setNativeProps(nativeElementReference, obj);
        }
      }
    }
  };
  items[10] = entry5;
  return _createClass.default(ReactNativeElement, items);
})(module_179.default));

export default closure_10;
