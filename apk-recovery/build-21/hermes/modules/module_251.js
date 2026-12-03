// Module ID: 251
// Function ID: 3525
// Dependencies: [8, 9, 14, 19, 166]

// Module 251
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
  class MessageEvent {
    constructor(arg0, data) {
      MessageEvent.default(this, MessageEvent);
      const items = [arg0, data];
      const defaultResult1 = _callSuper.default(this, MessageEvent, items);
      data = undefined;
      if (data != null) {
        data = data.data;
      }
      defaultResult1._data = data;
      let str;
      const _String = String;
      if (data != null) {
        str = data.origin;
      }
      if (str == null) {
        str = "";
      }
      defaultResult1._origin = _String(str);
      let str2;
      const _String2 = String;
      if (data != null) {
        str2 = data.lastEventId;
      }
      if (str2 == null) {
        str2 = "";
      }
      defaultResult1._lastEventId = _String2(str2);
      return defaultResult1;
    }
  }
  _inherits.default(MessageEvent, arg0);
  let items = [, , ];
  const obj = {
    key: "data",
    get() {
      return this._data;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "origin",
    get() {
      return this._origin;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "lastEventId",
    get() {
      return this._lastEventId;
    }
  };
  items[2] = obj3;
  return _createClass.default(MessageEvent, items);
})(_mod166);

export default closure_4;
