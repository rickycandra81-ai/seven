// Module ID: 249
// Function ID: 3430
// Dependencies: []

// Module 249
const fn = function(DOMException) {
  let tmp6;
  let tmp7;
  let closure_0 = DOMException;
  function isDataView(arg0) {
    let isPrototypeOfResult = arg0;
    if (isPrototypeOfResult) {
      const _DataView = DataView;
      isPrototypeOfResult = prototype.isPrototypeOf(arg0);
    }
    return isPrototypeOfResult;
  }
  function normalizeName(formatted) {
    let str = formatted;
    if (typeof formatted !== "string") {
      const _String = String;
      str = String(formatted);
    }
    obj = /[^a-z0-9\-#$%&'*+.^_`|~!]/i;
    if (!obj.test(str)) {
      if (str !== "") {
        return str.toLowerCase();
      }
    }
    const typeError = new TypeError("Invalid character in header field name: \"" + str + "\"");
    throw typeError;
  }
  function normalizeValue(str) {
    let StringResult = str;
    if (typeof str !== "string") {
      const _String = String;
      StringResult = String(str);
    }
    return StringResult;
  }
  function iteratorFor(items) {
    obj = {
      next() {
        const arr = items.shift();
        return { done: arr === undefined, value: arr };
      }
    };
    if (obj2.iterable) {
      const _Symbol = Symbol;
      obj[Symbol.iterator] = () => obj;
    }
    return obj;
  }
  class Headers {
    constructor(headers) {
      let self = this;
      this.map = {};
      if (headers instanceof Headers) {
        const item = headers.forEach(function(item, index) {
          this.append(index, item);
        }, self);
      } else {
        const _Array = Array;
        if (Array.isArray(headers)) {
          const item1 = headers.forEach(function(item) {
            const self = this;
            if (item.length != 2) {
              const _TypeError = TypeError;
              const self2 = this;
              const self3 = this;
              const typeError = new TypeError("Headers constructor: expected name/value pair to be length 2, found" + item.length);
              throw typeError;
            } else {
              self.append(item[0], item[1]);
            }
          }, self);
        } else if (headers) {
          const _Object = Object;
          const ownPropertyNames = Object.getOwnPropertyNames(headers);
          const item2 = ownPropertyNames.forEach(function(item) {
            this.append(item, headers[item]);
          }, self);
        }
      }
    }
  }
  let tmp = Headers;
  function consumed(_noBody) {
    if (!_noBody._noBody) {
      if (_noBody.bodyUsed) {
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("Already read");
        return reject(typeError);
      } else {
        _noBody.bodyUsed = true;
      }
    }
  }
  function fileReaderReady(fileReader) {
    let closure_0 = fileReader;
    const promise = new Promise((arg0, arg1) => {
      let closure_0 = arg0;
      let closure_1 = arg1;
      closure_0.onload = () => {
        closure_0(closure_0.result);
      };
      closure_0.onerror = () => {
        closure_1(closure_0.error);
      };
    });
    return promise;
  }
  function readBlobAsArrayBuffer(data) {
    const fileReader = new FileReader();
    const tmp = fileReaderReady(fileReader);
    const asArrayBuffer = fileReader.readAsArrayBuffer(data);
    return tmp;
  }
  function readBlobAsText(type) {
    const fileReader = new FileReader();
    obj2 = /charset=([A-Za-z0-9_-]+)/;
    const tmp = fileReaderReady(fileReader);
    const match = obj2.exec(type.type);
    let str = "utf-8";
    if (match) {
      str = match[1];
    }
    const asText = fileReader.readAsText(type, str);
    return tmp;
  }
  function readArrayBufferAsText(arg0) {
    let length;
    const uint8Array = new Uint8Array(arg0);
    const array = new Array(uint8Array.length);
    let num = 0;
    if (0 < uint8Array.length) {
      do {
        let _String = String;
        array[num] = String.fromCharCode(uint8Array[num]);
        num = num + 1;
        length = uint8Array.length;
      } while (num < length);
    }
    return array.join("");
  }
  function bufferClone(byteLength) {
    if (byteLength.slice) {
      return byteLength.slice(0);
    } else {
      const _Uint8Array = Uint8Array;
      const self = this;
      const self2 = this;
      const uint8Array = new Uint8Array(byteLength.byteLength);
      const _Uint8Array2 = Uint8Array;
      const prototype2 = Uint8Array.prototype;
      const self3 = this;
      const self4 = this;
      const set = uint8Array.set;
      const uint8Array1 = new Uint8Array(byteLength);
      const result = set(uint8Array1);
      return uint8Array.buffer;
    }
  }
  class Body {
    constructor() {
      let self = this;
      this.bodyUsed = false;
      this._initBody = function(_bodyInit) {
        let tmp;
        const self = this;
        this.bodyUsed = this.bodyUsed;
        this._bodyInit = _bodyInit;
        if (_bodyInit) {
          if (typeof _bodyInit === "string") {
            self._bodyText = _bodyInit;
            tmp = _bodyInit;
          } else {
            if (obj2.blob) {
              const _Blob = Blob;
              if (prototype.isPrototypeOf(_bodyInit)) {
                self._bodyBlob = _bodyInit;
                tmp = _bodyInit;
              }
            }
            if (obj2.formData) {
              const _FormData = FormData;
              const prototype2 = FormData.prototype;
              if (prototype2.isPrototypeOf(_bodyInit)) {
                self._bodyFormData = _bodyInit;
                tmp = _bodyInit;
              }
            }
            if (obj2.searchParams) {
              const _URLSearchParams = URLSearchParams;
              const prototype3 = URLSearchParams.prototype;
              if (prototype3.isPrototypeOf(_bodyInit)) {
                self._bodyText = _bodyInit.toString();
                tmp = _bodyInit;
              }
            }
            if (obj2.arrayBuffer) {
              if (obj2.blob) {
                if (isDataView(_bodyInit)) {
                  self._bodyArrayBuffer = bufferClone(_bodyInit.buffer);
                  const _Blob2 = Blob;
                  const items = [self._bodyArrayBuffer];
                  const prototype5 = Blob.prototype;
                  const self2 = this;
                  const self3 = this;
                  const blob = new Blob(items);
                  self._bodyInit = blob;
                  tmp = _bodyInit;
                }
              }
            }
            if (!obj2.arrayBuffer) {
              const _Object = Object;
              const callResult = toString.call(_bodyInit);
              self._bodyText = callResult;
              tmp = callResult;
            } else {
              const _ArrayBuffer = ArrayBuffer;
              const prototype4 = ArrayBuffer.prototype;
              self._bodyArrayBuffer = bufferClone(_bodyInit);
              tmp = _bodyInit;
            }
          }
        } else {
          self._noBody = true;
          self._bodyText = "";
          tmp = _bodyInit;
        }
        const headers = self.headers;
        if (!headers.get("content-type")) {
          if (typeof tmp === "string") {
            const headers4 = self.headers;
            const result = headers4.set("content-type", "text/plain;charset=UTF-8");
          } else {
            if (self._bodyBlob) {
              if (self._bodyBlob.type) {
                const headers3 = self.headers;
                const result1 = headers3.set("content-type", self._bodyBlob.type);
              }
            }
            if (obj2.searchParams) {
              const _URLSearchParams2 = URLSearchParams;
              const prototype6 = URLSearchParams.prototype;
              if (prototype6.isPrototypeOf(tmp)) {
                const headers2 = self.headers;
                const result2 = headers2.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8");
              }
            }
          }
        }
      };
      if (obj2.blob) {
        self.blob = function() {
          const self = this;
          const tmp = consumed(this);
          if (tmp) {
            return tmp;
          } else if (self._bodyBlob) {
            return Promise.resolve(self._bodyBlob);
          } else if (self._bodyArrayBuffer) {
            const _Blob2 = Blob;
            const items = [self._bodyArrayBuffer];
            const prototype3 = Blob.prototype;
            const self6 = this;
            const self7 = this;
            const resolve2 = Promise.resolve;
            const blob = new Blob(items);
            return resolve2(blob);
          } else if (self._bodyFormData) {
            const _Error = Error;
            const prototype2 = Error.prototype;
            const self4 = this;
            const self5 = this;
            const error = new Error("could not read FormData body as blob");
            throw error;
          } else {
            const _Blob = Blob;
            const items1 = [self._bodyText];
            const self2 = this;
            const self3 = this;
            const blob1 = new Blob(items1);
            return resolve(blob1);
          }
        };
      }
      self.arrayBuffer = function() {
        const self = this;
        if (this._bodyArrayBuffer) {
          const tmp7 = consumed(self);
          if (tmp7) {
            return tmp7;
          } else {
            const _ArrayBuffer = ArrayBuffer;
            const _bodyArrayBuffer = self._bodyArrayBuffer;
            if (ArrayBuffer.isView(self._bodyArrayBuffer)) {
              const buffer = _bodyArrayBuffer.buffer;
              return resolve(buffer.slice(self._bodyArrayBuffer.byteOffset, self._bodyArrayBuffer.byteOffset + self._bodyArrayBuffer.byteLength));
            } else {
              return resolve(_bodyArrayBuffer);
            }
          }
        } else if (obj2.blob) {
          const blobResult = self.blob();
          return blobResult.then(readBlobAsArrayBuffer);
        } else {
          const _Error = Error;
          const self2 = this;
          const self3 = this;
          const error = new Error("could not read as ArrayBuffer");
          throw error;
        }
      };
      self.text = function() {
        const self = this;
        const tmp = consumed(this);
        if (tmp) {
          return tmp;
        } else if (self._bodyBlob) {
          return readBlobAsText(self._bodyBlob);
        } else if (self._bodyArrayBuffer) {
          return Promise.resolve(readArrayBufferAsText(self._bodyArrayBuffer));
        } else if (self._bodyFormData) {
          const _Error = Error;
          const self2 = this;
          const self3 = this;
          const error = new Error("could not read FormData body as text");
          throw error;
        } else {
          return Promise.resolve(self._bodyText);
        }
      };
      if (obj2.formData) {
        self.formData = function() {
          const textResult = this.text();
          return textResult.then(decode);
        };
      }
      self.json = function() {
        const textResult = this.text();
        return textResult.then(JSON.parse);
      };
      return self;
    }
  }
  function normalizeMethod(str) {
    let tmp = str;
    const formatted = str.toUpperCase();
    if (closure_5.indexOf(formatted) > -1) {
      tmp = formatted;
    }
    return tmp;
  }
  class Request {
    constructor(bodyUsed, arg1) {
      let request = arg1;
      const self = this;
      if (this instanceof Request) {
        let _bodyInit;
        if (!request) {
          request = {};
        }
        const body = request.body;
        if (bodyUsed instanceof Request) {
          if (bodyUsed.bodyUsed) {
            const _TypeError3 = TypeError;
            const prototype8 = TypeError.prototype;
            const self16 = this;
            const self17 = this;
            const typeError = new TypeError("Already read");
            throw typeError;
          } else {
            ({ url: self.url, credentials: self.credentials } = bodyUsed);
            if (!request.headers) {
              const prototype2 = Headers.prototype;
              const self4 = this;
              const self5 = this;
              self.headers = new Headers(bodyUsed.headers);
              const tmp7 = new Headers(bodyUsed.headers);
            }
            ({ method: self.method, mode: self.mode, signal: self.signal } = bodyUsed);
            _bodyInit = body;
            if (!_bodyInit) {
              _bodyInit = body;
              if (bodyUsed._bodyInit != null) {
                _bodyInit = bodyUsed._bodyInit;
                bodyUsed.bodyUsed = true;
              }
            }
          }
        } else {
          const _String = String;
          self.url = String(bodyUsed);
          _bodyInit = body;
        }
        self.credentials = request.credentials || self.credentials || "same-origin";
        if (request.headers) {
          const prototype3 = Headers.prototype;
          const self6 = this;
          const self7 = this;
          self.headers = new Headers(request.headers);
          const tmp11 = new Headers(request.headers);
        }
        let str2 = request.method;
        const tmp13 = normalizeMethod;
        if (!str2) {
          str2 = self.method;
        }
        if (!str2) {
          str2 = "GET";
        }
        self.method = tmp13(str2);
        self.mode = request.mode || self.mode || null;
        let tmp14 = request.signal || self.signal;
        if (!tmp14) {
          let signal;
          if ("AbortController" in obj) {
            const _AbortController = AbortController;
            const prototype4 = AbortController.prototype;
            const self8 = this;
            const self9 = this;
            const abortController = new AbortController();
            signal = abortController.signal;
          }
          tmp14 = signal;
        }
        self.signal = tmp14;
        self.referrer = null;
        if (self.method === "GET") {
          if (_bodyInit) {
            const _TypeError2 = TypeError;
            const prototype7 = TypeError.prototype;
            const self14 = this;
            const self15 = this;
            const typeError1 = new TypeError("Body not allowed for GET or HEAD requests");
            throw typeError1;
          }
        }
        self._initBody(_bodyInit);
        if (self.method === "GET") {
          if (request.cache === "no-store") {
            obj = /([?&])_=[^&]*/;
            if (obj.test(self.url)) {
              const _Date2 = Date;
              const prototype6 = Date.prototype;
              const self12 = this;
              const self13 = this;
              const replace = str9.replace;
              new Date();
              self.url = replace(obj, `$1_=${obj4.getTime()}`);
            } else {
              let str10 = "?";
              obj2 = /\?/;
              if (obj2.test(self.url)) {
                str10 = "&";
              }
              const _Date = Date;
              const prototype5 = Date.prototype;
              const self10 = this;
              const self11 = this;
              new Date();
              self.url = `${self.url}${str10}_=${obj3.getTime()}`;
            }
          }
        }
      } else {
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError2 = new TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
        throw typeError2;
      }
    }
  }
  function decode(str) {
    const formData = new FormData();
    str = str.trim();
    let parts = str.split("&");
    const item = parts.forEach((item) => {
      const tmp = item;
      if (tmp) {
        const parts = item.split("=");
        const str2 = parts.shift();
        const replaced = str2.replace(/\+/g, " ");
        const _decodeURIComponent = decodeURIComponent;
        const str4 = parts.join("=");
        const replaced1 = str4.replace(/\+/g, " ");
        const append = formData.append;
        const _decodeURIComponent2 = decodeURIComponent;
        const decodeURIComponentResult = decodeURIComponent(replaced);
        append(decodeURIComponentResult, decodeURIComponent(replaced1));
      }
    });
    return formData;
  }
  function parseHeaders(str) {
    const tmp = new Headers();
    let closure_0 = tmp;
    str = str.replace(/\r?\n[\t ]+/g, " ");
    let parts = str.split("\r");
    const mapped = parts.map((arr) => {
      let substr = arr;
      if (arr.indexOf("\n") === 0) {
        substr = arr.substr(1, arr.length);
      }
      return substr;
    });
    const item = mapped.forEach((item) => {
      const parts = item.split(":");
      const str = parts.shift();
      const trimmed = str.trim();
      obj = parts;
      if (trimmed) {
        const joined = obj.join(":");
        try {
          closure_0.append(trimmed, tmp4);
        } catch (tmp7) {
          const _console = console;
          console.warn("Response " + tmp7.message);
        }
      }
    });
    return tmp;
  }
  class Response {
    constructor(_bodyInit, arg1) {
      let response = arg1;
      const self = this;
      if (this instanceof Response) {
        if (!response) {
          response = {};
        }
        self.type = "default";
        let num2 = 200;
        if (response.status !== undefined) {
          num2 = response.status;
        }
        self.status = num2;
        if (self.status >= 200) {
          if (self.status <= 599) {
            const tmp4 = self.status >= 200 && self.status < 300;
            self.ok = tmp4;
            let str4 = "";
            if (response.statusText !== undefined) {
              str4 = `${response.statusText}`;
            }
            self.statusText = str4;
            const prototype2 = Headers.prototype;
            const self4 = this;
            const self5 = this;
            self.headers = new Headers(response.headers);
            self.url = response.url || "";
            const tmp6 = new Headers(response.headers);
            self._initBody(_bodyInit);
          }
        }
        const _RangeError = RangeError;
        const prototype3 = RangeError.prototype;
        const self6 = this;
        const self7 = this;
        const rangeError = new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        throw rangeError;
      } else {
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("Please use the \"new\" operator, this DOM object constructor cannot be called as a function.");
        throw typeError;
      }
    }
  }
  function fetch(arg0, arg1) {
    DOMException = arg0;
    let config = arg1;
    const promise = new Promise(function(arg0, fn) {
      let closure_0;
      let href;
      DOMException = arg0;
      config = fn;
      function abortXhr() {
        xMLHttpRequest.abort();
      }
      let tmp = new Request(DOMException, config);
      let closure_2 = tmp;
      if (tmp.signal) {
        if (tmp.signal.aborted) {
          DOMException = DOMException.DOMException;
          const prototype = DOMException.prototype;
          const self = this;
          const self2 = this;
          let dOMException = new DOMException("Aborted", "AbortError");
          return fn(dOMException);
        }
      }
      const xMLHttpRequest = new XMLHttpRequest();
      xMLHttpRequest.onload = () => {
        let responseURL;
        let tmp;
        let tmp2;
        obj = { statusText: xMLHttpRequest.statusText, headers: tmp(tmp2), url: responseURL };
        tmp = parseHeaders;
        const url = closure_2.url;
        tmp2 = xMLHttpRequest.getAllResponseHeaders() || "";
        if (url.indexOf("file://") !== 0) {
          obj.status = xMLHttpRequest.status;
        } else {
          obj.status = 200;
        }
        if ("responseURL" in xMLHttpRequest) {
          responseURL = xMLHttpRequest.responseURL;
        } else {
          headers = obj.headers;
          responseURL = headers.get("X-Request-URL");
        }
        let closure_1 = "response" in xMLHttpRequest ? tmp7.response : tmp7.responseText;
        const timerId = setTimeout(() => {
          const tmp = new Response(closure_1, obj);
          obj(tmp);
        }, 0);
      };
      xMLHttpRequest.onerror = () => {
        const timerId = setTimeout(() => {
          const typeError = new TypeError("Network request failed");
          headers(typeError);
        }, 0);
      };
      xMLHttpRequest.ontimeout = () => {
        const timerId = setTimeout(() => {
          const typeError = new TypeError("Network request timed out");
          headers(typeError);
        }, 0);
      };
      xMLHttpRequest.onabort = () => {
        const timerId = setTimeout(() => {
          const dOMException = new DOMException.DOMException("Aborted", "AbortError");
          headers(dOMException);
        }, 0);
      };
      let url = tmp.url;
      try {
        if (tmp5 === "") {
          const tmp7 = config;
          if (config.location.href) {
            href = config.location.href;
          }
          tmp3(tmp4, href, true);
          if (tmp.credentials === "include") {
            xMLHttpRequest.withCredentials = true;
          } else if (tmp.credentials === "omit") {
            xMLHttpRequest.withCredentials = false;
          }
          if ("responseType" in xMLHttpRequest) {
            if (obj2.blob) {
              xMLHttpRequest.responseType = "blob";
            } else if (obj2.arrayBuffer) {
              xMLHttpRequest.responseType = "arraybuffer";
            }
          }
          const tmp12 = config;
          if (tmp12) {
            if (typeof config.headers === "object") {
              if (!(config.headers instanceof Headers)) {
                closure_4 = [];
                const _Object = Object;
                const ownPropertyNames = Object.getOwnPropertyNames(config.headers);
                const item = ownPropertyNames.forEach((item) => {
                  closure_4.push(normalizeName(item));
                  xMLHttpRequest.setRequestHeader(item, normalizeValue(headers.headers[item]));
                });
                let headers = tmp.headers;
                const item1 = headers.forEach((item, index) => {
                  if (closure_4.indexOf(index) === -1) {
                    xMLHttpRequest.setRequestHeader(index, item);
                  }
                });
              }
              if (tmp.signal) {
                let signal = tmp.signal;
                const listener = signal.addEventListener("abort", abortXhr);
                xMLHttpRequest.onreadystatechange = () => {
                  if (xMLHttpRequest.readyState === 4) {
                    const signal = closure_2.signal;
                    const removed = signal.removeEventListener("abort", abortXhr);
                  }
                };
              }
              let _bodyInit = null;
              const send = xMLHttpRequest.send;
              if (typeof tmp._bodyInit !== "undefined") {
                _bodyInit = tmp._bodyInit;
              }
              send(_bodyInit);
            }
          }
          const headers1 = tmp.headers;
          const item2 = headers1.forEach((item, index) => {
            xMLHttpRequest.setRequestHeader(index, item);
          });
        }
        href = url;
      } catch (err) {
        href = url;
      }
    });
    return promise;
  }
  let obj = typeof globalThis !== "undefined" && globalThis;
  if (!obj) {
    const _self = self;
    let tmp2 = typeof self !== "undefined" && self;
    obj = tmp2;
  }
  if (!obj) {
    let tmp3 = closure_0;
    let tmp4 = typeof closure_0 !== "undefined" && closure_0;
    obj = tmp4;
  }
  if (!obj) {
    obj = {};
  }
  let tmp5 = obj;
  let obj2 = { searchParams: "URLSearchParams" in obj, iterable: tmp6, blob: tmp7, formData: "FormData" in tmp5, arrayBuffer: "ArrayBuffer" in tmp5 };
  tmp6 = "Symbol" in obj;
  if (tmp6) {
    let _Symbol = Symbol;
    let str = "iterator";
    tmp6 = "iterator" in Symbol;
  }
  tmp7 = "FileReader" in tmp5;
  if (tmp7) {
    let str2 = "Blob";
    tmp7 = "Blob" in tmp5;
  }
  if (tmp7) {
    let flag;
    try {
      let _Blob = Blob;
      let self = this;
      let blob = new Blob();
      flag = true;
      tmp7 = flag;
    } catch (err) {
      flag = false;
    }
  }
  if (obj2.arrayBuffer) {
    let closure_3 = ["[object Int8Array]", "[object Uint8Array]", "[object Uint8ClampedArray]", "[object Int16Array]", "[object Uint16Array]", "[object Int32Array]", "[object Uint32Array]", "[object Float32Array]", "[object Float64Array]"];
    let _ArrayBuffer = ArrayBuffer;
    let closure_4 = ArrayBuffer.isView || ((arr) => {
      let tmp = arr;
      if (tmp) {
        const _Object = Object;
        tmp = closure_3.indexOf(toString.call(arr)) > -1;
      }
      return tmp;
    });
  }
  class tmp {
    append(formatted, arg1) {
      const tmp = normalizeName(formatted);
      const tmp2 = normalizeValue(arg1);
      let text = tmp2;
      const map = this.map;
      if (this.map[tmp]) {
        text = `${tmp3}, ${tmp2}`;
      }
      map[tmp] = text;
    }
    delete(formatted) {
      const map = this.map;
      delete map[normalizeName(undefined, formatted)];
    }
    get(formatted) {
      const tmp = normalizeName(formatted);
      let tmp2 = null;
      if (this.has(tmp)) {
        tmp2 = this.map[tmp];
      }
      return tmp2;
    }
    has(formatted) {
      const map = this.map;
      return map.hasOwnProperty(normalizeName(formatted));
    }
    set(formatted, arg1) {
      const map = this.map;
      const tmp = normalizeName(formatted);
      map[tmp] = normalizeValue(arg1);
    }
    forEach(call, arr) {
      const self = this;
      for (const key10005 in this.map) {
        let map = self.map;
        let tmp6 = key10005;
        if (!map.hasOwnProperty(key10005)) {
          continue;
        } else {
          let callResult = call.call(arr, self.map[key10005], tmp6, self);
          continue;
        }
        continue;
      }
    }
    keys() {
      const items = [];
      const item = this.forEach((item, index) => {
        items.push(index);
      });
      return iteratorFor(items);
    }
    values() {
      const items = [];
      const item = this.forEach((item) => {
        items.push(item);
      });
      return iteratorFor(items);
    }
    entries() {
      let items = [];
      const item = this.forEach((item, index) => {
        items = [index, item];
        items.push(items);
      });
      return iteratorFor(items);
    }
  }
  if (obj2.iterable) {
    const _Symbol2 = Symbol;
    tmp.prototype[Symbol.iterator] = tmp.prototype.entries;
  }
  let closure_5 = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
  class r10019 {
    clone() {
      obj = { body: this._bodyInit };
      const tmp = new Request(this, obj);
      return tmp;
    }
  }
  let callResult = Body.call(Request.prototype);
  Body.call(Response.prototype);
  class r10023 {
    clone() {
      const _bodyInit = this._bodyInit;
      obj = { status: this.status, statusText: this.statusText, headers: new Headers(this.headers), url: this.url };
      new Headers(this.headers);
      const tmp2 = new Response(_bodyInit, obj);
      return tmp2;
    }
    static error() {
      const tmp = new Response(null, { status: 200, statusText: "" });
      tmp.ok = false;
      tmp.status = 0;
      tmp.type = "error";
      return tmp;
    }
    static redirect(location, status) {
      if (closure_6.indexOf(status) === -1) {
        const _RangeError = RangeError;
        const prototype2 = RangeError.prototype;
        const self3 = this;
        const self4 = this;
        const rangeError = new RangeError("Invalid status code");
        throw rangeError;
      } else {
        obj = { status, headers: obj2 };
        const prototype = Response.prototype;
        const self = this;
        const self2 = this;
        obj2 = { location };
        const tmp5 = new Response(null, obj);
        return tmp5;
      }
    }
  }
  let closure_6 = [301, 302, 303, 307, 308];
  DOMException.DOMException = tmp5.DOMException;
  try {
    let tmp13 = DOMException;
    DOMException = DOMException.DOMException;
    let prototype2 = DOMException.prototype;
    let self2 = this;
    let dOMException = new DOMException();
    fetch.polyfill = true;
    class Headers {
      constructor(headers) {
        let self = this;
        this.map = {};
        if (headers instanceof Headers) {
          const item = headers.forEach(function(item, index) {
            this.append(index, item);
          }, self);
        } else {
          const _Array = Array;
          if (Array.isArray(headers)) {
            const item1 = headers.forEach(function(item) {
              const self = this;
              if (item.length != 2) {
                const _TypeError = TypeError;
                const self2 = this;
                const self3 = this;
                const typeError = new TypeError("Headers constructor: expected name/value pair to be length 2, found" + item.length);
                throw typeError;
              } else {
                self.append(item[0], item[1]);
              }
            }, self);
          } else if (headers) {
            const _Object = Object;
            const ownPropertyNames = Object.getOwnPropertyNames(headers);
            const item2 = ownPropertyNames.forEach(function(item) {
              this.append(item, headers[item]);
            }, self);
          }
        }
      }
    }
    DOMException.Headers = Headers;
    DOMException.Request = Request;
    DOMException.Response = Response;
    DOMException.fetch = fetch;
    const _Object2 = Object;
    const obj3 = { value: true };
    class Body {
      constructor() {
        let self = this;
        this.bodyUsed = false;
        this._initBody = function(_bodyInit) {
          let tmp;
          const self = this;
          this.bodyUsed = this.bodyUsed;
          this._bodyInit = _bodyInit;
          if (_bodyInit) {
            if (typeof _bodyInit === "string") {
              self._bodyText = _bodyInit;
              tmp = _bodyInit;
            } else {
              if (obj2.blob) {
                const _Blob = Blob;
                if (prototype.isPrototypeOf(_bodyInit)) {
                  self._bodyBlob = _bodyInit;
                  tmp = _bodyInit;
                }
              }
              if (obj2.formData) {
                const _FormData = FormData;
                const prototype2 = FormData.prototype;
                if (prototype2.isPrototypeOf(_bodyInit)) {
                  self._bodyFormData = _bodyInit;
                  tmp = _bodyInit;
                }
              }
              if (obj2.searchParams) {
                const _URLSearchParams = URLSearchParams;
                const prototype3 = URLSearchParams.prototype;
                if (prototype3.isPrototypeOf(_bodyInit)) {
                  self._bodyText = _bodyInit.toString();
                  tmp = _bodyInit;
                }
              }
              if (obj2.arrayBuffer) {
                if (obj2.blob) {
                  if (isDataView(_bodyInit)) {
                    self._bodyArrayBuffer = bufferClone(_bodyInit.buffer);
                    const _Blob2 = Blob;
                    const items = [self._bodyArrayBuffer];
                    const prototype5 = Blob.prototype;
                    const self2 = this;
                    const self3 = this;
                    const blob = new Blob(items);
                    self._bodyInit = blob;
                    tmp = _bodyInit;
                  }
                }
              }
              if (!obj2.arrayBuffer) {
                const _Object = Object;
                const callResult = toString.call(_bodyInit);
                self._bodyText = callResult;
                tmp = callResult;
              } else {
                const _ArrayBuffer = ArrayBuffer;
                const prototype4 = ArrayBuffer.prototype;
                self._bodyArrayBuffer = bufferClone(_bodyInit);
                tmp = _bodyInit;
              }
            }
          } else {
            self._noBody = true;
            self._bodyText = "";
            tmp = _bodyInit;
          }
          const headers = self.headers;
          if (!headers.get("content-type")) {
            if (typeof tmp === "string") {
              const headers4 = self.headers;
              const result = headers4.set("content-type", "text/plain;charset=UTF-8");
            } else {
              if (self._bodyBlob) {
                if (self._bodyBlob.type) {
                  const headers3 = self.headers;
                  const result1 = headers3.set("content-type", self._bodyBlob.type);
                }
              }
              if (obj2.searchParams) {
                const _URLSearchParams2 = URLSearchParams;
                const prototype6 = URLSearchParams.prototype;
                if (prototype6.isPrototypeOf(tmp)) {
                  const headers2 = self.headers;
                  const result2 = headers2.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8");
                }
              }
            }
          }
        };
        if (obj2.blob) {
          self.blob = function() {
            const self = this;
            const tmp = consumed(this);
            if (tmp) {
              return tmp;
            } else if (self._bodyBlob) {
              return Promise.resolve(self._bodyBlob);
            } else if (self._bodyArrayBuffer) {
              const _Blob2 = Blob;
              const items = [self._bodyArrayBuffer];
              const prototype3 = Blob.prototype;
              const self6 = this;
              const self7 = this;
              const resolve2 = Promise.resolve;
              const blob = new Blob(items);
              return resolve2(blob);
            } else if (self._bodyFormData) {
              const _Error = Error;
              const prototype2 = Error.prototype;
              const self4 = this;
              const self5 = this;
              const error = new Error("could not read FormData body as blob");
              throw error;
            } else {
              const _Blob = Blob;
              const items1 = [self._bodyText];
              const self2 = this;
              const self3 = this;
              const blob1 = new Blob(items1);
              return resolve(blob1);
            }
          };
        }
        self.arrayBuffer = function() {
          const self = this;
          if (this._bodyArrayBuffer) {
            const tmp7 = consumed(self);
            if (tmp7) {
              return tmp7;
            } else {
              const _ArrayBuffer = ArrayBuffer;
              const _bodyArrayBuffer = self._bodyArrayBuffer;
              if (ArrayBuffer.isView(self._bodyArrayBuffer)) {
                const buffer = _bodyArrayBuffer.buffer;
                return resolve(buffer.slice(self._bodyArrayBuffer.byteOffset, self._bodyArrayBuffer.byteOffset + self._bodyArrayBuffer.byteLength));
              } else {
                return resolve(_bodyArrayBuffer);
              }
            }
          } else if (obj2.blob) {
            const blobResult = self.blob();
            return blobResult.then(readBlobAsArrayBuffer);
          } else {
            const _Error = Error;
            const self2 = this;
            const self3 = this;
            const error = new Error("could not read as ArrayBuffer");
            throw error;
          }
        };
        self.text = function() {
          const self = this;
          const tmp = consumed(this);
          if (tmp) {
            return tmp;
          } else if (self._bodyBlob) {
            return readBlobAsText(self._bodyBlob);
          } else if (self._bodyArrayBuffer) {
            return Promise.resolve(readArrayBufferAsText(self._bodyArrayBuffer));
          } else if (self._bodyFormData) {
            const _Error = Error;
            const self2 = this;
            const self3 = this;
            const error = new Error("could not read FormData body as text");
            throw error;
          } else {
            return Promise.resolve(self._bodyText);
          }
        };
        if (obj2.formData) {
          self.formData = function() {
            const textResult = this.text();
            return textResult.then(decode);
          };
        }
        self.json = function() {
          const textResult = this.text();
          return textResult.then(JSON.parse);
        };
        return self;
      }
    }
  } catch (err) {
    DOMException.DOMException = function(message, name) {
      this.message = message;
      this.name = name;
      this.stack = Error(message).stack;
    };
    let _Object = Object;
    let _Error = Error;
    DOMException.DOMException.prototype = Object.create(Error.prototype);
    DOMException.DOMException.prototype.constructor = DOMException.DOMException;
  }
};
if (typeof exports === "object") {
  let tmp = module;
  let str = "undefined";
  if (typeof module !== "undefined") {
    fn(exports);
  }
}
if (typeof globalThis.define === "function") {
  if (globalThis.define.amd) {
    const define2 = globalThis.define;
    globalThis.define(["exports"], fn);
  }
}
let obj = {};
this.WHATWGFetch = obj;
fn(obj);
