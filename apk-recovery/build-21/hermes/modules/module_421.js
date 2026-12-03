// Module ID: 421
// Function ID: 5917
// Dependencies: [76, 8, 9, 14, 19, 89, 367, 114, 288]

// Module 421
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react2 from "react" /* 114 */;
import get_VirtualizedList from "get VirtualizedList" /* 367 */;
import get_Version from "get Version" /* 89 */;
import Fragment from "Fragment" /* 288 */;

let closure_0 = ["stickySectionHeadersEnabled"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const get_VirtualizedList2 = _interopDefault(get_VirtualizedList);
const react = _interopNamespace(react2);
const VirtualizedSectionList = get_VirtualizedList2.default.VirtualizedSectionList;
let closure_8 = ((PureComponent) => {
  class SectionList {
    constructor() {
      let defaultResult1;
      let num;
      _classCallCheck.default(this, defaultResult1);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1._captureRef = (_wrapperListRef) => {
        defaultResult1._wrapperListRef = _wrapperListRef;
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(SectionList, PureComponent);
  const entry = {
    key: "scrollToLocation",
    value: function scrollToLocation(arg0) {
      if (this._wrapperListRef != null) {
        const _wrapperListRef = this._wrapperListRef;
        _wrapperListRef.scrollToLocation(arg0);
      }
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "recordInteraction",
    value: function recordInteraction() {
      let _wrapperListRef = this._wrapperListRef;
      if (_wrapperListRef) {
        const _wrapperListRef2 = this._wrapperListRef;
        _wrapperListRef = _wrapperListRef2.getListRef();
      }
      if (_wrapperListRef) {
        _wrapperListRef.recordInteraction();
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "flashScrollIndicators",
    value: function flashScrollIndicators() {
      let _wrapperListRef = this._wrapperListRef;
      if (_wrapperListRef) {
        const _wrapperListRef2 = this._wrapperListRef;
        _wrapperListRef = _wrapperListRef2.getListRef();
      }
      if (_wrapperListRef) {
        const result = _wrapperListRef.flashScrollIndicators();
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "getScrollResponder",
    value: function getScrollResponder() {
      let _wrapperListRef = this._wrapperListRef;
      if (_wrapperListRef) {
        const _wrapperListRef2 = this._wrapperListRef;
        _wrapperListRef = _wrapperListRef2.getListRef();
      }
      return _wrapperListRef ? _wrapperListRef.getScrollResponder() : undefined;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getScrollableNode",
    value: function getScrollableNode() {
      let _wrapperListRef = this._wrapperListRef;
      if (_wrapperListRef) {
        const _wrapperListRef2 = this._wrapperListRef;
        _wrapperListRef = _wrapperListRef2.getListRef();
      }
      return _wrapperListRef ? _wrapperListRef.getScrollableNode() : undefined;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      let _wrapperListRef = this._wrapperListRef;
      if (_wrapperListRef) {
        const _wrapperListRef2 = this._wrapperListRef;
        _wrapperListRef = _wrapperListRef2.getListRef();
      }
      if (_wrapperListRef) {
        _wrapperListRef.setNativeProps(arg0);
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "render",
    value: function render() {
      const props = this.props;
      let flag = props.stickySectionHeadersEnabled;
      const defaultResult = _objectWithoutProperties.default(props, SectionList);
      if (flag == null) {
        flag = false;
      }
      const obj = {};
      const jsx = React.jsx;
      const merged = Object.assign(defaultResult);
      obj["stickySectionHeadersEnabled"] = flag;
      obj["ref"] = this._captureRef;
      obj["getItemCount"] = function getItemCount(arg0) {
        return arg0.length;
      };
      obj["getItem"] = function getItem(arg0, arg1) {
        return arg0[arg1];
      };
      return <VirtualizedSectionList />;
    }
  };
  items[6] = entry6;
  return _createClass.default(SectionList, items);
})(react.PureComponent);

export default closure_8;
