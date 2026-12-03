// Module ID: 107
// Function ID: 1586
// Dependencies: [8, 9, 108, 109]

// Module 107
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _classPrivateFieldBase2 from "_classPrivateFieldBase" /* 108 */;
import _classPrivateFieldKey from "_classPrivateFieldKey" /* 109 */;

function allocate(arg0, arg1) {
  let tmp = arg0[arg1];
  if (tmp == null) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    const set = new Set();
    arg0[arg1] = set;
    tmp = set;
  }
  return tmp;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _classPrivateFieldBase = _interopDefault(_classPrivateFieldBase2);
let closure_3 = _classPrivateFieldKey("registry");
let closure_4 = (() => {
  class EventEmitter {
    constructor() {
      EventEmitter.default(this, EventEmitter);
      Object.defineProperty(this, closure_1_3, { writable: true, value: undefined });
      _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3] = {};
    }
  }
  const entry = {
    key: "addListener",
    value: function addListener(arg0, listener, context) {
      if (typeof listener !== "function") {
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("EventEmitter.addListener(...): 2nd argument must be a function.");
        throw typeError;
      } else {
        const self = this;
        const obj = allocate(_classPrivateFieldBase.default(this, closure_1_3)[closure_1_3], arg0);
        const obj2 = {
          context,
          listener,
          remove() {
              obj.delete(obj2);
            }
        };
        obj.add(obj2);
        return obj2;
      }
    }
  };
  const items = [entry, , , ];
  const entry1 = {
    key: "emit",
    value: function emit(arg0) {
      const tmp = _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3][arg0];
      if (tmp != null) {
        let num2;
        const length = arguments.length;
        const _Array2 = Array;
        let num = 0;
        if (length > 1) {
          num = length - 1;
        }
        const prototype = _Array2.prototype;
        const self = this;
        const self2 = this;
        const _Array21 = new _Array2(num);
        for (let num2 = 1; num2 < length; num2 = num2 + 1) {
          tmp4[num2 - 1] = arguments[num2];
        }
        const _Array = Array;
        const arr = Array.from(tmp);
        for (const item10029 of arr) {
          let listener = item10029.listener;
          let applyResult = listener.apply(item10029.context, tmp4);
          continue;
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "removeAllListeners",
    value: function removeAllListeners(arg0) {
      const self = this;
      if (arg0 == null) {
        _classPrivateFieldBase.default(self, closure_1_3)[closure_1_3] = {};
      } else {
        delete _classPrivateFieldBase.default(undefined, self, closure_1_3)[closure_1_3][tmp];
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "listenerCount",
    value: function listenerCount(arg0) {
      const tmp = _classPrivateFieldBase.default(this, closure_1_3)[closure_1_3][arg0];
      let num = 0;
      if (tmp != null) {
        num = tmp.size;
      }
      return num;
    }
  };
  items[3] = entry3;
  return _createClass.default(EventEmitter, items);
})();

export default closure_4;
