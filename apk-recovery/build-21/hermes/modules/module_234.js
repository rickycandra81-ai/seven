// Module ID: 234
// Function ID: 3299
// Dependencies: [8, 9, 235, 51, 237, 238]

// Module 234
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import BlobModule2 from "BlobModule" /* 235 */;
import _mod237 from "module_237" /* 237 */;
import module_238 from "module_238" /* 238 */;

function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (arg0) => {
    const tmp = Math.random() * 16 | 0;
    let str = tmp;
    if (arg0 != "x") {
      str = tmp & 3 | 8;
    }
    return str.toString(16);
  });
}
function createBlobCollector(arg0) {
  if (global.__blobCollectorProvider == null) {
    return null;
  } else {
    return global.__blobCollectorProvider(arg0);
  }
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const BlobModule = _interopDefault(BlobModule2);
const invariant = _interopDefault(invariant2);
let closure_5 = _mod237.default;
const tmp4 = (() => {
  let set;
  class BlobManager {
    constructor() {
      _classCallCheck.default(this, BlobManager);
    }
  }
  const entry = {
    key: "createFromParts",
    value: function createFromParts(arr, type) {
      let lastModified;
      let str;
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      const tmp2 = uuidv4();
      const mapped = arr.map((data) => {
        if (!(data instanceof ArrayBuffer)) {
          const _ArrayBuffer = ArrayBuffer;
          if (!ArrayBuffer.isView(data)) {
            const obj = {};
            if (data instanceof closure_2_5) {
              obj.data = data.data;
              obj.type = "blob";
              return obj;
            } else {
              const _String = String;
              obj.data = String(data);
              obj.type = "string";
              return obj;
            }
          }
        }
        const error = new Error("Creating blobs from 'ArrayBuffer' and 'ArrayBufferView' are not supported");
        throw error;
      });
      const _default = BlobModule.default;
      const reduced = mapped.reduce((acc, type) => {
        if (type.type === "string") {
          const _encodeURI = encodeURI;
          return acc + BlobManager.unescape(encodeURI(type.data)).length;
        } else {
          return acc + type.data.size;
        }
      }, 0);
      const fromParts = _default.createFromParts(mapped, tmp2);
      let obj = { blobId: tmp2, offset: 0, size: reduced, type: str, lastModified };
      str = "";
      const createFromOptions = BlobManager.createFromOptions;
      if (type) {
        str = type.type;
      }
      if (type) {
        lastModified = type.lastModified;
      } else {
        const _Date = Date;
        lastModified = Date.now();
      }
      return createFromOptions(obj);
    }
  };
  const items = [entry, , , , , , ];
  const entry1 = {
    key: "createFromOptions",
    value: function createFromOptions(_response) {
      let tmp3;
      set.register(_response.blobId);
      const _Object = Object;
      const obj = { data: tmp3 };
      tmp3 = _response;
      const obj2 = Object.create(closure_1_5.prototype);
      if (_response.__collector == null) {
        const obj4 = {};
        const merged = Object.assign(_response);
        obj4["__collector"] = createBlobCollector(_response.blobId);
        tmp3 = obj4;
      }
      return assign(obj2, obj);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "release",
    value: function release(arg0) {
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      set.unregister(arg0);
      if (!set.has(arg0)) {
        const _default = BlobModule.default;
        _default.release(arg0);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "addNetworkingHandler",
    value: function addNetworkingHandler() {
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      const _default = BlobModule.default;
      _default.addNetworkingHandler();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "addWebSocketHandler",
    value: function addWebSocketHandler(arg0) {
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      const _default = BlobModule.default;
      _default.addWebSocketHandler(arg0);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "removeWebSocketHandler",
    value: function removeWebSocketHandler(arg0) {
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      const _default = BlobModule.default;
      const result = _default.removeWebSocketHandler(arg0);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "sendOverSocket",
    value: function sendOverSocket(data, arg1) {
      invariant.default(BlobModule.default, "NativeBlobModule is available.");
      const _default = BlobModule.default;
      _default.sendOverSocket(data.data, arg1);
    }
  };
  items[6] = entry6;
  return _createClass.default(BlobManager, null, items);
})();
tmp4.isAvailable = BlobModule.default;
let closure_7 = tmp4;

export default closure_7;
