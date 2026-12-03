// Module ID: 541
// Function ID: 6776
// Name: requireNativeViewManager
// Dependencies: [8, 9, 14, 19, 114, 74, 117, 526, 288]
// Exports: requireNativeViewManager

// Module 541 (requireNativeViewManager)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_117 from "unstable_hasStaticViewConfig" /* 117 */;
import requireNativeModule from "module_526" /* 526 */;
import Fragment from "Fragment" /* 288 */;

function requireNativeComponent(c5, arr) {
  let combined;
  let closure_0 = c5;
  let closure_1 = arr;
  let str;
  if (expo != null) {
    str = expo.__expo_app_identifier__;
  }
  if (str == null) {
    str = "";
  }
  let str2 = "";
  if (str) {
    const _HermesInternal = HermesInternal;
    str2 = "_" + str;
  }
  if (arr) {
    combined = concat(c5, "_", arr, str2);
  } else {
    combined = concat(c5, str2);
  }
  return module_117.get(combined, () => {
    let viewConfig;
    if (expo != null) {
      viewConfig = expo.getViewConfig(closure_0, closure_1);
    }
    if (!viewConfig) {
      let str = closure_1;
      const _console = console;
      if (closure_1 == null) {
        str = "default view";
      }
      warn("Unable to get the view config for %s from module &s", str, closure_0);
    }
    const obj = { uiViewClassName: combined };
    const merged = Object.assign(viewConfig);
    return obj;
  });
}
function requireCachedNativeComponent(ExpoImage, arr) {
  const combined = "" + ExpoImage + "_" + arr;
  const value = map.get(combined);
  if (value) {
    return value;
  } else {
    const tmp4 = requireNativeComponent(ExpoImage, arr);
    const result = map.set(combined, tmp4);
    return tmp4;
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const map = new Map();

export function requireNativeViewManager(ExpoImage, arr) {
  const viewManagersMetadata = react_native.NativeModules.NativeUnimoduleProxy.viewManagersMetadata;
  let closure_0 = requireCachedNativeComponent(ExpoImage, arr);
  const tmp3 = ((PureComponent) => {
    class NativeComponent {
      constructor() {
        let num;
        NativeComponent.default(this, NativeComponent);
        const length = arguments.length;
        const array = new Array(length);
        for (let num = 0; num < length; num = num + 1) {
          array[num] = arguments[num];
        }
        const items = [...array];
        const defaultResult1 = _callSuper.default(this, NativeComponent, items);
        defaultResult1.nativeRef = React.createRef();
        defaultResult1.nativeTag = null;
        return defaultResult1;
      }
    }
    _inherits.default(NativeComponent, PureComponent);
    const entry = {
      key: "componentDidMount",
      value: function componentDidMount() {
        this.nativeTag = closure_2_5.findNodeHandle(this.nativeRef.current);
      }
    };
    let items = [entry, ];
    const entry1 = {
      key: "render",
      value: function render() {
        const jsx = React2.jsx;
        const obj = {};
        const merged = Object.assign(this.props);
        obj["ref"] = this.nativeRef;
        return <NativeComponent />;
      }
    };
    items[1] = entry1;
    return _createClass.default(NativeComponent, items);
  })(react.PureComponent);
  tmp3.displayName = arr || ExpoImage;
  try {
    let combined;
    const ViewPrototypes = requireNativeModule.requireNativeModule(ExpoImage).ViewPrototypes;
    if (arr) {
      const _HermesInternal = HermesInternal;
      combined = "" + ExpoImage + "_" + arr;
    } else {
      combined = ExpoImage;
    }
    const tmp13 = ViewPrototypes[combined];
    if (tmp13) {
      const _Object = Object;
      let merged = Object.assign(tmp4.prototype, tmp12);
    }
    return tmp3;
  } catch (err) {
  }
}
