// Module ID: 425
// Function ID: 5963
// Dependencies: [8, 9, 14, 19, 88, 89, 426, 428, 51, 114]

// Module 425
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _mod88 from "module_88" /* 88 */;
import react from "react" /* 114 */;
import StatusBarManager2 from "StatusBarManager" /* 426 */;
import _mod428 from "module_428" /* 428 */;
import get_Version from "get Version" /* 89 */;

let str;
function mergePropsStack(arg0, defaultResult) {
  const reduce = arg0.reduce;
  const obj = {};
  const merged = Object.assign(defaultResult);
  return reduce((arg0, obj) => {
    for (const key10005 in obj) {
      if (obj[key10005] == null) {
        continue;
      } else {
        arg0[key10005] = obj[key10005];
        continue;
      }
      continue;
    }
    return arg0;
  }, obj);
}
function createStackEntry(animated) {
  let tmp;
  let tmp2;
  let tmp3;
  let flag = animated.animated;
  if (flag == null) {
    flag = false;
  }
  let str = animated.showHideTransition;
  if (str == null) {
    str = "fade";
  }
  const obj = { backgroundColor: tmp, barStyle: tmp2, translucent: animated.translucent, hidden: tmp3, networkActivityIndicatorVisible: animated.networkActivityIndicatorVisible };
  tmp = null;
  if (animated.backgroundColor != null) {
    tmp = { value: animated.backgroundColor, animated: flag };
    const obj2 = { value: animated.backgroundColor, animated: flag };
  }
  tmp2 = null;
  if (animated.barStyle != null) {
    tmp2 = { value: animated.barStyle, animated: flag };
    const obj3 = { value: animated.barStyle, animated: flag };
  }
  tmp3 = null;
  if (animated.hidden != null) {
    tmp3 = { value: animated.hidden, animated: flag, transition: str };
    const obj4 = { value: animated.hidden, animated: flag, transition: str };
  }
  return obj;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_88 = _interopDefault(_mod88);
_interopDefault(StatusBarManager2);
const StatusBarManager = _interopDefault(_mod428);
const invariant = _interopDefault(invariant2);
const tmp6 = ((Component) => {
  class StatusBar {
    constructor() {
      let num;
      _classCallCheck.default(this, StatusBar);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, StatusBar, items);
      defaultResult1._stackEntry = null;
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(StatusBar, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {
      this._stackEntry = StatusBar.pushStackEntry(this.props);
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this._stackEntry != null) {
        StatusBar.popStackEntry(tmp._stackEntry);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      const self = this;
      if (this._stackEntry != null) {
        self._stackEntry = StatusBar.replaceStackEntry(self._stackEntry, self.props);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "render",
    value: function render() {
      return null;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "setHidden",
    value: function setHidden(value, arg1) {
      StatusBar._defaultProps.hidden.value = value;
      const _default = StatusBarManager.default;
      _default.setHidden(value);
    }
  };
  const items1 = [entry4, , , , , , , ];
  const entry5 = {
    key: "setBarStyle",
    value: function setBarStyle(value, arg1) {
      StatusBar._defaultProps.barStyle.value = value;
      const _default = StatusBarManager.default;
      _default.setStyle(value);
    }
  };
  items1[1] = entry5;
  const entry6 = {
    key: "setNetworkActivityIndicatorVisible",
    value: function setNetworkActivityIndicatorVisible(arg0) {
      console.warn("`setNetworkActivityIndicatorVisible` is only available on iOS");
    }
  };
  items1[2] = entry6;
  const entry7 = {
    key: "setBackgroundColor",
    value: function setBackgroundColor(value, arg1) {
      const tmp = arg1 || false;
      StatusBar._defaultProps.backgroundColor.value = value;
      const defaultResult = module_88.default(value);
      if (defaultResult == null) {
        const _console = console;
        const _String = String;
        const _HermesInternal = HermesInternal;
        console.warn("`StatusBar.setBackgroundColor`: Color " + String(value) + " parsed to null or undefined");
      } else {
        invariant.default(typeof defaultResult === "number", "Unexpected color given for StatusBar.setBackgroundColor");
        const _default = StatusBarManager.default;
        _default.setColor(defaultResult, tmp);
      }
    }
  };
  items1[3] = entry7;
  const entry8 = {
    key: "setTranslucent",
    value: function setTranslucent(translucent) {
      StatusBar._defaultProps.translucent = translucent;
      const _default = StatusBarManager.default;
      _default.setTranslucent(translucent);
    }
  };
  items1[4] = entry8;
  const entry9 = {
    key: "pushStackEntry",
    value: function pushStackEntry(props) {
      const tmp = createStackEntry(props);
      const _propsStack = StatusBar._propsStack;
      _propsStack.push(tmp);
      StatusBar._updatePropsStack();
      return tmp;
    }
  };
  items1[5] = entry9;
  const entry10 = {
    key: "popStackEntry",
    value: function popStackEntry(_stackEntry) {
      const _propsStack = StatusBar._propsStack;
      const index = _propsStack.indexOf(_stackEntry);
      if (index !== -1) {
        const _propsStack1 = StatusBar._propsStack;
        _propsStack1.splice(index, 1);
      }
      StatusBar._updatePropsStack();
    }
  };
  items1[6] = entry10;
  const entry11 = {
    key: "replaceStackEntry",
    value: function replaceStackEntry(_stackEntry, props) {
      const tmp = createStackEntry(props);
      const _propsStack = StatusBar._propsStack;
      const index = _propsStack.indexOf(_stackEntry);
      if (index !== -1) {
        StatusBar._propsStack[index] = tmp;
      }
      StatusBar._updatePropsStack();
      return tmp;
    }
  };
  items1[7] = entry11;
  return _createClass.default(StatusBar, items, items1);
})(_interopNamespace(react).Component);
const _updateImmediate = tmp6;
tmp6._propsStack = [];
let obj2 = { backgroundColor: str, barStyle: "default", translucent: false, hidden: false, networkActivityIndicatorVisible: false };
let _default = StatusBarManager.default;
str = _default.getConstants().DEFAULT_BACKGROUND_COLOR;
if (str == null) {
  str = "black";
}
tmp6._defaultProps = createStackEntry(obj2);
tmp6._updateImmediate = null;
tmp6._currentValues = null;
let _default2 = StatusBarManager.default;
tmp6.currentHeight = _default2.getConstants().HEIGHT;
tmp6._updatePropsStack = () => {
  clearImmediate(_updateImmediate._updateImmediate);
  _updateImmediate._updateImmediate = setImmediate(() => {
    const _currentValues = _updateImmediate._currentValues;
    const tmp = mergePropsStack(_updateImmediate._propsStack, _updateImmediate._defaultProps);
    const _default = StatusBarManager.default;
    _default.setStyle(tmp.barStyle.value);
    const defaultResult = module_88.default(tmp.backgroundColor.value);
    if (defaultResult == null) {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("`StatusBar._updatePropsStack`: Color " + tmp.backgroundColor.value + " parsed to null or undefined");
    } else {
      invariant.default(typeof defaultResult === "number", "Unexpected color given in StatusBar._updatePropsStack");
      const _default2 = StatusBarManager.default;
      _default2.setColor(defaultResult, tmp.backgroundColor.animated);
    }
    if (!_currentValues) {
      const _default3 = StatusBarManager.default;
      _default3.setHidden(tmp.hidden.value);
    } else {
      let value;
      if (_currentValues.hidden != null) {
        value = iter.value;
      }
    }
    if (_currentValues) {
      _updateImmediate._currentValues = tmp;
    }
    const _default4 = StatusBarManager.default;
    _default4.setTranslucent(tmp.translucent);
  });
};
let closure_8 = tmp6;

export default closure_8;
