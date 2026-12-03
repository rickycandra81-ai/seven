// Module ID: 446
// Function ID: 6149
// Name: Modal
// Dependencies: [76, 8, 9, 14, 19, 242, 447, 449, 367, 114, 288, 399, 112, 285, 451, 287, 78, 89]

// Module 446 (Modal)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import get_Version from "get Version" /* 89 */;
import View from "View" /* 112 */;
import react2 from "react" /* 114 */;
import _mod242 from "module_242" /* 242 */;
import react3 from "react" /* 285 */;
import react4 from "react" /* 287 */;
import get_VirtualizedList from "get VirtualizedList" /* 367 */;
import ScrollView from "ScrollView" /* 399 */;
import ModalManager2 from "ModalManager" /* 447 */;
import RCTModalHostView2 from "RCTModalHostView" /* 449 */;
import I18nManager from "I18nManager" /* 451 */;
import Fragment from "Fragment" /* 288 */;

let closure_11;

class Wrapper {
  constructor(ref) {
    const jsx = Fragment.jsx;
    const obj = {};
    ref = ref.ref;
    const merged = Object.assign(_objectWithoutProperties.default(ref, closure_0));
    obj["modalRef"] = ref;
    return <closure_12 />;
  }
}
let closure_0 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_242 = _interopDefault(_mod242);
const ModalManager = _interopDefault(ModalManager2);
const RCTModalHostView = _interopDefault(RCTModalHostView2);
const get_VirtualizedList2 = _interopDefault(get_VirtualizedList);
const react = _interopNamespace(react2);
let closure_8 = ScrollView.default;
let closure_9 = View.default;
const _default = react3.default;
const _default2 = I18nManager.default;
const RootTagContext = react4.RootTagContext;
const _default3 = _mod78.default;
get_Version.default;
const VirtualizedListContextResetter = get_VirtualizedList2.default.VirtualizedListContextResetter;
let c11 = 0;
const tmp7 = ((Component) => {
  let Context;
  let container;
  class Modal {
    constructor(visible) {
      _classCallCheck.default(this, Modal);
      const items = [visible];
      const defaultResult1 = _callSuper.default(this, Modal, items);
      closure_11 = tmp3 + 1;
      defaultResult1._identifier = +closure_11;
      const obj = { isRendered: visible.visible === true };
      defaultResult1.state = obj;
      return defaultResult1;
    }
  }
  _inherits.default(Modal, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {

    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this._eventSubscription) {
        const _eventSubscription = this._eventSubscription;
        _eventSubscription.remove();
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(visible) {
      const self = this;
      if (visible.visible === false) {
        if (self.props.visible === true) {
          const obj = { isRendered: true };
          self.setState(obj);
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_shouldShowModal",
    value: function _shouldShowModal() {
      return this.props.visible === true;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "render",
    value: function render() {
      let Provider;
      let items;
      let jsx2;
      let jsx3;
      let obj4;
      let obj5;
      let str;
      const self = this;
      if (this._shouldShowModal()) {
        const obj = { backgroundColor: str };
        str = "transparent";
        if (self.props.transparent !== true) {
          let str2 = self.props.backdropColor;
          if (str2 == null) {
            str2 = "white";
          }
          str = str2;
        }
        let str3 = self.props.presentationStyle;
        const tmp3 = self.props.animationType || "none";
        if (!str3) {
          str3 = "fullScreen";
          if (self.props.transparent === true) {
            str3 = "overFullScreen";
          }
        }
        const obj3 = { children: jsx3(Provider, obj4) };
        obj4 = { value: null, children: <closure_1_9 {...obj5} /> };
        obj5 = { style: items, collapsable: false, children: self.props.children };
        items = [container.container, obj];
        const jsx = React.jsx;
        ({ jsx: jsx2, jsx: jsx3 } = React);
        Provider = Context.Context.Provider;
        return <_default animationType={tmp3} presentationStyle={str3} transparent={self.props.transparent} hardwareAccelerated={self.props.hardwareAccelerated} onRequestClose={self.props.onRequestClose} onShow={self.props.onShow} onDismiss={function onDismiss() {

        }} ref={self.props.modalRef} visible={self.props.visible} statusBarTranslucent={self.props.statusBarTranslucent} navigationBarTranslucent={self.props.navigationBarTranslucent} identifier={self._identifier} style={closure_1_13.modal} onStartShouldSetResponder={self._shouldSetResponder} supportedOrientations={self.props.supportedOrientations} onOrientationChange={self.props.onOrientationChange} allowSwipeDismissal={self.props.allowSwipeDismissal} testID={self.props.testID}>{jsx2(VirtualizedListContextResetter, obj3)}</_default>;
      } else {
        return null;
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_shouldSetResponder",
    value: function _shouldSetResponder() {
      return true;
    }
  };
  items[5] = entry5;
  return _createClass.default(Modal, items);
})(react.Component);
let closure_12 = tmp7;
tmp7.defaultProps = { visible: true, hardwareAccelerated: false };
tmp7.contextType = RootTagContext;
let str = "left";
if (_default2.getConstants().isRTL) {
  str = "right";
}
let closure_13 = _default3.create({ modal: { position: "absolute" }, container: { [str]: 0, ["top"]: 0, ["flex"]: 1 } });
Wrapper.displayName = "Modal";
Wrapper.Context = VirtualizedListContextResetter;

export default Wrapper;
