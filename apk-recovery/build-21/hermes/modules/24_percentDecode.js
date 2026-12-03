// Module ID: 24
// Function ID: 715
// Name: percentDecode
// Dependencies: [25]

// Module 24 (percentDecode)
import percentDecode from "module_25" /* 25 */;

let closure_2;

function getBlobUrlPrefix() {
  const tmp = c1;
  if (tmp) {
    return closure_2;
  } else {
    let BlobModule;
    c1 = true;
    const _globalThis = globalThis;
    if (globalThis.RN$Bridgeless !== true) {
      const _globalThis3 = globalThis;
      BlobModule = globalThis.nativeModuleProxy.BlobModule;
    } else {
      const _globalThis2 = globalThis;
      BlobModule = globalThis.__turboModuleProxy("BlobModule");
    }
    let constants = BlobModule;
    if (!("BLOB_URI_SCHEME" in BlobModule)) {
      constants = BlobModule.getConstants();
    }
    if (constants) {
      if (typeof constants.BLOB_URI_SCHEME === "string") {
        const _encodeURIComponent = encodeURIComponent;
        closure_2 = `${encodeURIComponent(tmp3.BLOB_URI_SCHEME)}:`;
        if (typeof constants.BLOB_URI_HOST === "string") {
          const _encodeURIComponent2 = encodeURIComponent;
          const _HermesInternal = HermesInternal;
          closure_2 = closure_2 + "//" + encodeURIComponent(constants.BLOB_URI_HOST) + "/";
        }
      }
    }
    return closure_2;
  }
}
let c1 = false;
let c2 = null;
percentDecode.URL.createObjectURL = function createObjectURL(data) {
  if (getBlobUrlPrefix() == null) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Cannot create URL for blob");
    throw error;
  } else {
    const _encodeURIComponent = encodeURIComponent;
    const _encodeURIComponent2 = encodeURIComponent;
    const _encodeURIComponent3 = encodeURIComponent;
    const tmp2 = getBlobUrlPrefix();
    const _HermesInternal = HermesInternal;
    const encodeURIComponentResult = encodeURIComponent(data.data.blobId);
    const encodeURIComponentResult1 = encodeURIComponent(data.data.offset);
    return "" + tmp2 + encodeURIComponentResult + "?offset=" + encodeURIComponentResult1 + "&size=" + encodeURIComponent(data.size);
  }
};
percentDecode.URL.revokeObjectURL = function revokeObjectURL(arg0) {

};
percentDecode.URL.canParse = function canParse(arg0, arg1) {
  try {
    const _URL = percentDecode.URL;
    const prototype = _URL.prototype;
    const self = this;
    const _URL1 = new _URL(arg0, arg1);
    return true;
  } catch (err) {
    return false;
  }
};

export const URL = percentDecode.URL;
export const URLSearchParams = percentDecode.URLSearchParams;
