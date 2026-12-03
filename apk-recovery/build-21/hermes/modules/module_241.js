// Module ID: 241
// Function ID: 3378
// Dependencies: [242, 89, 243, 246]

// Module 241
import _mod242 from "module_242" /* 242 */;
import _mod243 from "module_243" /* 243 */;
import Networking2 from "Networking" /* 246 */;
import get_Version from "get Version" /* 89 */;

function convertHeadersMapToArray(_headers) {
  const items = [];
  for (const key10004 in _headers) {
    let items1 = [key10004, _headers[key10004]];
    let arr = items.push(items1);
    continue;
  }
  return items;
}
function generateRequestId() {
  let closure_2 = tmp + 1;
  return +closure_2;
}
const module_242 = _interopDefault(_mod242);
const module_243 = _interopDefault(_mod243);
const Networking = _interopDefault(Networking2);
let c2 = 1;
let _default = new module_242.default(null);
let closure_4 = {
  addListener(arg0, arg1, arg2) {
    return _default.addListener(arg0, arg1, arg2);
  },
  sendRequest(GET, _trackingName, _url2, _headers, arg4, blob, arg6, timeout, fn, withCredentials) {
    const defaultResult = module_243.default(arg4);
    if (defaultResult) {
      if (defaultResult.formData) {
        const formData = defaultResult.formData;
        defaultResult.formData = formData.map((headers) => {
          const obj = {};
          const merged = Object.assign(headers);
          obj["headers"] = convertHeadersMapToArray(headers.headers);
          return obj;
        });
      }
    }
    const tmp2 = generateRequestId();
    const sendRequest = Networking.default.sendRequest;
    let obj = {};
    const tmp3 = convertHeadersMapToArray(_headers);
    let merged = Object.assign(defaultResult);
    obj["trackingName"] = _trackingName;
    sendRequest(GET, _url2, tmp2, tmp3, obj, blob, arg6, timeout, withCredentials);
    fn(tmp2);
  },
  abortRequest(_requestId) {
    _default = Networking.default;
    _default.abortRequest(_requestId);
  },
  clearCookies(arg0) {
    _default = Networking.default;
    _default.clearCookies(arg0);
  }
};

export default closure_4;
