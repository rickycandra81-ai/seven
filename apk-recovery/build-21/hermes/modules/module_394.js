// Module ID: 394
// Function ID: 5700
// Dependencies: [76, 8, 9, 14, 19, 395, 397, 114, 288, 89]

// Module 394
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import get_Version from "get Version" /* 89 */;
import react2 from "react" /* 114 */;
import RCTRefreshControl2 from "RCTRefreshControl" /* 397 */;
import AndroidSwipeRefreshLayout from "AndroidSwipeRefreshLayout" /* 395 */;
import Fragment from "Fragment" /* 288 */;

let Commands, array, defaultResult, defaultResult1, length;

let closure_0 = ["tintColor", "titleColor", "title"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_7 = _interopDefault(AndroidSwipeRefreshLayout);
const RCTRefreshControl = _interopDefault(RCTRefreshControl2);
const react = _interopNamespace(react2);
const _default = get_Version.default;
let closure_9 = ((Component) => {
  class RefreshControl {
    constructor() {
      defaultResult = closure_1_2.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_4.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1._lastNativeRefreshing = false;
      defaultResult1._onRefresh = () => {
        defaultResult1._lastNativeRefreshing = true;
        if (defaultResult1.props.onRefresh) {
          const props = defaultResult1.props;
          props.onRefresh();
        }
        defaultResult1.forceUpdate();
      };
      defaultResult1._setNativeRef = (_nativeRef) => {
        defaultResult1._nativeRef = _nativeRef;
      };
      return defaultResult1;
    }
  }
  _inherits.default(RefreshControl, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {
      this._lastNativeRefreshing = this.props.refreshing;
    }
  };
  let items = [entry, , ];
  const entry1 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(refreshing) {
      const self = this;
      if (this.props.refreshing !== refreshing.refreshing) {
        self._lastNativeRefreshing = self.props.refreshing;
      } else if (self.props.refreshing !== self._lastNativeRefreshing) {
        if (self._nativeRef) {
          Commands = Commands.Commands;
          Commands.setNativeRefreshing(self._nativeRef, self.props.refreshing);
          self._lastNativeRefreshing = self.props.refreshing;
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "render",
    value: function render() {
      let tintColor;
      let title;
      let titleColor;
      const props = this.props;
      ({ tintColor, titleColor, title } = props);
      const obj = {};
      const jsx = React.jsx;
      const merged = Object.assign(_objectWithoutProperties.default(props, RefreshControl));
      obj["ref"] = this._setNativeRef;
      obj["onRefresh"] = this._onRefresh;
      return <_default />;
    }
  };
  items[2] = entry2;
  return _createClass.default(RefreshControl, items);
})(react.Component);

export default closure_9;
