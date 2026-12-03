// Module ID: 387
// Function ID: 5664
// Name: _slicedToArray
// Dependencies: [38, 119]
// Exports: getImageSourcesFromImageProps

// Module 387 (_slicedToArray)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod119 from "module_119" /* 119 */;

const _slicedToArray = _interopDefault(_slicedToArray2);
const module_119 = _interopDefault(_mod119);

export function getImageSourcesFromImageProps(size) {
  let height;
  let referrerPolicy;
  let src;
  let srcSet;
  let tmp2;
  let width;
  let defaultResult = height.default(size.source);
  ({ referrerPolicy, src, srcSet, width } = size);
  height = size.height;
  let headers = {};
  if (size.crossOrigin === "use-credentials") {
    let str = "true";
    headers["Access-Control-Allow-Credentials"] = "true";
  }
  if (referrerPolicy != null) {
    headers["Referrer-Policy"] = referrerPolicy;
  }
  if (srcSet != null) {
    const items = [];
    const parts = srcSet.split(", ");
    const flag = true;
    let c4 = true;
    const item = parts.forEach((item) => {
      let flag;
      const defaultResult = width.default(item.split(" "), 2);
      let str = "1x";
      const first = defaultResult[0];
      if (defaultResult[1] !== undefined) {
        str = tmp3;
      }
      if (str.endsWith("x")) {
        const _parseInt = parseInt;
        const parsed = parseInt(str.split("x")[0], 10);
        const _isNaN = isNaN;
        if (!isNaN(parsed)) {
          headers = { headers, scale: parsed, uri: first, width, height };
          items.push(headers);
        }
      } else {
        const _console = console;
        console.warn("The provided format for scale is not supported yet. Please use scales like 1x, 2x, etc.");
      }
    });
    const tmp5 = c4;
    if (tmp5) {
      if (src != null) {
        const obj2 = { headers, scale: 1, uri: src, width, height };
        items.push(obj2);
      }
    }
    tmp2 = items;
    if (items.length === 0) {
      let _console = console;
      console.warn("The provided value for srcSet is not valid.");
      tmp2 = items;
    }
  } else if (src != null) {
    const items1 = [{ uri: src, headers, width, height }];
    tmp2 = items1;
    const obj3 = { uri: src, headers, width, height };
  } else {
    tmp2 = defaultResult;
    if (defaultResult != null) {
      tmp2 = defaultResult;
      if (defaultResult.uri) {
        const tmp3 = globalThis;
        const _Object = Object;
        tmp2 = defaultResult;
        if (Object.keys(headers).length > 0) {
          const obj4 = {};
          const merged = Object.assign(defaultResult);
          obj4["headers"] = headers;
          const items2 = [obj4];
          tmp2 = items2;
        }
      }
    }
  }
  return tmp2;
}
