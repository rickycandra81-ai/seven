// Module ID: 478
// Function ID: 6393
// Dependencies: [8, 9, 242, 479, 89, 480]

// Module 478
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod242 from "module_242" /* 242 */;
import _mod479 from "module_479" /* 479 */;
import AppState2 from "AppState" /* 480 */;
import get_Version from "get Version" /* 89 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_242 = _interopDefault(_mod242);
const module_479 = _interopDefault(_mod479);
const AppState = _interopDefault(AppState2);
const tmp4 = (() => {
  class AppStateImpl {
    constructor() {
      const self = this;
      AppStateImpl.default(this, self);
      this.currentState = null;
      if (AppState.default == null) {
        self.isAvailable = false;
      } else {
        self.isAvailable = true;
        const prototype = _default.prototype;
        const self2 = this;
        const self3 = this;
        const _default1 = new _default(null);
        self._emitter = _default1;
        const _default2 = AppState.default;
        self.currentState = _default2.getConstants().initialAppState;
        let c2 = false;
        _default1.addListener("appStateDidChange", (app_state) => {
          c2 = true;
          self.currentState = app_state.app_state;
        });
        const _default3 = AppState.default;
        const currentAppState = _default3.getCurrentAppState((app_state) => {
          const tmp = c2;
          if (!tmp) {
            if (self.currentState !== app_state.app_state) {
              self.currentState = app_state.app_state;
              _default1.emit("appStateDidChange", app_state);
            }
          }
        }, module_479.default);
      }
    }
  }
  const entry = {
    key: "addEventListener",
    value: function addEventListener(arg0, arg1) {
      let closure_0 = arg0;
      const _emitter = this._emitter;
      if (_emitter == null) {
        const _Error2 = Error;
        const prototype2 = Error.prototype;
        const self3 = this;
        const self4 = this;
        const error = new Error("Cannot use AppState when `isAvailable` is false.");
        throw error;
      } else if ("change" === arg0) {
        let closure_1 = arg1;
        return _emitter.addListener("appStateDidChange", (app_state) => {
          closure_1(app_state.app_state);
        });
      } else if ("memoryWarning" === arg0) {
        return _emitter.addListener("memoryWarning", arg1);
      } else {
        if ("blur" !== arg0) {
          if ("focus" !== arg0) {
            const _Error = Error;
            const self = this;
            const self2 = this;
            const error1 = new Error("Trying to subscribe to unknown event: " + arg0);
            throw error1;
          }
        }
        let closure_2 = arg1;
        return _emitter.addListener("appStateFocusChange", (arg0) => {
          if (closure_0 === "blur") {
            if (!arg0) {
              closure_2();
            }
          }
          if (closure_0 === "focus") {
            if (arg0) {
              closure_2();
            }
          }
        });
      }
    }
  };
  const items = [entry];
  return _createClass.default(AppStateImpl, items);
})();
let closure_5 = new tmp4();
new tmp4();

export default closure_5;
