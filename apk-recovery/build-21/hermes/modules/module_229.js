// Module ID: 229
// Function ID: 3188
// Dependencies: [104, 8, 9, 14, 19, 166, 230, 231, 232, 233, 234, 239, 241, 33, 51]

// Module 229
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod166 from "module_166" /* 166 */;
import _mod231 from "module_231" /* 231 */;
import _mod233 from "module_233" /* 233 */;
import _mod234 from "module_234" /* 234 */;
import _mod239 from "module_239" /* 239 */;
import _mod241 from "module_241" /* 241 */;
import module_230 from "module_230" /* 230 */;
import dispatchTrustedEvent_mod from "dispatchTrustedEvent" /* 232 */;
import byteLength from "byteLength" /* 33 */;
import invariant from "invariant" /* 51 */;

const _superPropGet = _interopDefault(_superPropGet2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_166 = _interopDefault(_mod166);
const module_231 = _interopDefault(_mod231);
let dispatchTrustedEvent = dispatchTrustedEvent_mod;
const module_233 = _interopDefault(_mod233);
const _default = _mod234.default;
let _performanceLogger = _mod239.default;
let closure_11 = _mod241.default;
if (_default.isAvailable) {
  _default.addNetworkingHandler();
}
let c14 = 0;
let c15 = 1;
let c16 = 2;
let c17 = 3;
let c18 = 4;
let obj2 = { arraybuffer: typeof global.ArrayBuffer === "function", blob: typeof global.Blob === "function", document: false, json: true, text: true, "": true };
let closure_20 = ((module_231) => {
  class XMLHttpRequestEventTarget {
    constructor() {
      _classCallCheck.default(this, XMLHttpRequestEventTarget);
      return _callSuper.default(this, XMLHttpRequestEventTarget, arguments);
    }
  }
  _inherits.default(XMLHttpRequestEventTarget, module_231);
  const items = [, , , , , , ];
  const obj = {
    key: "onload",
    get() {
      return module_230.getEventHandlerAttribute(this, "load");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "load", handleEvent);
    }
  };
  items[0] = obj;
  obj2 = {
    key: "onloadstart",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadstart");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadstart", handleEvent);
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "onprogress",
    get() {
      return module_230.getEventHandlerAttribute(this, "progress");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "progress", handleEvent);
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "ontimeout",
    get() {
      return module_230.getEventHandlerAttribute(this, "timeout");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "timeout", handleEvent);
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "onerror",
    get() {
      return module_230.getEventHandlerAttribute(this, "error");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "error", handleEvent);
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "onabort",
    get() {
      return module_230.getEventHandlerAttribute(this, "abort");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "abort", handleEvent);
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "onloadend",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadend");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadend", handleEvent);
    }
  };
  items[6] = obj7;
  return _createClass.default(XMLHttpRequestEventTarget, items);
})(module_231.default);
let tmp5 = ((module_231) => {
  class XMLHttpRequest {
    constructor() {
      _classCallCheck.default(this, XMLHttpRequest);
      const defaultResult1 = _callSuper.default(this, XMLHttpRequest);
      defaultResult1.UNSENT = readyState;
      defaultResult1.OPENED = OPENED;
      defaultResult1.HEADERS_RECEIVED = HEADERS_RECEIVED;
      defaultResult1.LOADING = LOADING;
      defaultResult1.DONE = DONE;
      defaultResult1.readyState = readyState;
      defaultResult1.status = 0;
      defaultResult1.timeout = 0;
      defaultResult1.withCredentials = true;
      defaultResult1.upload = new closure_1_20();
      defaultResult1._aborted = false;
      defaultResult1._hasError = false;
      defaultResult1._method = null;
      defaultResult1._perfKey = null;
      defaultResult1._response = "";
      defaultResult1._url = null;
      defaultResult1._timedOut = false;
      defaultResult1._incrementalEvents = false;
      defaultResult1._startTime = null;
      defaultResult1._performanceLogger = _performanceLogger;
      new closure_1_20();
      defaultResult1._reset();
      return defaultResult1;
    }
  }
  _inherits.default(XMLHttpRequest, module_231);
  const entry = {
    key: "_reset",
    value: function _reset() {
      this.readyState = this.UNSENT;
      this.responseHeaders = undefined;
      this.status = 0;
      delete this.responseURL;
      this._requestId = null;
      this._cachedResponse = undefined;
      this._hasError = false;
      this._headers = {};
      this._response = "";
      this._responseType = "";
      this._sent = false;
      this._lowerCaseResponseHeaders = {};
      this._clearSubscriptions();
      this._timedOut = false;
    }
  };
  let items = [entry, , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , ];
  let obj = {
    key: "responseType",
    get() {
      return this._responseType;
    },
    set(_responseType) {
      if (this._sent) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Failed to set the 'responseType' property on 'XMLHttpRequest': The response type cannot be set after the request has been sent.");
        throw error;
      } else if (obj2.hasOwnProperty(_responseType)) {
        let tmp7 = obj2[_responseType];
        const tmp5 = invariant;
        if (!tmp7) {
          tmp7 = _responseType === "document";
        }
        const _HermesInternal2 = HermesInternal;
        tmp5(tmp7, "The provided value '" + _responseType + "' is unsupported in this environment.");
        if (_responseType === "blob") {
          invariant(_default.isAvailable, "Native module BlobModule is required for blob support");
        }
        tmp._responseType = _responseType;
      } else {
        const _console = console;
        const _HermesInternal = HermesInternal;
        console.warn("The provided value '" + _responseType + "' is not a valid 'responseType'.");
      }
    }
  };
  items[1] = obj;
  obj2 = {
    key: "responseText",
    get() {
      const self = this;
      if (this._responseType !== "") {
        if (self._responseType !== "text") {
          const _Error = Error;
          const _HermesInternal = HermesInternal;
          const self2 = this;
          const self3 = this;
          const error = new Error("The 'responseText' property is only available if 'responseType' " + "is set to '' or 'text', but it is '" + self._responseType + "'.");
          throw error;
        }
      }
      return self.readyState < LOADING ? "" : self._response;
    }
  };
  items[2] = obj2;
  const obj3 = {
    key: "response",
    get() {
      let _response;
      let _response2;
      const self = this;
      const responseType = this.responseType;
      if (responseType !== "") {
        if (responseType !== "text") {
          if (self.readyState !== DONE) {
            return null;
          } else if (self._cachedResponse !== undefined) {
            return self._cachedResponse;
          } else {
            if ("document" === responseType) {
              self._cachedResponse = null;
            } else if ("arraybuffer" === responseType) {
              self._cachedResponse = byteLength.toByteArray(self._response).buffer;
            } else if ("blob" === responseType) {
              if (typeof self._response === "object") {
                if (self._response) {
                  self._cachedResponse = _default.createFromOptions(self._response);
                }
              }
              if (self._response === "") {
                self._cachedResponse = _default.createFromParts([]);
              } else {
                const _Error = Error;
                ({ _response: _response2, _response } = self);
                const _HermesInternal = HermesInternal;
                const self2 = this;
                const self3 = this;
                const error = new Error("Invalid response for blob - expecting object, was " + "" + typeof _response + ": " + _response2.trim());
                throw error;
              }
            } else if ("json" === responseType) {
              try {
                const _JSON = JSON;
                self._cachedResponse = JSON.parse(self._response);
              } catch (err) {
                self._cachedResponse = null;
              }
            } else {
              self._cachedResponse = null;
            }
            return self._cachedResponse;
          }
        }
      }
      let str5 = "";
      if (self.readyState >= LOADING) {
        str5 = "";
        if (!self._hasError) {
          str5 = self._response;
        }
      }
      return str5;
    }
  };
  items[3] = obj3;
  const entry1 = {
    key: "__didCreateRequest",
    value: function __didCreateRequest(_requestId) {
      const self = this;
      this._requestId = _requestId;
      if (XMLHttpRequest._interceptor) {
        const _interceptor = XMLHttpRequest._interceptor;
        let str = self._url;
        const requestSent = _interceptor.requestSent;
        if (!str) {
          str = "";
        }
        const sent = requestSent(_requestId, str, tmp2, self._headers);
      }
    }
  };
  items[4] = entry1;
  const entry2 = {
    key: "__didUploadProgress",
    value: function __didUploadProgress(arg0, loaded, total) {
      if (arg0 === this._requestId) {
        const prototype = _default.prototype;
        const self = this;
        const self2 = this;
        dispatchTrustedEvent = closure_1_7.dispatchTrustedEvent;
        const upload = tmp.upload;
        const obj = { lengthComputable: true, loaded, total };
        const _default1 = new module_233.default("progress", obj);
        dispatchTrustedEvent(upload, _default1);
      }
    }
  };
  items[5] = entry2;
  const entry3 = {
    key: "__didReceiveResponse",
    value: function __didReceiveResponse(arg0, status, arg2, arg3) {
      let obj = arg2;
      let str = arg3;
      const self = this;
      if (arg0 === this._requestId) {
        if (self._perfKey != null) {
          _performanceLogger = self._performanceLogger;
          _performanceLogger.stopTimespan(self._perfKey);
        }
        self.status = status;
        self.setResponseHeaders(obj);
        self.setReadyState(self.HEADERS_RECEIVED);
        if (!str) {
          if (str !== "") {
            delete self.responseURL;
          }
          if (XMLHttpRequest._interceptor) {
            const _interceptor = XMLHttpRequest._interceptor;
            const responseReceived = _interceptor.responseReceived;
            if (!str) {
              str = self._url;
            }
            if (!str) {
              str = "";
            }
            if (!obj) {
              obj = {};
            }
            responseReceived(arg0, str, status, obj);
          }
        }
        self.responseURL = str;
      }
    }
  };
  items[6] = entry3;
  const entry4 = {
    key: "__didReceiveData",
    value: function __didReceiveData(arg0, _response) {
      const self = this;
      if (arg0 === this._requestId) {
        self._response = _response;
        self._cachedResponse = undefined;
        self.setReadyState(self.LOADING);
        if (XMLHttpRequest._interceptor) {
          const _interceptor = XMLHttpRequest._interceptor;
          _interceptor.dataReceived(arg0, _response);
        }
      }
    }
  };
  items[7] = entry4;
  const entry5 = {
    key: "__didReceiveIncrementalData",
    value: function __didReceiveIncrementalData(arg0, _response, loaded, total) {
      const self = this;
      if (arg0 === this._requestId) {
        if (self._response) {
          self._response = self._response + _response;
        } else {
          self._response = _response;
        }
        if (XMLHttpRequest._profiling) {
          const _performance = performance;
          performance.mark(`Track:XMLHttpRequest:Incremental Data: ${self._getMeasureURL()}`);
        }
        if (XMLHttpRequest._interceptor) {
          const _interceptor = XMLHttpRequest._interceptor;
          _interceptor.dataReceived(arg0, _response);
        }
        self.setReadyState(self.LOADING);
        const result = self.__didReceiveDataProgress(arg0, loaded, total);
      }
    }
  };
  items[8] = entry5;
  const entry6 = {
    key: "__didReceiveDataProgress",
    value: function __didReceiveDataProgress(arg0, loaded, total) {
      if (arg0 === this._requestId) {
        const prototype = _default.prototype;
        const self = this;
        const self2 = this;
        dispatchTrustedEvent = closure_1_7.dispatchTrustedEvent;
        const obj = { lengthComputable: total >= 0, loaded, total };
        const _default1 = new module_233.default("progress", obj);
        dispatchTrustedEvent(tmp, _default1);
      }
    }
  };
  items[9] = entry6;
  const entry7 = {
    key: "__didCompleteResponse",
    value: function __didCompleteResponse(arg0, _response, arg2) {
      const self = this;
      if (arg0 === this._requestId) {
        if (_response) {
          if (self._responseType === "") {
            self._response = _response;
          }
          self._hasError = true;
          const tmp = arg2;
          if (tmp) {
            self._timedOut = true;
          }
        }
        self._clearSubscriptions();
        self._requestId = null;
        self.setReadyState(self.DONE);
        if (XMLHttpRequest._profiling) {
          if (self._startTime != null) {
            const _performance = performance;
            const _performance2 = performance;
            const obj = { start: self._startTime, end: performance.now() };
            const text = `Track:XMLHttpRequest:${self._getMeasureURL()}`;
            measure(`Track:XMLHttpRequest:${self._getMeasureURL()}`, obj);
          }
        }
        const _interceptor = XMLHttpRequest._interceptor;
        if (_response) {
          if (_interceptor) {
            const _interceptor3 = XMLHttpRequest._interceptor;
            _interceptor3.loadingFailed(arg0, _response);
          }
        } else if (_interceptor) {
          const _interceptor2 = XMLHttpRequest._interceptor;
          _interceptor2.loadingFinished(arg0, self._response.length);
        }
      }
    }
  };
  items[10] = entry7;
  const entry8 = {
    key: "_clearSubscriptions",
    value: function _clearSubscriptions() {
      const _subscriptions = this._subscriptions || [];
      const item = _subscriptions.forEach((remove) => {
        const tmp = remove;
        if (tmp) {
          remove.remove();
        }
      });
      this._subscriptions = [];
    }
  };
  items[11] = entry8;
  const entry9 = {
    key: "getAllResponseHeaders",
    value: function getAllResponseHeaders() {
      if (this.responseHeaders) {
        const responseHeaders = this.responseHeaders;
        const _Map = Map;
        const self2 = this;
        const self = this;
        const map = new Map();
        const _Object = Object;
        const keys = Object.keys(responseHeaders);
        const iter = keys[Symbol.iterator]();
        const str2 = iter.next();
        const tmp2 = responseHeaders;
        while (iter !== undefined) {
          let str3 = str2;
          let tmp9 = tmp2[str2];
          let formatted = str2.toLowerCase();
          let tmp11 = formatted;
          let value = obj.get(formatted);
          let tmp14 = value;
          if (tmp14) {
            tmp14.headerValue = `${tmp14.headerValue}, ${tmp9}`;
            let result = obj.set(tmp11, tmp14);
          } else {
            obj2 = { lowerHeaderName: tmp11, upperHeaderName: str3.toUpperCase(), headerValue: tmp9 };
            let set = obj.set;
            let result1 = set(tmp11, obj2);
          }
          continue;
        }
        const items = [];
        HermesBuiltin.arraySpread(items, map.values(), 0);
        const sorted = items.sort((upperHeaderName, upperHeaderName2) => {
          if (upperHeaderName.upperHeaderName < upperHeaderName2.upperHeaderName) {
            return -1;
          } else if (upperHeaderName.upperHeaderName > upperHeaderName2.upperHeaderName) {
            return 1;
          } else {
            return 0;
          }
        });
        const mapped = sorted.map((lowerHeaderName) => lowerHeaderName.lowerHeaderName + ": " + lowerHeaderName.headerValue);
        return mapped.join("\r\n") + "\r\n";
      } else {
        return null;
      }
    }
  };
  items[12] = entry9;
  const entry10 = {
    key: "getResponseHeader",
    value: function getResponseHeader(arg0) {
      const tmp = this._lowerCaseResponseHeaders[arg0.toLowerCase(arg0)];
      let tmp2 = null;
      if (tmp !== undefined) {
        tmp2 = tmp;
      }
      return tmp2;
    }
  };
  items[13] = entry10;
  const entry11 = {
    key: "setRequestHeader",
    value: function setRequestHeader(index, item) {
      if (this.readyState !== this.OPENED) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Request has not been opened");
        throw error;
      } else {
        const _headers = tmp._headers;
        const _String = String;
        const formatted = index.toLowerCase();
        _headers[formatted] = String(item);
      }
    }
  };
  items[14] = entry11;
  const entry12 = {
    key: "setTrackingName",
    value: function setTrackingName(_trackingName) {
      this._trackingName = _trackingName;
      return this;
    }
  };
  items[15] = entry12;
  const entry13 = {
    key: "setPerformanceLogger",
    value: function setPerformanceLogger(_performanceLogger) {
      this._performanceLogger = _performanceLogger;
      return this;
    }
  };
  items[16] = entry13;
  const entry14 = {
    key: "open",
    value: function open(str, _url, arg2) {
      const self = this;
      if (this.readyState !== this.UNSENT) {
        const _Error3 = Error;
        const prototype3 = Error.prototype;
        const self6 = this;
        const self7 = this;
        const error = new Error("Cannot open, already sending");
        throw error;
      } else {
        if (arg2 !== undefined) {
          if (!arg2) {
            const _Error = Error;
            const self2 = this;
            const self3 = this;
            const error1 = new Error("Synchronous http requests are not supported");
            throw error1;
          }
        }
        if (_url) {
          self._method = str.toUpperCase();
          self._url = _url;
          self._aborted = false;
          self.setReadyState(self.OPENED);
        } else {
          const _Error2 = Error;
          const prototype2 = Error.prototype;
          const self4 = this;
          const self5 = this;
          const error2 = new Error("Cannot load an empty url");
          throw error2;
        }
      }
    }
  };
  items[17] = entry14;
  const entry15 = {
    key: "send",
    value: function send(arg0) {
      let __didCreateRequest;
      let _headers;
      let _method;
      let _trackingName;
      let _url2;
      let timeout;
      const self = this;
      if (this.readyState !== this.OPENED) {
        const _Error2 = Error;
        const prototype2 = Error.prototype;
        const self4 = this;
        const self5 = this;
        const error = new Error("Request has not been opened");
        throw error;
      } else if (self._sent) {
        const _Error = Error;
        const self2 = this;
        const self3 = this;
        const error1 = new Error("Request has already been sent");
        throw error1;
      } else {
        self._sent = true;
        const _subscriptions = self._subscriptions;
        _subscriptions.push(closure_1_11.addListener("didSendNetworkData", (arg0) => {
          const items = [...arg0];
          return self.__didUploadProgress.apply(items);
        }));
        const _subscriptions1 = self._subscriptions;
        _subscriptions1.push(closure_1_11.addListener("didReceiveNetworkResponse", (arg0) => {
          const items = [...arg0];
          return self.__didReceiveResponse.apply(items);
        }));
        const _subscriptions2 = self._subscriptions;
        _subscriptions2.push(closure_1_11.addListener("didReceiveNetworkData", (arg0) => {
          const items = [...arg0];
          return self.__didReceiveData.apply(items);
        }));
        const _subscriptions3 = self._subscriptions;
        _subscriptions3.push(closure_1_11.addListener("didReceiveNetworkIncrementalData", (arg0) => {
          const items = [...arg0];
          return self.__didReceiveIncrementalData.apply(items);
        }));
        const _subscriptions4 = self._subscriptions;
        _subscriptions4.push(closure_1_11.addListener("didReceiveNetworkDataProgress", (arg0) => {
          const items = [...arg0];
          return self.__didReceiveDataProgress.apply(items);
        }));
        const _subscriptions5 = self._subscriptions;
        _subscriptions5.push(closure_1_11.addListener("didCompleteNetworkResponse", (arg0) => {
          const items = [...arg0];
          return self.__didCompleteResponse.apply(items);
        }));
        let str7 = "text";
        if (self._responseType === "arraybuffer") {
          str7 = "base64";
        }
        if (self._responseType === "blob") {
          str7 = "blob";
        }
        let _url = self._trackingName;
        if (_url == null) {
          _url = self._url;
        }
        const _String = String;
        self._perfKey = `network_XMLHttpRequest_${String(_url)}`;
        _performanceLogger = self._performanceLogger;
        _performanceLogger.startTimespan(self._perfKey);
        const _performance = performance;
        self._startTime = performance.now();
        invariant(self._method, "XMLHttpRequest method needs to be defined (%s).", _url);
        invariant(self._url, "XMLHttpRequest URL needs to be defined (%s).", _url);
        ({ _method, _trackingName } = self);
        const sendRequest = closure_1_11.sendRequest;
        ({ __didCreateRequest, _url: _url2, _headers, timeout } = self);
        sendRequest(_method, _trackingName, _url2, _headers, arg0, str7, self._incrementalEvents || self.onreadystatechange || self.onprogress, timeout, __didCreateRequest.bind(self), self.withCredentials);
      }
    }
  };
  items[18] = entry15;
  const entry16 = {
    key: "abort",
    value: function abort() {
      const self = this;
      this._aborted = true;
      if (this._requestId) {
        closure_1_11.abortRequest(self._requestId);
      }
      if (self.readyState !== self.UNSENT) {
        if (self.readyState !== self.OPENED) {
          if (self.readyState !== self.DONE) {
            self._reset();
            self.setReadyState(self.DONE);
          }
        }
      }
      self._reset();
    }
  };
  items[19] = entry16;
  const entry17 = {
    key: "setResponseHeaders",
    value: function setResponseHeaders(arg0) {
      let obj = arg0;
      const self = this;
      self.responseHeaders = arg0 || null;
      if (!obj) {
        obj = {};
      }
      const keys = Object.keys(obj);
      self._lowerCaseResponseHeaders = keys.reduce((acc, item) => {
        acc[item.toLowerCase()] = obj[item];
        return acc;
      }, {});
    }
  };
  items[20] = entry17;
  const entry18 = {
    key: "setReadyState",
    value: function setReadyState(DONE) {
      const self = this;
      this.readyState = DONE;
      dispatchTrustedEvent = closure_1_7.dispatchTrustedEvent;
      const _default1 = new module_166.default("readystatechange");
      dispatchTrustedEvent(this, _default1);
      if (DONE === this.DONE) {
        if (self._aborted) {
          const prototype3 = _default3.prototype;
          const self5 = this;
          const self6 = this;
          const dispatchTrustedEvent4 = closure_1_7.dispatchTrustedEvent;
          const _default31 = new module_166.default("abort");
          const result = dispatchTrustedEvent4(self, _default31);
        } else if (self._hasError) {
          const dispatchTrustedEvent3 = closure_1_7.dispatchTrustedEvent;
          const prototype2 = _default2.prototype;
          const self4 = this;
          if (self._timedOut) {
            const _default21 = new module_166.default("timeout");
            const result1 = dispatchTrustedEvent3(self, _default21);
          } else {
            const _default22 = new module_166.default("error");
            const result2 = dispatchTrustedEvent3(self, _default22);
          }
        } else {
          const prototype = _default.prototype;
          const self2 = this;
          const self3 = this;
          const dispatchTrustedEvent2 = closure_1_7.dispatchTrustedEvent;
          const _default5 = new module_166.default("load");
          const result3 = dispatchTrustedEvent2(self, _default5);
        }
        const prototype4 = _default4.prototype;
        const self7 = this;
        const self8 = this;
        const dispatchTrustedEvent5 = closure_1_7.dispatchTrustedEvent;
        const _default41 = new module_166.default("loadend");
        const result4 = dispatchTrustedEvent5(self, _default41);
      }
    }
  };
  items[21] = entry18;
  const entry19 = {
    key: "addEventListener",
    value: function addEventListener(arg0, arg1) {
      const self = this;
      if (arg0 === "readystatechange") {
        self._incrementalEvents = true;
      }
      const items = [arg0, arg1];
      XMLHttpRequest.default(XMLHttpRequest, "addEventListener", self, 3)(items);
    }
  };
  items[22] = entry19;
  const entry20 = {
    key: "_getMeasureURL",
    value: function _getMeasureURL() {
      let str = this._trackingName;
      if (str == null) {
        str = this._url;
      }
      if (str == null) {
        str = "Unknown URL";
      }
      return str;
    }
  };
  items[23] = entry20;
  const obj4 = {
    key: "onabort",
    get() {
      return module_230.getEventHandlerAttribute(this, "abort");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "abort", handleEvent);
    }
  };
  items[24] = obj4;
  const obj5 = {
    key: "onerror",
    get() {
      return module_230.getEventHandlerAttribute(this, "error");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "error", handleEvent);
    }
  };
  items[25] = obj5;
  const obj6 = {
    key: "onload",
    get() {
      return module_230.getEventHandlerAttribute(this, "load");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "load", handleEvent);
    }
  };
  items[26] = obj6;
  const obj7 = {
    key: "onloadstart",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadstart");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadstart", handleEvent);
    }
  };
  items[27] = obj7;
  const obj8 = {
    key: "onprogress",
    get() {
      return module_230.getEventHandlerAttribute(this, "progress");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "progress", handleEvent);
    }
  };
  items[28] = obj8;
  const obj9 = {
    key: "ontimeout",
    get() {
      return module_230.getEventHandlerAttribute(this, "timeout");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "timeout", handleEvent);
    }
  };
  items[29] = obj9;
  const obj10 = {
    key: "onloadend",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadend");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadend", handleEvent);
    }
  };
  items[30] = obj10;
  const obj11 = {
    key: "onreadystatechange",
    get() {
      return module_230.getEventHandlerAttribute(this, "readystatechange");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "readystatechange", handleEvent);
    }
  };
  items[31] = obj11;
  const entry21 = {
    key: "__setInterceptor_DO_NOT_USE",
    value: function __setInterceptor_DO_NOT_USE(_interceptor) {
      XMLHttpRequest._interceptor = _interceptor;
    }
  };
  const items1 = [entry21, ];
  const entry22 = {
    key: "enableProfiling",
    value: function enableProfiling(_profiling) {
      XMLHttpRequest._profiling = _profiling;
    }
  };
  items1[1] = entry22;
  return _createClass.default(XMLHttpRequest, items, items1);
})(module_231.default);
tmp5.UNSENT = 0;
tmp5.OPENED = 1;
tmp5.HEADERS_RECEIVED = 2;
tmp5.LOADING = 3;
tmp5.DONE = 4;
tmp5._interceptor = null;
tmp5._profiling = false;
let closure_21 = tmp5;

export default closure_21;
