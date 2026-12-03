// Module ID: 186
// Function ID: 2329
// Dependencies: [8, 9, 157, 144, 129, 169, 177, 130]

// Module 186
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import nullthrows from "nullthrows" /* 130 */;
import _mod157 from "module_157" /* 157 */;
import _mod177 from "module_177" /* 177 */;
import renderElement from "module_144" /* 144 */;
import module_129 from "module_129" /* 129 */;
import create from "create" /* 169 */;

let closure_5;
let closure_6;
let closure_7;
let closure_8;
let closure_9;
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_157 = _interopDefault(_mod157);
const module_177 = _interopDefault(_mod177);
({ measure: closure_5, measureInWindow: closure_6, measureLayout: closure_7, getBoundingClientRect: closure_8, setNativeProps: closure_9 } = nullthrows(module_129.getFabricUIManager()));
function noop() {

}
const defaultResult = nullthrows(module_129.getFabricUIManager());
let closure_11 = (() => {
  class ReactFabricHostComponent {
    constructor(__nativeTag, _viewConfig, __internalInstanceHandle) {
      ReactFabricHostComponent.default(this, ReactFabricHostComponent);
      this.__nativeTag = __nativeTag;
      this._viewConfig = _viewConfig;
      this.__internalInstanceHandle = __internalInstanceHandle;
    }
  }
  const entry = {
    key: "blur",
    value: function blur() {
      const _default = module_157.default;
      _default.blurTextInput(this);
    }
  };
  const items = [entry, , , , , , ];
  const entry1 = {
    key: "focus",
    value: function focus() {
      const _default = module_157.default;
      _default.focusTextInput(this);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "measure",
    value: function measure(arg0) {
      const nodeFromInternalInstanceHandle = renderElement.getNodeFromInternalInstanceHandle(this.__internalInstanceHandle);
      if (nodeFromInternalInstanceHandle != null) {
        closure_1_5(nodeFromInternalInstanceHandle, arg0);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "measureInWindow",
    value: function measureInWindow(arg0) {
      const nodeFromInternalInstanceHandle = renderElement.getNodeFromInternalInstanceHandle(this.__internalInstanceHandle);
      if (nodeFromInternalInstanceHandle != null) {
        closure_1_6(nodeFromInternalInstanceHandle, arg0);
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "measureLayout",
    value: function measureLayout(__internalInstanceHandle, arg1, arg2) {
      let tmp = arg1;
      let tmp2 = arg2;
      if (typeof __internalInstanceHandle !== "number") {
        if (__internalInstanceHandle instanceof ReactFabricHostComponent) {
          const self = this;
          const nodeFromInternalInstanceHandle = renderElement.getNodeFromInternalInstanceHandle(this.__internalInstanceHandle);
          const nodeFromInternalInstanceHandle1 = renderElement.getNodeFromInternalInstanceHandle(__internalInstanceHandle.__internalInstanceHandle);
          if (nodeFromInternalInstanceHandle != null) {
            if (nodeFromInternalInstanceHandle1 != null) {
              const tmp8 = closure_1_7;
              if (tmp2 == null) {
                tmp2 = noop;
              }
              if (tmp == null) {
                tmp = noop;
              }
              tmp8(nodeFromInternalInstanceHandle, nodeFromInternalInstanceHandle1, tmp2, tmp);
            }
          }
        }
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "unstable_getBoundingClientRect",
    value: function unstable_getBoundingClientRect() {
      const nodeFromInternalInstanceHandle = renderElement.getNodeFromInternalInstanceHandle(this.__internalInstanceHandle);
      if (nodeFromInternalInstanceHandle != null) {
        const tmp3 = closure_1_8(nodeFromInternalInstanceHandle, true);
        if (tmp3) {
          const _DOMRect = DOMRect;
          const self = this;
          const self2 = this;
          const dOMRect = new DOMRect(tmp3[0], tmp3[1], tmp3[2], tmp3[3]);
          return dOMRect;
        }
      }
      const dOMRect1 = new DOMRect(0, 0, 0, 0);
      return dOMRect1;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      const obj = create.create(arg0, this._viewConfig.validAttributes);
      const nodeFromInternalInstanceHandle = renderElement.getNodeFromInternalInstanceHandle(this.__internalInstanceHandle);
      if (nodeFromInternalInstanceHandle != null) {
        if (obj != null) {
          closure_1_9(nodeFromInternalInstanceHandle, obj);
        }
      }
    }
  };
  items[6] = entry6;
  return _createClass.default(ReactFabricHostComponent, items);
})();

export default closure_11;
