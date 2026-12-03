// Module ID: 791
// Function ID: 8874
// Dependencies: [67, 74, 32]
// Exports: fetchText

// Module 791
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;
import react_native from "react-native" /* 74 */;
import Buffer from "Buffer" /* 32 */;

let tmp3;
async function _fetchText(arg0) {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else if (arg0) {
    if (arg0.startsWith("data:image/svg+xml;utf8")) {
      return dataUriToXml(arg0);
    } else if (arg0.startsWith("data:image/svg+xml;base64")) {
      return decodeBase64Image(arg0);
    } else {
      return fetchUriData(arg0);
    }
  } else {
    return null;
  }
}
function dataUriToXml(c5) {
  try {
    const _decodeURIComponent = decodeURIComponent;
    const str = decodeURIComponent(c5);
    const parts = str.split(",");
    const substr = parts.slice(1);
    return substr.join(",");
  } catch (tmp3) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const error = new Error("Decoding " + c5 + " failed with error: " + tmp3);
    throw error;
  }
}
function fetchUriData(arg0) {
  return _fetchUriData(...arguments);
}
async function _fetchUriData(arg0) {
  let defaultResult;
  const obj = yield fetch(arg0);
  if (!obj.ok) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const error = new Error("Fetching " + arg0 + " failed with status " + obj.status);
    throw error;
  }
  return yield obj.text();
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  let obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;
function decodeBase64Image(arg0) {
  const str = decodeURIComponent(arg0);
  const str2 = str.split(";")[1];
  const parts = str2.split(",");
  const first = parts[0];
  const substr = parts.slice(1);
  const _Buffer = Buffer.Buffer;
  const str3 = _Buffer.from(substr.join(","), first);
  return str3.toString("utf-8");
}

export function fetchText(uri) {
  return _fetchText(...arguments);
}
