// Module ID: 252
// Function ID: 3533
// Dependencies: [8, 9, 14, 19, 166]

// Module 252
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
  class CloseEvent {
    constructor(arg0, wasClean) {
      CloseEvent.default(this, CloseEvent);
      const items = [arg0, wasClean];
      const defaultResult1 = _callSuper.default(this, CloseEvent, items);
      wasClean = undefined;
      const _Boolean = Boolean;
      if (wasClean != null) {
        wasClean = wasClean.wasClean;
      }
      defaultResult1._wasClean = _Boolean(wasClean);
      let code;
      const _Number = Number;
      if (wasClean != null) {
        code = wasClean.code;
      }
      defaultResult1._code = _Number(code) || 0;
      let reason;
      _Number(code) || 0;
      if (wasClean != null) {
        reason = wasClean.reason;
      }
      let str = "";
      if (reason != null) {
        const _String = String;
        str = String(wasClean.reason);
      }
      defaultResult1._reason = str;
      return defaultResult1;
    }
  }
  _inherits.default(CloseEvent, arg0);
  let items = [, , ];
  const obj = {
    key: "wasClean",
    get() {
      return this._wasClean;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "code",
    get() {
      return this._code;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "reason",
    get() {
      return this._reason;
    }
  };
  items[2] = obj3;
  return _createClass.default(CloseEvent, items);
})(_mod166);

export default closure_4;
