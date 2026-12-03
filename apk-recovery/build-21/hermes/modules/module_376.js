// Module ID: 376
// Function ID: 5526
// Dependencies: [8, 9, 14, 104, 19, 51, 114]

// Module 376
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import react from "react" /* 114 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const invariant = _interopDefault(invariant2);
let closure_6 = ((PureComponent) => {
  class StateSafePureComponent {
    constructor(arg0) {
      StateSafePureComponent.default(this, StateSafePureComponent);
      const items = [arg0];
      const defaultResult1 = _callSuper.default(this, StateSafePureComponent, items);
      defaultResult1._inAsyncStateUpdate = false;
      const result = defaultResult1._installSetStateHooks();
      return defaultResult1;
    }
  }
  _inherits.default(StateSafePureComponent, PureComponent);
  const entry = {
    key: "setState",
    value: function setState(fn, arg1) {
      const self = this;
      let closure_1 = fn;
      if (typeof fn === "function") {
        const items = [
          (arg0, arg1) => {
              self._inAsyncStateUpdate = true;
              try {
                self._inAsyncStateUpdate = false;
                return closure_1(arg0, arg1);
              } catch (tmp3) {
                self._inAsyncStateUpdate = false;
                throw tmp3;
              }
            },
          arg1
        ];
        _superPropGet.default(self, "setState", self, 3)(items);
      } else {
        const tmp3 = self;
        const items1 = [fn, arg1];
        _superPropGet.default(self, "setState", self, 3)(items1);
      }
    }
  };
  let items = [entry, ];
  const entry1 = {
    key: "_installSetStateHooks",
    value: function _installSetStateHooks() {
      let closure_1;
      let closure_2;
      const self = this;
      ({ props: closure_1, state: closure_2 } = this);
      const obj = {
        get() {
          invariant.default(!self._inAsyncStateUpdate, "\"this.props\" should not be accessed during state updates");
          return closure_1;
        },
        set(arg0) {
          let closure_1 = arg0;
        }
      };
      Object.defineProperty(this, "props", obj);
      const obj2 = {
        get() {
          invariant.default(!self._inAsyncStateUpdate, "\"this.state\" should not be acceessed during state updates");
          return closure_2;
        },
        set(arg0) {
          let closure_2 = arg0;
        }
      };
      Object.defineProperty(this, "state", obj2);
    }
  };
  items[1] = entry1;
  return _createClass.default(StateSafePureComponent, items);
})(_interopNamespace(react).PureComponent);

export default closure_6;
