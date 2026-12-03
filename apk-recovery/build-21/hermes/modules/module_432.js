// Module ID: 432
// Function ID: 6029
// Dependencies: [76, 8, 9, 14, 19, 112, 81, 78, 384, 114, 288]

// Module 432
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod81 from "module_81" /* 81 */;
import View2 from "View" /* 112 */;
import react2 from "react" /* 114 */;
import Image2 from "Image" /* 384 */;
import Fragment from "Fragment" /* 288 */;

let array, defaultResult1, length;

let closure_0 = ["children", "style", "imageStyle", "imageRef", "importantForAccessibility"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const View = _interopDefault(View2);
const module_81 = _interopDefault(_mod81);
const module_78 = _interopDefault(_mod78);
const Image = _interopDefault(Image2);
const react = _interopNamespace(react2);
let closure_11 = ((Component) => {
  class ImageBackground {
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
      defaultResult1._viewRef = null;
      defaultResult1._captureRef = (_viewRef) => {
        defaultResult1._viewRef = _viewRef;
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(ImageBackground, Component);
  const entry = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      const _viewRef = this._viewRef;
      if (_viewRef) {
        _viewRef.setNativeProps(arg0);
      }
    }
  };
  let items = [entry, ];
  const entry1 = {
    key: "render",
    value: function render() {
      let children;
      let height;
      let imageRef;
      let imageStyle;
      let importantForAccessibility;
      let style;
      let width;
      const props = this.props;
      ({ style, importantForAccessibility } = props);
      ({ children, imageStyle, imageRef } = props);
      const defaultResult = _objectWithoutProperties.default(props, ImageBackground);
      const size = module_81.default(style);
      const obj2 = {};
      const jsxs = React.jsxs;
      const jsx = React.jsx;
      const merged = Object.assign(defaultResult);
      obj2["importantForAccessibility"] = importantForAccessibility;
      const items = [module_78.default.absoluteFill, , ];
      const obj3 = { width, height };
      width = undefined;
      if (size != null) {
        width = size.width;
      }
      height = undefined;
      if (size != null) {
        height = size.height;
      }
      items[1] = obj3;
      items[2] = imageStyle;
      obj2["style"] = items;
      obj2["ref"] = imageRef;
      const items1 = [<_default2 />, children];
      return <_default accessibilityIgnoresInvertColors importantForAccessibility={importantForAccessibility} style={style} ref={this._captureRef}>{items1}</_default>;
    }
  };
  items[1] = entry1;
  return _createClass.default(ImageBackground, items);
})(react.Component);

export default closure_11;
