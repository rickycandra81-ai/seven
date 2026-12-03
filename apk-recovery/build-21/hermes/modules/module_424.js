// Module ID: 424
// Function ID: 5941
// Dependencies: [76, 8, 9, 14, 19, 78, 410, 425, 112, 430, 130, 114, 288]

// Module 424
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import View2 from "View" /* 112 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod410 from "module_410" /* 410 */;
import _mod425 from "module_425" /* 425 */;
import AndroidDrawerLayout from "AndroidDrawerLayout" /* 430 */;
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let array, defaultResult1, length;

let closure_0 = ["drawerBackgroundColor", "onDrawerStateChanged", "renderNavigationView", "onDrawerOpen", "onDrawerClose"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_78 = _interopDefault(_mod78);
const module_410 = _interopDefault(_mod410);
const module_425 = _interopDefault(_mod425);
const View = _interopDefault(View2);
let closure_10 = _interopDefault(AndroidDrawerLayout);
const nullthrows = _interopDefault(nullthrows2);
let react = react_mod;
react = _interopNamespace(react);
let closure_14 = ["Idle", "Dragging", "Settling"];
const _default = module_78.default;
let obj2 = { height: module_425.default.currentHeight };
const rect = { position: "absolute", top: 0, left: 0, right: 0, height: module_425.default.currentHeight, backgroundColor: "rgba(0, 0, 0, 0.251)" };
const tmp8 = ((Component) => {
  function get() {
    console.warn("Setting DrawerLayoutAndroid drawerPosition using `DrawerLayoutAndroid.positions` is deprecated. Instead pass the string value \"left\" or \"right\"");
    return { Left: "left", Right: "right" };
  }
  class DrawerLayoutAndroid {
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
      defaultResult1._nativeRef = closure_1_12.createRef();
      defaultResult1.state = { drawerOpened: false };
      defaultResult1._onDrawerSlide = (arg0) => {
        if (defaultResult1.props.onDrawerSlide) {
          const props = defaultResult1.props;
          props.onDrawerSlide(arg0);
        }
        if (defaultResult1.props.keyboardDismissMode === "on-drag") {
          module_410.default();
        }
      };
      defaultResult1._onDrawerOpen = () => {
        defaultResult1.setState({ drawerOpened: true });
        if (defaultResult1.props.onDrawerOpen) {
          const props = defaultResult1.props;
          props.onDrawerOpen();
        }
      };
      defaultResult1._onDrawerClose = () => {
        defaultResult1.setState({ drawerOpened: false });
        if (defaultResult1.props.onDrawerClose) {
          const props = defaultResult1.props;
          props.onDrawerClose();
        }
      };
      defaultResult1._onDrawerStateChanged = (arg0) => {
        if (defaultResult1.props.onDrawerStateChanged) {
          const props = defaultResult1.props;
          props.onDrawerStateChanged(closure_2_14[arg0.nativeEvent.drawerState]);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(DrawerLayoutAndroid, Component);
  const entry = {
    key: "render",
    value: function render() {
      let items2;
      let onDrawerClose;
      let onDrawerOpen;
      let onDrawerStateChanged;
      const self = this;
      const props = this.props;
      const drawerBackgroundColor = props.drawerBackgroundColor;
      let str = "white";
      if (drawerBackgroundColor !== undefined) {
        str = drawerBackgroundColor;
      }
      ({ onDrawerStateChanged, onDrawerOpen, onDrawerClose } = props);
      const renderNavigationView = props.renderNavigationView;
      let jsxResult2 = self.props.statusBarBackgroundColor != null;
      const items = [closure_1_15.drawerSubview, ];
      const obj2 = { width: self.props.drawerWidth, backgroundColor: str };
      items[1] = obj2;
      let str2 = "none";
      const jsxs = React2.jsxs;
      const defaultResult = _objectWithoutProperties.default(props, DrawerLayoutAndroid);
      if (self.state.drawerOpened) {
        str2 = "auto";
      }
      const items1 = [renderNavigationView(), ];
      const jsxResult = jsxResult2 && <View.default style={closure_1_15.drawerStatusBar} />;
      items1[1] = jsxResult;
      let jsxResult1 = jsxResult2;
      const jsxs2 = React2.jsxs;
      const _default2 = View.default;
      const jsxsResult = <_default style={items} pointerEvents={str2} collapsable={false}>{items1}</_default>;
      const obj4 = { style: closure_1_15.mainSubview, collapsable: false, children: items2 };
      if (jsxResult2) {
        jsxResult1 = <module_425.default translucent backgroundColor={self.props.statusBarBackgroundColor} />;
      }
      items2 = [jsxResult1, , ];
      if (jsxResult2) {
        const items3 = [closure_1_15.statusBar, ];
        const obj7 = { backgroundColor: self.props.statusBarBackgroundColor };
        items3[1] = obj7;
        jsxResult2 = <View.default style={items3} />;
      }
      items2[1] = jsxResult2;
      items2[2] = self.props.children;
      const obj8 = {};
      const jsxs3 = React2.jsxs;
      const _default3 = closure_1_10.default;
      const jsxs2Result = jsxs2(_default2, obj4);
      const merged = Object.assign(defaultResult);
      obj8["ref"] = self._nativeRef;
      obj8["drawerBackgroundColor"] = str;
      obj8["drawerWidth"] = self.props.drawerWidth;
      obj8["drawerPosition"] = self.props.drawerPosition;
      obj8["drawerLockMode"] = self.props.drawerLockMode;
      const items4 = [closure_1_15.base, self.props.style];
      obj8["style"] = items4;
      obj8["onDrawerSlide"] = self._onDrawerSlide;
      obj8["onDrawerOpen"] = self._onDrawerOpen;
      obj8["onDrawerClose"] = self._onDrawerClose;
      obj8["onDrawerStateChanged"] = self._onDrawerStateChanged;
      const items5 = [jsxs2Result, jsxsResult];
      obj8["children"] = items5;
      return jsxs3(_default3, obj8);
    }
  };
  let items = [entry, , , , , , , , ];
  const entry1 = {
    key: "openDrawer",
    value: function openDrawer() {
      const Commands = AndroidDrawerLayout.Commands;
      Commands.openDrawer(nullthrows.default(this._nativeRef.current));
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "closeDrawer",
    value: function closeDrawer() {
      const Commands = AndroidDrawerLayout.Commands;
      Commands.closeDrawer(nullthrows.default(this._nativeRef.current));
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "blur",
    value: function blur() {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.blur();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "focus",
    value: function focus() {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.focus();
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "measure",
    value: function measure(arg0) {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.measure(arg0);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "measureInWindow",
    value: function measureInWindow(arg0) {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.measureInWindow(arg0);
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "measureLayout",
    value: function measureLayout(arg0, arg1, arg2) {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.measureLayout(arg0, arg1, arg2);
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      const defaultResult = nullthrows.default(this._nativeRef.current);
      defaultResult.setNativeProps(arg0);
    }
  };
  items[8] = entry8;
  let items1 = [{ key: "positions", get }];
  const obj = { key: "positions", get };
  return _createClass.default(DrawerLayoutAndroid, items, items1);
})(react.Component);
let closure_15 = _default.create({ base: { flex: 1, elevation: 16 }, mainSubview: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }, drawerSubview: { position: "absolute", top: 0, bottom: 0 }, statusBar: obj2, drawerStatusBar: rect });
let closure_16 = tmp8;

export default closure_16;
