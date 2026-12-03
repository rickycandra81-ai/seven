// Module ID: 911
// Function ID: 9941
// Dependencies: [76, 67, 8, 9, 14, 19, 523, 114, 74, 912, 913, 914, 915, 288]

// Module 911
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react2 from "react" /* 114 */;
import _mod912 from "module_912" /* 912 */;
import _mod913 from "module_913" /* 913 */;
import module_523 from "module_523" /* 523 */;
import react_native from "react-native" /* 74 */;
import resolveContentFit from "resolveContentFit" /* 914 */;
import module_915 from "resolveSources" /* 915 */;
import Fragment from "Fragment" /* 288 */;

let StyleSheet;

let closure_0 = ["style", "source", "placeholder", "contentFit", "contentPosition", "transition", "fadeDuration", "resizeMode", "defaultSource", "loadingIndicatorSource"];
let closure_1 = ["resizeMode"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const react = _interopDefault(react2);
const module_912 = _interopDefault(_mod912);
const module_913 = _interopDefault(_mod913);
let c15 = false;
let c16 = false;
let tmp5 = ((PureComponent) => {
  class Image {
    constructor(arg0) {
      let defaultResult1;
      _classCallCheck.default(this, defaultResult1);
      const items = [arg0];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1.getAnimatableRef = () => defaultResult1;
      defaultResult1.nativeViewRef = module_523.createSnapshotFriendlyRef();
      defaultResult1.containerViewRef = module_523.createSnapshotFriendlyRef();
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(Image, PureComponent);
  const entry = {
    key: "startAnimating",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function() {
        let startAnimatingResult;
        const current = this.nativeViewRef.current;
        if (current != null) {
          startAnimatingResult = current.startAnimating();
        }
        await startAnimatingResult;
      });
      return function startAnimating() {
        return closure_0(...arguments);
      };
    })()
  };
  let _default = _createClass.default;
  let items = [entry, , , , , ];
  const entry1 = {
    key: "stopAnimating",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function() {
        let stopAnimatingResult;
        const current = this.nativeViewRef.current;
        if (current != null) {
          stopAnimatingResult = current.stopAnimating();
        }
        await stopAnimatingResult;
      });
      return function stopAnimating() {
        return closure_0(...arguments);
      };
    })()
  };
  items[1] = entry1;
  const entry2 = {
    key: "lockResourceAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function() {
        let lockResourceAsyncResult;
        const current = this.nativeViewRef.current;
        if (current != null) {
          lockResourceAsyncResult = current.lockResourceAsync();
        }
        await lockResourceAsyncResult;
      });
      return function lockResourceAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[2] = entry2;
  const entry3 = {
    key: "unlockResourceAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function() {
        let unlockResourceAsyncResult;
        const current = this.nativeViewRef.current;
        if (current != null) {
          unlockResourceAsyncResult = current.unlockResourceAsync();
        }
        await unlockResourceAsyncResult;
      });
      return function unlockResourceAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[3] = entry3;
  const entry4 = {
    key: "reloadAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async function() {
        let reloadAsyncResult;
        const current = this.nativeViewRef.current;
        if (current != null) {
          reloadAsyncResult = current.reloadAsync();
        }
        await reloadAsyncResult;
      });
      return function reloadAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[4] = entry4;
  const entry5 = {
    key: "render",
    value: function render() {
      let contentFit;
      let contentPosition;
      let defaultSource;
      let fadeDuration;
      let loadingIndicatorSource;
      let placeholder;
      let resizeMode;
      let source;
      let style;
      let transition;
      const self = this;
      const props = this.props;
      ({ placeholder, resizeMode, defaultSource, loadingIndicatorSource } = props);
      ({ style, source, contentFit, contentPosition, transition, fadeDuration } = props);
      const defaultResult = _objectWithoutProperties.default(props, Image);
      StyleSheet = StyleSheet.StyleSheet;
      const tmp2 = StyleSheet.flatten(style) || {};
      const resizeMode2 = tmp2.resizeMode;
      const defaultResult1 = _objectWithoutProperties.default(tmp2, closure_1_1);
      if (resizeMode == null) {
        resizeMode = resizeMode2;
      }
      if (defaultSource) {
        const tmp4 = c15;
        if (!tmp4) {
          const _console = console;
          console.warn("[expo-image]: `defaultSource` and `loadingIndicatorSource` props are deprecated, use `placeholder` instead");
          c15 = true;
        }
      }
      if (defaultResult.children) {
        const tmp7 = c16;
        if (!tmp7) {
          const _console2 = console;
          console.warn("The <Image> component does not support children. If you want to render content on top of the image, consider using the <ImageBackground> component or absolute positioning.");
          c16 = true;
        }
      }
      const obj = {};
      const jsx = React.jsx;
      const merged = Object.assign(defaultResult);
      obj["style"] = defaultResult1;
      obj["source"] = module_915.resolveSources(source);
      const resolveSources = module_915.resolveSources;
      if (placeholder == null) {
        placeholder = defaultSource;
      }
      if (placeholder == null) {
        placeholder = loadingIndicatorSource;
      }
      obj["placeholder"] = resolveSources(placeholder);
      obj["contentFit"] = resolveContentFit.resolveContentFit(contentFit, resizeMode);
      obj["contentPosition"] = resolveContentFit.resolveContentPosition(contentPosition);
      obj["transition"] = resolveContentFit.resolveTransition(transition, fadeDuration);
      obj["nativeViewRef"] = self.nativeViewRef;
      obj["containerViewRef"] = self.containerViewRef;
      return <_default />;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "prefetch",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async (arg0, arg1) => {
        if (obj) {
          return obj.resume();
        } else {
          let str4;
          let headers;
          if ("string" === typeof arg1) {
            str4 = arg1;
          } else {
            str4 = "memory-disk";
            if ("object" === typeof arg1) {
              let str5 = arg1.cachePolicy;
              if (str5 == null) {
                str5 = "memory-disk";
              }
              headers = arg1.headers;
              str4 = str5;
            }
          }
          const _Array = Array;
          const prefetch = module_913.default.prefetch;
          let tmp5 = arg0;
          const _default = module_913.default;
          if (!Array.isArray(arg0)) {
            const items = [arg0];
            tmp5 = items;
          }
          return prefetch(tmp5, str4, headers);
        }
      });
      return function prefetch(arg0, arg1) {
        return closure_0(...arguments);
      };
    })()
  };
  const items1 = [entry6, , , , , , ];
  const entry7 = {
    key: "clearMemoryCache",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async () => {
        const _default = module_913.default;
        return await _default.clearMemoryCache();
      });
      return function clearMemoryCache() {
        return closure_0(...arguments);
      };
    })()
  };
  items1[1] = entry7;
  const entry8 = {
    key: "clearDiskCache",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async () => {
        const _default = module_913.default;
        return await _default.clearDiskCache();
      });
      return function clearDiskCache() {
        return closure_0(...arguments);
      };
    })()
  };
  items1[2] = entry8;
  const entry9 = {
    key: "getCachePathAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async (arg0) => {
        const _default = module_913.default;
        return await _default.getCachePathAsync(arg0);
      });
      return function getCachePathAsync(arg0) {
        return closure_0(...arguments);
      };
    })()
  };
  items1[3] = entry9;
  const entry10 = {
    key: "generateBlurhashAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async (arg0, arg1) => {
        if (obj) {
          return obj.resume();
        } else {
          const _default = module_913.default;
          return _default.generateBlurhashAsync(arg0, arg1);
        }
      });
      return function generateBlurhashAsync(arg0, arg1) {
        return closure_0(...arguments);
      };
    })()
  };
  items1[4] = entry10;
  const entry11 = {
    key: "generateThumbhashAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async (arg0) => {
        if (obj) {
          return obj.resume();
        } else {
          const _default = module_913.default;
          return _default.generateThumbhashAsync(arg0);
        }
      });
      return function generateThumbhashAsync(arg0) {
        return closure_0(...arguments);
      };
    })()
  };
  items1[5] = entry11;
  const entry12 = {
    key: "loadAsync",
    value: (() => {
      closure_0 = _asyncToGenerator.default(async (arg0, arg1) => {
        const _default = module_913.default;
        return await _default.loadAsync(closure_3_13.resolveSource(arg0), arg1);
      });
      return function loadAsync(arg0, arg1) {
        return closure_0(...arguments);
      };
    })()
  };
  items1[6] = entry12;
  return _default(Image, items, items1);
})(react.default.PureComponent);
let closure_17 = tmp5;
tmp5.Image = module_913.default.Image;
const Image_export = closure_17;

export { Image_export as Image };
