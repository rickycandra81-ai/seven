// Module ID: 438
// Function ID: 6065
// Dependencies: [76, 67, 8, 9, 14, 19, 412, 78, 89, 439, 112, 411, 114, 288]

// Module 438
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import View2 from "View" /* 112 */;
import _mod411 from "module_411" /* 411 */;
import _mod412 from "module_412" /* 412 */;
import _mod439 from "module_439" /* 439 */;
import get_Version from "get Version" /* 89 */;
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let defaultResult1;

let closure_0 = ["behavior", "children", "contentContainerStyle", "enabled", "keyboardVerticalOffset", "style", "onLayout"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_412 = _interopDefault(_mod412);
const module_78 = _interopDefault(_mod78);
const module_439 = _interopDefault(_mod439);
const View = _interopDefault(View2);
const module_411 = _interopDefault(_mod411);
let react = react_mod;
react = _interopNamespace(react);
let closure_13 = ((Component) => {
  class KeyboardAvoidingView {
    constructor(arg0) {
      defaultResult = closure_1_3.default(this, closure_0);
      items = [];
      items[0] = Component;
      defaultResult1 = closure_1_5.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1._frame = null;
      defaultResult1._keyboardEvent = null;
      defaultResult1._subscriptions = [];
      defaultResult1._initialFrameHeight = 0;
      defaultResult1._bottom = 0;
      defaultResult1._onKeyboardChange = (_keyboardEvent) => {
        defaultResult1._keyboardEvent = _keyboardEvent;
        const result = defaultResult1._updateBottomIfNecessary();
      };
      defaultResult1._onKeyboardHide = (arg0) => {
        defaultResult1._keyboardEvent = null;
        const result = defaultResult1._updateBottomIfNecessary();
      };
      defaultResult1._onLayout = (() => {
        closure_0 = _asyncToGenerator.default(async (arg0) => {
          arg0.persist();
          const _frame = closure_0._frame;
          closure_0._frame = arg0.nativeEvent.layout;
          if (!closure_0._initialFrameHeight) {
            closure_0._initialFrameHeight = closure_0._frame.height;
          }
          if (!_frame) {
            await closure_0._updateBottomIfNecessary();
          }
          if (closure_0.props.onLayout) {
            const props = closure_0.props;
            props.onLayout(arg0);
          }
        });
        return function(arg0) {
          return closure_0(...arguments);
        };
      })();
      defaultResult1._setBottom = (_bottom) => {
        let flag = defaultResult1.props.enabled;
        if (flag == null) {
          flag = true;
        }
        defaultResult1._bottom = _bottom;
        if (flag) {
          const obj = { bottom: _bottom };
          defaultResult1.setState(obj);
        }
      };
      defaultResult1._updateBottomIfNecessary = closure_1_2.default(async () => {
        let duration;
        let easing;
        let num2;
        let obj2;
        if (defaultResult1._keyboardEvent == null) {
          defaultResult1._setBottom(0);
        } else {
          const _keyboardEvent = defaultResult1._keyboardEvent;
          ({ duration, easing } = _keyboardEvent);
          const tmp8 = await closure_1_0._relativeKeyboardHeight(_keyboardEvent.endCoordinates);
          if (defaultResult1._bottom !== tmp8) {
            defaultResult1._setBottom(tmp8);
            let flag = defaultResult1.props.enabled;
            if (flag == null) {
              flag = true;
            }
            if (flag) {
              if (duration) {
                if (easing) {
                  const obj = { duration: num2, update: obj2 };
                  let num = 10;
                  num2 = 10;
                  const configureNext = module_412.default.configureNext;
                  const _default = module_412.default;
                  if (duration > 10) {
                    num2 = duration;
                  }
                  obj2 = { duration: num, type: module_412.default.Types[easing] || "keyboard" };
                  if (duration > num) {
                    num = duration;
                  }
                  configureNext(obj);
                }
              }
            }
          }
        }
      });
      defaultResult1.state = { bottom: 0 };
      defaultResult1.viewRef = closure_1_11.createRef();
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(KeyboardAvoidingView, Component);
  const entry = {
    key: "_relativeKeyboardHeight",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function(arg0) {
        const self = this;
        if (obj) {
          return obj.resume();
        } else {
          const _frame = self._frame;
          if (_frame) {
            if (arg0) {
              let num2 = self.props.keyboardVerticalOffset;
              const screenY = arg0.screenY;
              if (num2 == null) {
                num2 = 0;
              }
              const diff = screenY - num2;
              if (self.props.behavior === "height") {
                const _Math2 = Math;
                return Math.max(self.state.bottom + _frame.y + _frame.height - diff, 0);
              } else {
                const _Math = Math;
                return Math.max(_frame.y + _frame.height - diff, 0);
              }
            }
          }
          return 0;
        }
      });
      return function _relativeKeyboardHeight(endCoordinates) {
        return closure_0(...arguments);
      };
    })()
  };
  let items = [entry, , , , ];
  const entry1 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(arg0, bottom) {
      const self = this;
      let flag = this.props.enabled;
      if (flag == null) {
        flag = true;
      }
      if (flag) {
        if (self._bottom !== bottom.bottom) {
          const obj = { bottom: self._bottom };
          self.setState(obj);
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const self = this;
      const _default = module_411.default;
      if (!_default.isVisible()) {
        self._keyboardEvent = null;
        self._setBottom(0);
      }
      const items = [, ];
      const _default2 = module_411.default;
      items[0] = _default2.addListener("keyboardDidHide", self._onKeyboardChange);
      const _default3 = module_411.default;
      items[1] = _default3.addListener("keyboardDidShow", self._onKeyboardChange);
      self._subscriptions = items;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const _subscriptions = this._subscriptions;
      const item = _subscriptions.forEach((remove) => {
        remove.remove();
      });
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "render",
    value: function render() {
      let _default3;
      let _default6;
      let _default8;
      let behavior;
      let children;
      let enabled;
      let keyboardVerticalOffset;
      let obj6;
      let obj8;
      let onLayout;
      let style;
      const self = this;
      const props = this.props;
      ({ behavior, children, enabled } = props);
      let flag = true;
      const contentContainerStyle = props.contentContainerStyle;
      if (enabled !== undefined) {
        flag = enabled;
      }
      ({ keyboardVerticalOffset, style, onLayout } = props);
      const defaultResult = _objectWithoutProperties.default(props, KeyboardAvoidingView);
      let num = 0;
      if (flag === true) {
        num = self.state.bottom;
      }
      if ("height" === behavior) {
        let tmp20;
        if (self._frame != null) {
          if (self.state.bottom > 0) {
            tmp20 = { height: self._initialFrameHeight - num, flex: 0 };
            const obj2 = { height: self._initialFrameHeight - num, flex: 0 };
          }
        }
        const obj3 = { ref: self.viewRef, style: _default8.compose(style, tmp20), onLayout: self._onLayout };
        const jsx5 = React2.jsx;
        const _default7 = View.default;
        _default8 = module_78.default;
        const merged = Object.assign(defaultResult);
        obj3["children"] = children;
        return jsx5(_default7, obj3);
      } else if ("position" === behavior) {
        const obj4 = { ref: self.viewRef, style, onLayout: self._onLayout };
        const jsx3 = React2.jsx;
        const _default4 = View.default;
        const merged1 = Object.assign(defaultResult);
        const obj5 = { style: _default6.compose(contentContainerStyle, obj6), children };
        const jsx4 = React2.jsx;
        const _default5 = View.default;
        _default6 = module_78.default;
        obj6 = { bottom: num };
        obj4["children"] = jsx4(_default5, obj5);
        return jsx3(_default4, obj4);
      } else if ("padding" === behavior) {
        const obj7 = { ref: self.viewRef, style: _default3.compose(style, obj8), onLayout: self._onLayout };
        const jsx2 = React2.jsx;
        const _default2 = View.default;
        _default3 = module_78.default;
        obj8 = { paddingBottom: num };
        const merged2 = Object.assign(defaultResult);
        obj7["children"] = children;
        return jsx2(_default2, obj7);
      } else {
        const obj = { style };
        ({ viewRef: obj.ref, _onLayout: obj.onLayout } = self);
        const jsx = React2.jsx;
        const merged3 = Object.assign(defaultResult);
        obj["children"] = children;
        return <_default style={style} />;
      }
    }
  };
  items[4] = entry4;
  return _createClass.default(KeyboardAvoidingView, items);
})(react.Component);

export default closure_13;
