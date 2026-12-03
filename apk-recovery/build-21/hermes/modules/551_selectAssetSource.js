// Module ID: 551
// Function ID: 6833
// Name: selectAssetSource
// Dependencies: [523, 74, 552, 553]
// Exports: selectAssetSource

// Module 551 (selectAssetSource)
import module_523 from "module_523" /* 523 */;
import react_native_mod from "react-native" /* 74 */;
import module_552_mod from "module_552" /* 552 */;
import module_553 from "module_553" /* 553 */;

let tmp4;
function resolveUri(uri) {
  let href = uri;
  if (module_553.manifestBaseUrl) {
    const _URL = URL;
    const self = this;
    const self2 = this;
    const uRL = new URL(uri, module_553.manifestBaseUrl);
    href = uRL.href;
  }
  return href;
}
let react_native = react_native_mod;
let module_552 = module_552_mod;
if (!module_552) {
  let obj = { default: module_552 };
  tmp4 = obj;
} else {
  tmp4 = module_552;
}
module_552 = tmp4;

export function selectAssetSource(scales) {
  let hash;
  let uri;
  const PixelRatio = react_native.PixelRatio;
  const _default = module_552.default;
  const pickScaleResult = _default.pickScale(scales.scales, PixelRatio.get());
  react_native = pickScaleResult;
  scales = scales.scales;
  const findIndexResult = scales.findIndex((item) => item === closure_0);
  if (scales.fileHashes) {
    let first = scales.fileHashes[findIndexResult];
    if (first == null) {
      first = scales.fileHashes[0];
    }
    hash = first;
  } else {
    hash = scales.hash;
  }
  if (scales.fileUris) {
    let first1 = scales.fileUris[findIndexResult];
    if (first1 == null) {
      first1 = scales.fileUris[0];
    }
    uri = first1;
  } else {
    uri = scales.uri;
  }
  if (uri) {
    const obj3 = { uri: resolveUri(uri), hash };
    return obj3;
  } else {
    let str2 = "";
    if (pickScaleResult !== 1) {
      const _HermesInternal = HermesInternal;
      str2 = "@" + pickScaleResult + "x";
    }
    let str5 = "";
    if (scales.type) {
      const _encodeURIComponent = encodeURIComponent;
      const _HermesInternal2 = HermesInternal;
      str5 = "." + encodeURIComponent(scales.type);
    }
    const _encodeURIComponent2 = encodeURIComponent;
    const _HermesInternal3 = HermesInternal;
    const combined = "/" + encodeURIComponent(scales.name) + str2 + str5;
    const _URLSearchParams = URLSearchParams;
    const self = this;
    const self2 = this;
    const obj = { platform: "android", hash: scales.hash };
    const uRLSearchParams = new URLSearchParams(obj);
    const obj2 = /^https?:\/\//;
    if (obj2.test(scales.httpServerLocation)) {
      return { uri: `${scales.httpServerLocation}${tmp10}?${tmp12}`, hash };
    } else {
      const manifest2 = module_553.getManifest2();
      let developer;
      if (manifest2 != null) {
        const extra = manifest2.extra;
        if (extra != null) {
          const expoGo = extra.expoGo;
          if (expoGo != null) {
            developer = expoGo.developer;
          }
        }
      }
      let text = null;
      if (developer) {
        text = `http://${tmp15.extra.expoGo.debuggerHost}`;
      }
      if (text) {
        const _URL = URL;
        const prototype2 = URL.prototype;
        const self3 = this;
        const self4 = this;
        const uRL = new URL(scales.httpServerLocation + combined, text);
        const searchParams = uRL.searchParams;
        const result = searchParams.set("platform", "android");
        const searchParams2 = uRL.searchParams;
        const result1 = searchParams2.set("hash", scales.hash);
        return { uri: uRL.href, hash };
      } else {
        const obj6 = {};
        if (react_native.NativeModules.ExponentKernel) {
          const _encodeURIComponent3 = encodeURIComponent;
          const _HermesInternal4 = HermesInternal;
          obj6.uri = "https://classic-assets.eascdn.net/~assets/" + encodeURIComponent(hash);
          obj6.hash = hash;
          return obj6;
        } else {
          obj6.uri = "";
          obj6.hash = hash;
          return obj6;
        }
      }
    }
  }
}
export { resolveUri };
