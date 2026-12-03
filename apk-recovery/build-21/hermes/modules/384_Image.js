// Module ID: 384
// Function ID: 5633
// Name: Image
// Dependencies: [76, 67, 81, 78, 113, 385, 386, 387, 388, 389, 390, 119, 392, 114, 288]

// Module 384 (Image)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod81 from "module_81" /* 81 */;
import react2 from "react" /* 113 */;
import _mod119 from "module_119" /* 119 */;
import react3 from "react" /* 385 */;
import RCTImageView2 from "RCTImageView" /* 389 */;
import ImageLoader2 from "ImageLoader" /* 390 */;
import RCTTextInlineImage2 from "RCTTextInlineImage" /* 392 */;
import unstable_setImageComponentDecorator from "unstable_setImageComponentDecorator" /* 386 */;
import _slicedToArray from "_slicedToArray" /* 387 */;
import convertObjectFitToResizeMode_mod from "convertObjectFitToResizeMode" /* 388 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function generateRequestId() {
  let closure_14 = tmp + 1;
  return +closure_14;
}
function prefetch(arg0, fn) {
  const tmp = generateRequestId();
  if (fn) {
    fn(tmp);
  }
  const _default = ImageLoader.default;
  return _default.prefetchImage(arg0, tmp);
}
async function _queryCache(arg0) {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    const _default = ImageLoader.default;
    return _default.queryCache(arg0);
  }
}
let closure_0 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_81 = _interopDefault(_mod81);
const module_78 = _interopDefault(_mod78);
_interopDefault(react2);
_interopDefault(react3);
let convertObjectFitToResizeMode = convertObjectFitToResizeMode_mod;
const RCTImageView = _interopDefault(RCTImageView2);
const ImageLoader = _interopDefault(ImageLoader2);
const module_119 = _interopDefault(_mod119);
const RCTTextInlineImage = _interopDefault(RCTTextInlineImage2);
let c14 = 1;
class BaseImage {
  constructor(ref) {
    let items1;
    let items2;
    let onError;
    let onLoad;
    let onLoadEnd;
    let prop2;
    let prop3;
    let prop4;
    let prop5;
    let prop6;
    let str14;
    ref = ref.ref;
    const size = items2.default(ref, items1);
    let size2 = _slicedToArray.getImageSourcesFromImageProps(size);
    if (!size2) {
      let obj = { uri: undefined, width: undefined, height: undefined };
      size2 = obj;
    }
    const defaultResult = module_119.default(size.defaultSource);
    const defaultResult1 = module_119.default(size.loadingIndicatorSource);
    if (size.children != null) {
      const _Error2 = Error;
      const prototype2 = Error.prototype;
      const self3 = this;
      const self4 = this;
      const error = new Error("The <Image> component cannot contain children. If you want to render content on top of the image, consider using the <ImageBackground> component or absolute positioning.");
      throw error;
    } else {
      if (size.defaultSource != null) {
        if (size.loadingIndicatorSource != null) {
          const _Error = Error;
          const self = this;
          const self2 = this;
          const error1 = new Error("The <Image> component cannot have defaultSource and loadingIndicatorSource at the same time. Please use either defaultSource or loadingIndicatorSource.");
          throw error1;
        }
      }
      const tmp3 = globalThis;
      const _Array = Array;
      if (Array.isArray(size2)) {
        const items = [closure_15.base, size.style];
        items1 = items;
        items2 = size2;
      } else {
        const str = "";
        if (size2.uri === "") {
          const _console = console;
          console.warn("source.uri should not be an empty string");
        }
        let width = size2.width;
        if (width == null) {
          width = size.width;
        }
        let height = size2.height;
        if (height == null) {
          height = size.height;
        }
        items1 = [{ width, height }, closure_15.base, size.style];
        items2 = [size2];
        const obj2 = { width, height };
      }
      let onLoadStart = size.onLoadStart;
      const obj3 = {};
      ({ onLoad, onLoadEnd, onError } = size);
      let merged = Object.assign(size);
      obj3["style"] = items1;
      if (!onLoadStart) {
        onLoadStart = onLoad;
      }
      if (!onLoadStart) {
        onLoadStart = onLoadEnd;
      }
      if (!onLoadStart) {
        onLoadStart = onError;
      }
      obj3["shouldNotifyLoadEvents"] = onLoadStart;
      obj3["src"] = items2;
      obj3["source"] = items2;
      let headers;
      if (size2 != null) {
        const first = size2[0];
        if (first != null) {
          headers = first.headers;
        }
      }
      if (!headers) {
        let headers1;
        if (size2 != null) {
          headers1 = size2.headers;
        }
        headers = headers1;
      }
      obj3["headers"] = headers;
      let uri = null;
      if (defaultResult) {
        uri = defaultResult.uri;
      }
      obj3["defaultSource"] = uri;
      let uri1 = null;
      if (defaultResult1) {
        uri1 = defaultResult1.uri;
      }
      obj3["loadingIndicatorSrc"] = uri1;
      let alt = size["aria-label"];
      if (alt == null) {
        alt = size.accessibilityLabel;
      }
      if (alt == null) {
        alt = size.alt;
      }
      obj3["accessibilityLabel"] = alt;
      let prop;
      if (size != null) {
        prop = size["aria-labelledby"];
      }
      if (prop == null) {
        let prop1;
        if (size != null) {
          prop1 = size.accessibilityLabelledBy;
        }
        prop = prop1;
      }
      obj3["accessibilityLabelledBy"] = prop;
      let flag = true;
      if (size.alt === undefined) {
        flag = size.accessible;
      }
      obj3["accessible"] = flag;
      const obj4 = { busy: prop2, checked: prop3, disabled: prop4, expanded: prop5, selected: prop6 };
      prop2 = size["aria-busy"];
      if (prop2 == null) {
        const accessibilityState = size.accessibilityState;
        let busy;
        if (accessibilityState != null) {
          busy = accessibilityState.busy;
        }
        prop2 = busy;
      }
      prop3 = size["aria-checked"];
      if (prop3 == null) {
        const accessibilityState2 = size.accessibilityState;
        let checked;
        if (accessibilityState2 != null) {
          checked = accessibilityState2.checked;
        }
        prop3 = checked;
      }
      prop4 = size["aria-disabled"];
      if (prop4 == null) {
        const accessibilityState3 = size.accessibilityState;
        let disabled;
        if (accessibilityState3 != null) {
          disabled = accessibilityState3.disabled;
        }
        prop4 = disabled;
      }
      prop5 = size["aria-expanded"];
      if (prop5 == null) {
        const accessibilityState4 = size.accessibilityState;
        let expanded;
        if (accessibilityState4 != null) {
          expanded = accessibilityState4.expanded;
        }
        prop5 = expanded;
      }
      prop6 = size["aria-selected"];
      if (prop6 == null) {
        const accessibilityState5 = size.accessibilityState;
        let selected;
        if (accessibilityState5 != null) {
          selected = accessibilityState5.selected;
        }
        prop6 = selected;
      }
      obj3["accessibilityState"] = obj4;
      const defaultResult2 = str14.default(items1);
      let objectFit;
      convertObjectFitToResizeMode = convertObjectFitToResizeMode.convertObjectFitToResizeMode;
      if (defaultResult2 != null) {
        objectFit = defaultResult2.objectFit;
      }
      str14 = convertObjectFitToResizeMode(objectFit) || size.resizeMode;
      if (!str14) {
        let resizeMode;
        if (defaultResult2 != null) {
          resizeMode = defaultResult2.resizeMode;
        }
        str14 = resizeMode;
      }
      if (!str14) {
        str14 = "cover";
      }
      let closure_4 = unstable_setImageComponentDecorator.useWrapRefWithImageAttachedCallbacks(ref);
      return Fragment.jsx(react.default.Consumer, {
        children(arg0) {
            let headers;
            let resizeMode;
            let src;
            let tmp;
            if (arg0 !== null) {
              let obj = {};
              let merged = Object.assign(obj3);
              obj["internal_analyticTag"] = arg0;
              tmp = obj;
            } else {
              tmp = obj3;
            }
            const style = tmp;
            return React.jsx(ref.default.Consumer, {
              children(arg0) {
                const jsx = React.jsx;
                const tmp = arg0;
                if (tmp) {
                  return <RCTTextInlineImage.default style={style} resizeMode={resizeMode} headers={headers.headers} src={src} ref={ref} />;
                } else {
                  const obj = {};
                  const merged = Object.assign(style);
                  obj["resizeMode"] = resizeMode;
                  obj["ref"] = ref;
                  return <_default />;
                }
              }
            });
          }
      });
    }
  }
}
const result = unstable_setImageComponentDecorator.unstable_getImageComponentDecorator();
let resultResult = BaseImage;
if (result != null) {
  resultResult = result(BaseImage);
}
resultResult.displayName = "Image";
resultResult.getSize = function getSize(arg0, fn, arg2) {
  const f5637 = (width) => closure_1(width.width, width.height);
  fn = arg2;
  closure_0 = arg0;
  let closure_1 = fn;
  const _default = ImageLoader.default;
  const size = _default.getSize(arg0);
  if (typeof fn !== "function") {
    return size;
  } else {
    const _catch = size.then(f5637).catch;
    size.then(f5637);
    if (!fn) {
      fn = () => {
        console.warn(`Failed to get size for image: ${closure_0}`);
      };
    }
    _catch(fn);
  }
};
resultResult.getSizeWithHeaders = function getSizeWithHeaders(arg0, arg1, fn, arg3) {
  const f5640 = (width) => closure_1(width.width, width.height);
  fn = arg3;
  closure_0 = arg0;
  let closure_1 = fn;
  const _default = ImageLoader.default;
  const sizeWithHeaders = _default.getSizeWithHeaders(arg0, arg1);
  if (typeof fn !== "function") {
    return sizeWithHeaders;
  } else {
    const _catch = sizeWithHeaders.then(f5640).catch;
    sizeWithHeaders.then(f5640);
    if (!fn) {
      fn = () => {
        console.warn(`Failed to get size for image: ${closure_0}`);
      };
    }
    _catch(fn);
  }
};
resultResult.prefetch = prefetch;
resultResult.prefetchWithMetadata = function prefetchWithMetadata(arg0, arg1, arg2, arg3) {
  return prefetch(arg0, arg3);
};
resultResult.abortPrefetch = function abortPrefetch(_requestId) {
  const _default = ImageLoader.default;
  _default.abortRequest(_requestId);
};
resultResult.queryCache = function queryCache(arg0) {
  return _queryCache(...arguments);
};
resultResult.resolveAssetSource = module_119.default;
let _default = module_78.default;
let closure_15 = _default.create({ base: { overflow: "hidden" } });

export default closure_16;
