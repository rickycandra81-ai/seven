// Module ID: 338
// Function ID: 4892
// Dependencies: [8, 9, 14, 104, 19, 323, 339]

// Module 338
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod339 from "module_339" /* 339 */;

let closure_5;
let closure_6;
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
({ connectAnimatedNodes: closure_5, disconnectAnimatedNodes: closure_6 } = get_nativeEventEmitter2.default.API);
let closure_7 = ((arg0) => {
  class AnimatedWithChildren {
    constructor() {
      let num;
      AnimatedWithChildren.default(this, AnimatedWithChildren);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, AnimatedWithChildren, items);
      defaultResult1._children = [];
      return defaultResult1;
    }
  }
  _inherits.default(AnimatedWithChildren, arg0);
  const entry = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const self = this;
      if (!this.__isNative) {
        self.__isNative = true;
        const _children = self._children;
        if (_children.length > 0) {
          let num2;
          for (let num2 = 0; num2 < length; num2 = num2 + 1) {
            let obj = _children[num2];
            let __makeNativeResult = obj.__makeNative(arg0);
            let __getNativeTagResult = self.__getNativeTag();
            let tmp4 = closure_1_5(__getNativeTagResult, obj.__getNativeTag());
          }
        }
      }
      const items = [arg0];
      _superPropGet.default(AnimatedWithChildren, "__makeNative", self, 3)(items);
    }
  };
  let items = [entry, , , , ];
  const entry1 = {
    key: "__addChild",
    value: function __addChild(__makeNative) {
      const self = this;
      if (this._children.length === 0) {
        self.__attach();
      }
      const _children = self._children;
      _children.push(__makeNative);
      if (self.__isNative) {
        __makeNative.__makeNative(self.__getPlatformConfig());
        const __getNativeTagResult = self.__getNativeTag();
        closure_1_5(__getNativeTagResult, __makeNative.__getNativeTag());
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__removeChild",
    value: function __removeChild(__isNative) {
      const self = this;
      const _children = this._children;
      const index = _children.indexOf(__isNative);
      if (index === -1) {
        const _console = console;
        console.warn("Trying to remove a child that doesn't exist");
      } else {
        if (self.__isNative) {
          if (__isNative.__isNative) {
            const __getNativeTagResult = self.__getNativeTag();
            closure_1_6(__getNativeTagResult, __isNative.__getNativeTag());
          }
        }
        const _children1 = self._children;
        _children1.splice(index, 1);
        if (self._children.length === 0) {
          self.__detach();
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "__getChildren",
    value: function __getChildren() {
      return this._children;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__callListeners",
    value: function __callListeners(arg0) {
      const items = [arg0];
      _superPropGet.default(AnimatedWithChildren, "__callListeners", this, 3)(items);
      if (!this.__isNative) {
        let num;
        const _children = this._children;
        const length = _children.length;
        for (let num = 0; num < length; num = num + 1) {
          let obj = _children[num];
          if (obj.__getValue) {
            let __callListenersResult = obj.__callListeners(obj.__getValue());
          }
        }
      }
    }
  };
  items[4] = entry4;
  return _createClass.default(AnimatedWithChildren, items);
})(_mod339);

export default closure_7;
