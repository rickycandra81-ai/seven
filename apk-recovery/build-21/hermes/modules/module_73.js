// Module ID: 73
// Function ID: 1239
// Dependencies: [38, 9, 8, 14, 19, 21, 74]
// Exports: fetchAsync

// Module 73
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import react_native from "react-native" /* 74 */;

let array, defaultResult1, items, length;

const _slicedToArray = _interopDefault(_slicedToArray2);
const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_21 = _interopDefault(_mod21);
let closure_6 = ((arg0) => {
  class LoadBundleFromServerRequestError {
    constructor() {
      defaultResult = closure_1_2.default(this, LoadBundleFromServerRequestError);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_3.default(this, LoadBundleFromServerRequestError, items);
      defaultResult1.name = "LoadBundleFromServerRequestError";
      return defaultResult1;
    }
  }
  _inherits.default(LoadBundleFromServerRequestError, arg0);
  return _createClass.default(LoadBundleFromServerRequestError);
})(((module_21) => {
  class LoadBundleFromServerError {
    constructor(arg0, arg1, arg2, arg3) {
      defaultResult = closure_1_2.default(this, LoadBundleFromServerError);
      items = [, ];
      items[0] = module_21;
      items[1] = arg3;
      defaultResult1 = closure_1_3.default(this, LoadBundleFromServerError, items);
      defaultResult1.url = arg1;
      defaultResult1.isTimeout = arg2;
      defaultResult1.name = "LoadBundleFromServerError";
      return defaultResult1;
    }
  }
  _inherits.default(LoadBundleFromServerError, module_21);
  return _createClass.default(LoadBundleFromServerError);
})(module_21.default(Error)));

export function fetchAsync(urlForBundle) {
  let _null;
  let closure_0 = urlForBundle;
  let c1 = null;
  let c2 = null;
  let c3 = null;
  let closure_4 = {};
  let c5 = null;
  let c6 = null;
  let c7 = null;
  let c8 = null;
  const promise = new Promise((_url2, arg1) => {
    let body;
    let headers;
    let status;
    let closure_1 = arg1;
    const addListener = _null.Networking.addListener;
    const bindResult = addListener.bind();
    let closure_5 = bindResult("didReceiveNetworkData", (arg0) => {
      const defaultResult = _url2.default(arg0, 2);
      if (defaultResult[0] === closure_1) {
        let closure_3 = defaultResult[1];
      }
    });
    let closure_8 = bindResult("didReceiveNetworkIncrementalData", (arg0) => {
      const defaultResult = _url2.default(arg0, 2);
      if (defaultResult[0] === closure_1) {
        if (closure_3 != null) {
          closure_3 = closure_3 + tmp2;
        } else {
          closure_3 = tmp2;
        }
      }
    });
    let closure_7 = bindResult("didReceiveNetworkResponse", (arg0) => {
      const defaultResult = _url2.default(arg0, 3);
      if (defaultResult[0] === closure_1) {
        let closure_2 = defaultResult[1];
        closure_4 = tmp2;
      }
    });
    closure_6 = bindResult("didCompleteNetworkResponse", function(arg0) {
      const defaultResult = _url2.default(arg0, 3);
      if (defaultResult[0] === closure_1) {
        if (defaultResult[1]) {
          const prototype = c6.prototype;
          const self = this;
          const self2 = this;
          const obj2 = { cause: defaultResult[1] };
          const tmp14 = new c6("Could not load bundle", _url2, defaultResult[2], obj2);
          closure_1(tmp14);
        } else {
          const obj = { body, status, headers };
          _url2(obj);
        }
      }
    });
    const Networking = _null.Networking;
    let obj = { "expo-platform": "android" };
    Networking.sendRequest("GET", "asyncRequest", _url2, obj, "", "text", true, 0, (arg0) => {
      closure_1 = arg0;
    }, true);
  });
  return promise.finally(() => {
    const obj = c5;
    if (c5 != null) {
      obj.remove();
    }
    const obj2 = c6;
    if (c6 != null) {
      obj2.remove();
    }
    const obj3 = c7;
    if (c7 != null) {
      obj3.remove();
    }
    const obj4 = c8;
    if (c8 != null) {
      obj4.remove();
    }
  });
}
