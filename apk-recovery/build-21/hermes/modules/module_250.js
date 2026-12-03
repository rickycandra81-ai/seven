// Module ID: 250
// Function ID: 3499
// Dependencies: [76, 8, 9, 14, 19, 166, 230, 231, 251, 252, 237, 234, 242, 244, 89, 253, 33, 51]

// Module 250
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import byteLength2 from "byteLength" /* 33 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod166 from "module_166" /* 166 */;
import _mod231 from "module_231" /* 231 */;
import _mod234 from "module_234" /* 234 */;
import _mod237 from "module_237" /* 237 */;
import _mod242 from "module_242" /* 242 */;
import _mod244 from "module_244" /* 244 */;
import _mod251 from "module_251" /* 251 */;
import _mod252 from "module_252" /* 252 */;
import WebSocketModule2 from "WebSocketModule" /* 253 */;
import module_230 from "module_230" /* 230 */;
import get_Version from "get Version" /* 89 */;

let closure_17;

let closure_0 = ["headers"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_166 = _interopDefault(_mod166);
const module_231 = _interopDefault(_mod231);
const module_251 = _interopDefault(_mod251);
const module_252 = _interopDefault(_mod252);
const module_237 = _interopDefault(_mod237);
const module_234 = _interopDefault(_mod234);
const module_242 = _interopDefault(_mod242);
_interopDefault(_mod244);
const WebSocketModule = _interopDefault(WebSocketModule2);
const byteLength = _interopDefault(byteLength2);
const invariant = _interopDefault(invariant2);
let c17 = 0;
const tmp5 = ((module_231) => {
  class WebSocket {
    constructor(url, str, arg2) {
      let obj = arg2;
      _classCallCheck.default(this, WebSocket);
      const defaultResult1 = _callSuper.default(this, WebSocket);
      defaultResult1.CONNECTING = 0;
      defaultResult1.OPEN = 1;
      defaultResult1.CLOSING = 2;
      defaultResult1.CLOSED = 3;
      defaultResult1.readyState = 0;
      defaultResult1.url = url;
      let tmp2 = str;
      if (typeof str === "string") {
        const items = [str];
        tmp2 = items;
      }
      if (!obj) {
        obj = {};
      }
      let headers = obj.headers;
      if (headers === undefined) {
        headers = {};
      }
      const defaultResult2 = _objectWithoutProperties.default(obj, WebSocket);
      if (defaultResult2) {
        if (typeof defaultResult2.origin === "string") {
          const _console = console;
          console.warn("Specifying `origin` as a WebSocket connection option is deprecated. Include it under `headers` instead.");
          headers.origin = defaultResult2.origin;
          delete tmp3.origin;
        }
      }
      if (Object.keys(defaultResult2).length > 0) {
        const _console2 = console;
        const _Object = Object;
        const keys = Object.keys(defaultResult2);
        warn(`Unrecognized WebSocket connection option(s) \`${obj4.join("`, `")}\`. Did you mean to put these under \`headers\`?`);
      }
      let tmp7 = tmp2;
      if (!Array.isArray(tmp2)) {
        tmp7 = null;
      }
      defaultResult1._eventEmitter = new module_242.default(null);
      closure_17 = tmp9 + 1;
      defaultResult1._socketId = +closure_17;
      new module_242.default(null);
      defaultResult1._registerEvents();
      const _default = WebSocketModule.default;
      const obj2 = { headers };
      _default.connect(url, tmp7, obj2, defaultResult1._socketId);
      return defaultResult1;
    }
  }
  _inherits.default(WebSocket, module_231);
  let obj = {
    key: "binaryType",
    get() {
      return this._binaryType;
    },
    set(_binaryType) {
      const self = this;
      if (_binaryType !== "blob") {
        if (_binaryType !== "arraybuffer") {
          const _Error = Error;
          const self2 = this;
          const self3 = this;
          const error = new Error("binaryType must be either 'blob' or 'arraybuffer'");
          throw error;
        }
      }
      if (self._binaryType === "blob") {
        invariant.default(module_234.default.isAvailable, "Native module BlobModule is required for blob support");
        if (_binaryType === "blob") {
          const _default2 = module_234.default;
          _default2.addWebSocketHandler(self._socketId);
        } else {
          const _default = module_234.default;
          const result = _default.removeWebSocketHandler(self._socketId);
        }
      }
      self._binaryType = _binaryType;
    }
  };
  let items = [obj, , , , , , , , , , ];
  const entry = {
    key: "close",
    value: function close(arg0, arg1) {
      const self = this;
      if (this.readyState !== this.CLOSING) {
        if (self.readyState !== self.CLOSED) {
          self.readyState = self.CLOSING;
          self._close(arg0, arg1);
        }
      }
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "send",
    value: function send(str) {
      const self = this;
      if (this.readyState === this.CONNECTING) {
        const _Error2 = Error;
        const prototype2 = Error.prototype;
        const self4 = this;
        const self5 = this;
        const error = new Error("INVALID_STATE_ERR");
        throw error;
      } else if (str instanceof module_237.default) {
        invariant.default(module_234.default.isAvailable, "Native module BlobModule is required for blob support");
        const _default3 = module_234.default;
        _default3.sendOverSocket(str, self._socketId);
      } else if (typeof str === "string") {
        const _default2 = WebSocketModule.default;
        _default2.send(str, self._socketId);
      } else {
        const _ArrayBuffer = ArrayBuffer;
        if (!(str instanceof ArrayBuffer)) {
          const _ArrayBuffer2 = ArrayBuffer;
          if (!ArrayBuffer.isView(str)) {
            const _Error = Error;
            const self2 = this;
            const self3 = this;
            const error1 = new Error("Unsupported data type");
            throw error1;
          }
        }
        const _default = WebSocketModule.default;
        _default.sendBinary(byteLength.default(str), self._socketId);
      }
    }
  };
  items[2] = entry1;
  const entry2 = {
    key: "ping",
    value: function ping() {
      if (this.readyState === this.CONNECTING) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("INVALID_STATE_ERR");
        throw error;
      } else {
        const _default = WebSocketModule.default;
        _default.ping(tmp._socketId);
      }
    }
  };
  items[3] = entry2;
  const entry3 = {
    key: "_close",
    value: function _close(num, str) {
      const self = this;
      num = 1000;
      str = "";
      const _default = WebSocketModule.default;
      _default.close(num, str, self._socketId);
      if (module_234.default.isAvailable) {
        if (self._binaryType === "blob") {
          const _default2 = module_234.default;
          const result = _default2.removeWebSocketHandler(self._socketId);
        }
      }
    }
  };
  items[4] = entry3;
  const entry4 = {
    key: "_unregisterEvents",
    value: function _unregisterEvents() {
      const _subscriptions = this._subscriptions;
      const item = _subscriptions.forEach((remove) => remove.remove());
      this._subscriptions = [];
    }
  };
  items[5] = entry4;
  const entry5 = {
    key: "_registerEvents",
    value: function _registerEvents() {
      let self = this;
      const _eventEmitter = this._eventEmitter;
      const items = [
        _eventEmitter.addListener("websocketMessage", function(id) {
          let data;
          let type;
          if (id.id === self._socketId) {
            ({ data, type } = id);
            if ("binary" === type) {
              const _default2 = byteLength.default;
              data = _default2.toByteArray(id.data).buffer;
            } else if ("blob" === type) {
              const _default = module_234.default;
              data = _default.createFromOptions(id.data);
            }
            const prototype = _default3.prototype;
            self = this;
            const self2 = this;
            const dispatchEvent = self.dispatchEvent;
            const obj = { data };
            const _default31 = new module_251.default("message", obj);
            dispatchEvent(_default31);
          }
        }),
      ,
      ,

      ];
      const _eventEmitter2 = this._eventEmitter;
      items[1] = _eventEmitter2.addListener("websocketOpen", function(id) {
        if (id.id === self._socketId) {
          self.readyState = self.OPEN;
          self.protocol = id.protocol;
          const prototype = _default.prototype;
          self = this;
          const self2 = this;
          const dispatchEvent = self.dispatchEvent;
          const _default1 = new module_166.default("open");
          dispatchEvent(_default1);
        }
      });
      const _eventEmitter3 = this._eventEmitter;
      items[2] = _eventEmitter3.addListener("websocketClosed", function(id) {
        if (id.id === self._socketId) {
          self.readyState = self.CLOSED;
          const obj = {};
          ({ code: obj.code, reason: obj.reason } = id);
          const prototype = _default.prototype;
          self = this;
          const self2 = this;
          const dispatchEvent = self.dispatchEvent;
          const _default1 = new module_252.default("close", obj);
          dispatchEvent(_default1);
          self._unregisterEvents();
          self.close();
        }
      });
      const _eventEmitter4 = this._eventEmitter;
      items[3] = _eventEmitter4.addListener("websocketFailed", function(id) {
        if (id.id === self._socketId) {
          self.readyState = self.CLOSED;
          const prototype = _default.prototype;
          self = this;
          const self2 = this;
          const dispatchEvent = self.dispatchEvent;
          const _default1 = new module_166.default("error");
          dispatchEvent(_default1);
          const prototype2 = _default2.prototype;
          const self3 = this;
          const self4 = this;
          const dispatchEvent2 = self.dispatchEvent;
          const obj = { code: 1006, reason: id.message };
          const _default21 = new module_252.default("close", obj);
          dispatchEvent2(_default21);
          self._unregisterEvents();
          self.close();
        }
      });
      this._subscriptions = items;
    }
  };
  items[6] = entry5;
  let obj2 = {
    key: "onclose",
    get() {
      return module_230.getEventHandlerAttribute(this, "close");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "close", handleEvent);
    }
  };
  items[7] = obj2;
  const obj3 = {
    key: "onerror",
    get() {
      return module_230.getEventHandlerAttribute(this, "error");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "error", handleEvent);
    }
  };
  items[8] = obj3;
  const obj4 = {
    key: "onmessage",
    get() {
      return module_230.getEventHandlerAttribute(this, "message");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "message", handleEvent);
    }
  };
  items[9] = obj4;
  const obj5 = {
    key: "onopen",
    get() {
      return module_230.getEventHandlerAttribute(this, "open");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "open", handleEvent);
    }
  };
  items[10] = obj5;
  return _createClass.default(WebSocket, items);
})(module_231.default);
tmp5.CONNECTING = 0;
tmp5.OPEN = 1;
tmp5.CLOSING = 2;
tmp5.CLOSED = 3;
let closure_18 = tmp5;

export default closure_18;
