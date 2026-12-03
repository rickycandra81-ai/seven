// Module ID: 233
// Function ID: 3291
// Dependencies: [8, 9, 14, 19, 166]

// Module 233
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod166 from "module_166" /* 166 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((arg0) => {
  class ProgressEvent {
    constructor(arg0, lengthComputable) {
      ProgressEvent.default(this, ProgressEvent);
      const items = [arg0, lengthComputable];
      const defaultResult1 = _callSuper.default(this, ProgressEvent, items);
      lengthComputable = undefined;
      const _Boolean = Boolean;
      if (lengthComputable != null) {
        lengthComputable = lengthComputable.lengthComputable;
      }
      defaultResult1._lengthComputable = _Boolean(lengthComputable);
      let loaded;
      const _Number = Number;
      if (lengthComputable != null) {
        loaded = lengthComputable.loaded;
      }
      defaultResult1._loaded = _Number(loaded) || 0;
      let total;
      const _Number2 = Number;
      _Number(loaded) || 0;
      if (lengthComputable != null) {
        total = lengthComputable.total;
      }
      defaultResult1._total = _Number2(total) || 0;
      _Number2(total) || 0;
      return defaultResult1;
    }
  }
  _inherits.default(ProgressEvent, arg0);
  let items = [, , ];
  const obj = {
    key: "lengthComputable",
    get() {
      return this._lengthComputable;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "loaded",
    get() {
      return this._loaded;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "total",
    get() {
      return this._total;
    }
  };
  items[2] = obj3;
  return _createClass.default(ProgressEvent, items);
})(_mod166);

export default closure_4;
