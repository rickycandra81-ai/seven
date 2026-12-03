// Module ID: 912
// Function ID: 9996
// Dependencies: [76, 8, 9, 14, 19, 523, 114, 74, 288]

// Module 912
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react2 from "react" /* 114 */;
import module_523 from "module_523" /* 523 */;
import react_native from "react-native" /* 74 */;
import Fragment from "Fragment" /* 288 */;

let array, defaultResult1, length;

function withDeprecatedNativeEvent(nativeEvent) {
  const obj = {
    get() {
      console.warn("[expo-image]: Accessing event payload through \"nativeEvent\" is deprecated, it is now part of the event object itself");
      return nativeEvent.nativeEvent;
    }
  };
  Object.defineProperty(nativeEvent.nativeEvent, "nativeEvent", obj);
  return nativeEvent.nativeEvent;
}
let closure_0 = ["style", "accessibilityLabel", "alt"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const react = _interopDefault(react2);
let closure_8 = module_523.requireNativeViewManager("ExpoImage");
let closure_9 = ((PureComponent) => {
  class ExpoImage {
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
      defaultResult1.onLoadStart = () => {
        const props = defaultResult1.props;
        const onLoadStart = props.onLoadStart;
        if (onLoadStart != null) {
          onLoadStart();
        }
      };
      defaultResult1.onLoad = (arg0) => {
        const props = defaultResult1.props;
        const onLoad = props.onLoad;
        if (onLoad != null) {
          onLoad(withDeprecatedNativeEvent(arg0));
        }
        defaultResult1.onLoadEnd();
      };
      defaultResult1.onProgress = (arg0) => {
        const props = defaultResult1.props;
        const onProgress = props.onProgress;
        if (onProgress != null) {
          onProgress(withDeprecatedNativeEvent(arg0));
        }
      };
      defaultResult1.onError = (arg0) => {
        const props = defaultResult1.props;
        const onError = props.onError;
        if (onError != null) {
          onError(withDeprecatedNativeEvent(arg0));
        }
        defaultResult1.onLoadEnd();
      };
      defaultResult1.onLoadEnd = () => {
        const props = defaultResult1.props;
        const onLoadEnd = props.onLoadEnd;
        if (onLoadEnd != null) {
          onLoadEnd();
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(ExpoImage, PureComponent);
  const entry = {
    key: "render",
    value: function render() {
      let alt;
      let style;
      const self = this;
      const props = this.props;
      let accessibilityLabel = props.accessibilityLabel;
      ({ style, alt } = props);
      const defaultResult = _objectWithoutProperties.default(props, ExpoImage);
      const StyleSheet = closure_1_6.StyleSheet;
      const flatStyles = StyleSheet.flatten(style);
      delete tmp2.shadowColor;
      delete tmp2.shadowOffset;
      delete tmp2.shadowOpacity;
      delete tmp2.shadowRadius;
      const processColorResult = closure_1_6.processColor(flatStyles.backgroundColor);
      delete tmp2.backgroundColor;
      let tintColor = defaultResult.tintColor;
      const processColor = closure_1_6.processColor;
      if (!tintColor) {
        tintColor = flatStyles.tintColor;
      }
      const processColorResult1 = processColor(tintColor);
      const processColorResult2 = closure_1_6.processColor(flatStyles.borderColor);
      const processColorResult3 = closure_1_6.processColor(flatStyles.borderStartColor);
      const processColorResult4 = closure_1_6.processColor(flatStyles.borderEndColor);
      const processColorResult5 = closure_1_6.processColor(flatStyles.borderLeftColor);
      const obj = {};
      const processColorResult6 = closure_1_6.processColor(flatStyles.borderRightColor);
      const jsx = React.jsx;
      const processColorResult7 = closure_1_6.processColor(flatStyles.borderTopColor);
      const processColorResult8 = closure_1_6.processColor(flatStyles.borderBottomColor);
      const merged = Object.assign(defaultResult);
      const merged1 = Object.assign(flatStyles);
      if (accessibilityLabel == null) {
        accessibilityLabel = alt;
      }
      obj["accessibilityLabel"] = accessibilityLabel;
      obj["style"] = flatStyles;
      obj["onLoadStart"] = self.onLoadStart;
      obj["onLoad"] = self.onLoad;
      obj["onProgress"] = self.onProgress;
      obj["onError"] = self.onError;
      obj["tintColor"] = processColorResult1;
      obj["borderColor"] = processColorResult2;
      obj["borderLeftColor"] = processColorResult5;
      obj["borderRightColor"] = processColorResult6;
      obj["borderTopColor"] = processColorResult7;
      obj["borderBottomColor"] = processColorResult8;
      obj["borderStartColor"] = processColorResult3;
      obj["borderEndColor"] = processColorResult4;
      obj["backgroundColor"] = processColorResult;
      obj["ref"] = defaultResult.nativeViewRef;
      return <tmp12 />;
    }
  };
  let items = [entry];
  return _createClass.default(ExpoImage, items);
})(react.default.PureComponent);

export default closure_9;
