// Module ID: 411
// Function ID: 5852
// Dependencies: [8, 9, 242, 412, 410, 89, 413]

// Module 411
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod242 from "module_242" /* 242 */;
import _mod410 from "module_410" /* 410 */;
import _mod412 from "module_412" /* 412 */;
import KeyboardObserver2 from "KeyboardObserver" /* 413 */;
import get_Version from "get Version" /* 89 */;

let addListenerResult, addListenerResult1, defaultResult;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_242 = _interopDefault(_mod242);
const module_412 = _interopDefault(_mod412);
const module_410 = _interopDefault(_mod410);
const KeyboardObserver = _interopDefault(KeyboardObserver2);
const tmp5 = (() => {
  class KeyboardImpl {
    constructor() {
      self = this;
      defaultResult = KeyboardImpl.default(this, self);
      _default = new closure_1_2.default(null);
      this._emitter = _default;
      addListenerResult = this.addListener("keyboardDidShow", (_currentlyShowing) => {
        self._currentlyShowing = _currentlyShowing;
      });
      addListenerResult1 = this.addListener("keyboardDidHide", (arg0) => {
        self._currentlyShowing = null;
      });
      return;
    }
  }
  const entry = {
    key: "addListener",
    value: function addListener(arg0, arg1, arg2) {
      const _emitter = this._emitter;
      return _emitter.addListener(arg0, arg1);
    }
  };
  const items = [entry, , , , , ];
  const entry1 = {
    key: "removeAllListeners",
    value: function removeAllListeners(arg0) {
      const _emitter = this._emitter;
      _emitter.removeAllListeners(arg0);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "dismiss",
    value: function dismiss() {
      module_410.default();
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "isVisible",
    value: function isVisible() {
      return this._currentlyShowing;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "metrics",
    value: function metrics() {
      const _currentlyShowing = this._currentlyShowing;
      let endCoordinates;
      if (_currentlyShowing != null) {
        endCoordinates = _currentlyShowing.endCoordinates;
      }
      return endCoordinates;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "scheduleLayoutAnimation",
    value: function scheduleLayoutAnimation(arg0) {
      let duration;
      let easing;
      let obj2;
      let str;
      ({ duration, easing } = arg0);
      if (duration != null) {
        if (duration !== 0) {
          const obj = { duration, update: obj2 };
          obj2 = { duration, type: str };
          str = easing != null;
          const configureNext = module_412.default.configureNext;
          const _default = module_412.default;
          if (str) {
            str = module_412.default.Types[easing];
          }
          if (!str) {
            str = "keyboard";
          }
          configureNext(obj);
        }
      }
    }
  };
  items[5] = entry5;
  return _createClass.default(KeyboardImpl, items);
})();
let closure_5 = new tmp5();
new tmp5();

export default closure_5;
