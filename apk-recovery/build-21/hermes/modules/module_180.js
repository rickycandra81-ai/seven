// Module ID: 180
// Function ID: 2222
// Dependencies: [8, 9, 14, 19, 167, 181]

// Module 180
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod181 from "module_181" /* 181 */;
import module_167 from "module_167" /* 167 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp3 = ((arg0) => {
  class DOMRect {
    constructor() {
      DOMRect.default(this, DOMRect);
      return _callSuper.default(this, DOMRect, arguments);
    }
  }
  _inherits.default(DOMRect, arg0);
  const items = [, , , ];
  const obj = {
    key: "x",
    get() {
      return this.__getInternalX();
    },
    set(arg0) {
      this.__setInternalX(arg0);
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "y",
    get() {
      return this.__getInternalY();
    },
    set(arg0) {
      this.__setInternalY(arg0);
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "width",
    get() {
      return this.__getInternalWidth();
    },
    set(arg0) {
      this.__setInternalWidth(arg0);
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "height",
    get() {
      return this.__getInternalHeight();
    },
    set(arg0) {
      this.__setInternalHeight(arg0);
    }
  };
  items[3] = obj4;
  const entry = {
    key: "fromRect",
    value: function fromRect(arg0) {
      if (arg0) {
        const prototype2 = tmp.prototype;
        const self3 = this;
        const self4 = this;
        const tmp2 = new DOMRect(arg0.x, arg0.y, arg0.width, arg0.height);
        return tmp2;
      } else {
        const prototype = tmp.prototype;
        const self = this;
        const self2 = this;
        const tmp4 = new DOMRect();
        return tmp4;
      }
    }
  };
  const items1 = [entry];
  return _createClass.default(DOMRect, items, items1);
})(_mod181);
let closure_4 = tmp3;
let obj2 = {
  clone(arg0) {
    const tmp = new closure_4(arg0.x, arg0.y, arg0.width, arg0.height);
    return tmp;
  }
};
module_167.setPlatformObject(tmp3, obj2);

export default closure_4;
