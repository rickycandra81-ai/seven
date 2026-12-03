// Module ID: 181
// Function ID: 2237
// Dependencies: [8, 9, 108, 109, 167]

// Module 181
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey2 from "_classPrivateFieldKey" /* 109 */;
import module_167 from "module_167" /* 167 */;

function castToNumber(arg0) {
  let num = 0;
  if (arg0) {
    const _Number = Number;
    num = Number(arg0);
  }
  return num;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
const _classPrivateFieldKey = _interopDefault(_classPrivateFieldKey2);
const field = _classPrivateFieldKey.default("x");
const field2 = _classPrivateFieldKey.default("y");
const field3 = _classPrivateFieldKey.default("width");
const field4 = _classPrivateFieldKey.default("height");
const tmp3 = (() => {
  class DOMRectReadOnly {
    constructor(arg0, arg1, arg2, arg3) {
      DOMRectReadOnly.default(this, DOMRectReadOnly);
      Object.defineProperty(this, closure_1_3, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_4, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_5, { writable: true, value: undefined });
      Object.defineProperty(this, closure_1_6, { writable: true, value: undefined });
      this.__setInternalX(arg0);
      this.__setInternalY(arg1);
      this.__setInternalWidth(arg2);
      this.__setInternalHeight(arg3);
    }
  }
  const items = [, , , , , , , , , , , , , , , , ];
  const obj = {
    key: "x",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "y",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "width",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "height",
    get() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "top",
    get() {
      const tmp = _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
      return tmp < 0 ? tmp2 + tmp : tmp2;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "right",
    get() {
      const tmp = _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
      return tmp < 0 ? tmp2 : tmp2 + tmp;
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "bottom",
    get() {
      const tmp = _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
      return tmp < 0 ? tmp2 : tmp2 + tmp;
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "left",
    get() {
      const tmp = _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
      const tmp2 = _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
      return tmp < 0 ? tmp2 + tmp : tmp2;
    }
  };
  items[7] = obj8;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      const size = { x: this.x, y: this.y, width: this.width, height: this.height, top: this.top, left: this.left, bottom: this.bottom, right: this.right };
      return size;
    }
  };
  items[8] = entry;
  const entry1 = {
    key: "__getInternalX",
    value: function __getInternalX() {
      return _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3];
    }
  };
  items[9] = entry1;
  const entry2 = {
    key: "__getInternalY",
    value: function __getInternalY() {
      return _classPrivateFieldBase.default(this, closure_1_4)[closure_1_4];
    }
  };
  items[10] = entry2;
  const entry3 = {
    key: "__getInternalWidth",
    value: function __getInternalWidth() {
      return _classPrivateFieldBase.default(this, closure_1_5)[closure_1_5];
    }
  };
  items[11] = entry3;
  const entry4 = {
    key: "__getInternalHeight",
    value: function __getInternalHeight() {
      return _classPrivateFieldBase.default(this, closure_1_6)[closure_1_6];
    }
  };
  items[12] = entry4;
  const entry5 = {
    key: "__setInternalX",
    value: function __setInternalX(arg0) {
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_3);
      defaultResult[closure_1_3] = castToNumber(arg0);
    }
  };
  items[13] = entry5;
  const entry6 = {
    key: "__setInternalY",
    value: function __setInternalY(arg0) {
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_4);
      defaultResult[closure_1_4] = castToNumber(arg0);
    }
  };
  items[14] = entry6;
  const entry7 = {
    key: "__setInternalWidth",
    value: function __setInternalWidth(arg0) {
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_5);
      defaultResult[closure_1_5] = castToNumber(arg0);
    }
  };
  items[15] = entry7;
  const entry8 = {
    key: "__setInternalHeight",
    value: function __setInternalHeight(arg0) {
      const defaultResult = _classPrivateFieldBase.default(this, closure_1_6);
      defaultResult[closure_1_6] = castToNumber(arg0);
    }
  };
  items[16] = entry8;
  const entry9 = {
    key: "fromRect",
    value: function fromRect(arg0) {
      if (arg0) {
        const prototype2 = tmp.prototype;
        const self3 = this;
        const self4 = this;
        const tmp2 = new DOMRectReadOnly(arg0.x, arg0.y, arg0.width, arg0.height);
        return tmp2;
      } else {
        const prototype = tmp.prototype;
        const self = this;
        const self2 = this;
        const tmp4 = new DOMRectReadOnly();
        return tmp4;
      }
    }
  };
  const items1 = [entry9];
  return _createClass.default(DOMRectReadOnly, items, items1);
})();
let closure_7 = tmp3;
let obj2 = {
  clone(arg0) {
    const tmp = new closure_7(arg0.x, arg0.y, arg0.width, arg0.height);
    return tmp;
  }
};
module_167.setPlatformObject(tmp3, obj2);

export default closure_7;
