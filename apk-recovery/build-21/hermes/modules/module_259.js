// Module ID: 259
// Function ID: 3598
// Dependencies: [8, 9, 235, 260]

// Module 259
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import BlobModule2 from "BlobModule" /* 235 */;
import module_260 from "module_260" /* 260 */;

function validateBaseUrl(formatted) {
  const obj = /^(?:(?:(?:https?|ftp):)?\/\/)(?:(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u00a1-\uffff][a-z0-9\u00a1-\uffff_-]{0,62})?[a-z0-9\u00a1-\uffff]\.)*(?:[a-z\u00a1-\uffff]{2,}\.?))(?::\d{2,5})?(?:[/?#]\S*)?$/;
  return obj.test(formatted);
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const BlobModule = _interopDefault(BlobModule2);
let closure_3 = null;
if (BlobModule.default) {
  let str = "string";
  const _default = BlobModule.default;
  if (typeof _default.getConstants().BLOB_URI_SCHEME === "string") {
    const _default2 = BlobModule.default;
    const constants = _default2.getConstants();
    let str2 = ":";
    closure_3 = `${tmp5.BLOB_URI_SCHEME}:`;
    if (typeof constants.BLOB_URI_HOST === "string") {
      let _HermesInternal = HermesInternal;
      let str3 = "//";
      let str4 = "/";
      closure_3 = `${tmp5.BLOB_URI_SCHEME}:` + "//" + constants.BLOB_URI_HOST + "/";
    }
  }
}
let closure_4 = (() => {
  class URL {
    constructor(_url, c5) {
      const self = this;
      URL.default(this, URL);
      this._searchParamsInstance = null;
      if (c5) {
        if (!validateBaseUrl(_url)) {
          let str1;
          if (typeof c5 === "string") {
            str1 = c5;
            if (!validateBaseUrl(c5)) {
              const _TypeError = TypeError;
              const _HermesInternal = HermesInternal;
              const self2 = this;
              const self3 = this;
              const typeError = new TypeError("Invalid base URL: " + c5);
              throw typeError;
            }
          } else {
            str1 = c5.toString();
          }
          let substr = str1;
          if (str1.endsWith("/")) {
            substr = str1.slice(0, str1.length - 1);
          }
          let combined = _url;
          if (!_url.startsWith("/")) {
            const _HermesInternal2 = HermesInternal;
            combined = "/" + _url;
          }
          let str4 = combined;
          if (substr.endsWith(combined)) {
            str4 = "";
          }
          const _HermesInternal3 = HermesInternal;
          self._url = "" + substr + str4;
        }
      }
      self._url = _url;
      _url = self._url;
      if (_url.includes("#")) {
        const str6 = self._url;
        const parts = str6.split("#");
        const str7 = parts[0];
        const obj3 = str7.split("://")[1];
        if (!obj3.includes("/")) {
          self._url = parts.join("/#");
        }
      }
      const _url2 = self._url;
      if (!_url2.endsWith("/")) {
        const _url3 = self._url;
        if (!_url3.includes("?")) {
          const _url4 = self._url;
          if (!_url4.includes("#")) {
            self._url = `${self._url}/`;
          }
        }
      }
    }
  }
  const items = [, , , , , , , , , , , , , ];
  const obj = {
    key: "hash",
    get() {
      const str = this._url;
      const match = str.match(/#([^/]*)/);
      let str2 = "";
      if (match) {
        const _HermesInternal = HermesInternal;
        str2 = "#" + match[1];
      }
      return str2;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "host",
    get() {
      const str = this._url;
      const match = str.match(/^https?:\/\/(?:[^@]+@)?([^:/?#]+)/);
      const str2 = this._url;
      const match1 = str2.match(/:(\d+)(?=[/?#]|$)/);
      let str3 = "";
      let str4 = "";
      if (match) {
        const tmp3 = match[1];
        if (match1) {
          const _HermesInternal = HermesInternal;
          str3 = ":" + match1[1];
        }
        str4 = tmp3 + str3;
      }
      return str4;
    }
  };
  items[1] = obj2;
  let obj3 = {
    key: "hostname",
    get() {
      const str = this._url;
      const match = str.match(/^https?:\/\/(?:[^@]+@)?([^:/?#]+)/);
      let str2 = "";
      if (match) {
        str2 = match[1];
      }
      return str2;
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "href",
    get() {
      return this.toString();
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "origin",
    get() {
      const str = this._url;
      const match = str.match(/^(https?:\/\/[^/]+)/);
      let str2 = "";
      if (match) {
        str2 = match[1];
      }
      return str2;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "password",
    get() {
      const str = this._url;
      const match = str.match(/https?:\/\/.*:(.*)@/);
      let str2 = "";
      if (match) {
        str2 = match[1];
      }
      return str2;
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "pathname",
    get() {
      const str = this._url;
      const match = str.match(/https?:\/\/[^/]+(\/[^?#]*)?/);
      let str2 = "/";
      if (match) {
        str2 = match[1] || "/";
      }
      return str2;
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "port",
    get() {
      const str = this._url;
      const match = str.match(/:(\d+)(?=[/?#]|$)/);
      let str2 = "";
      if (match) {
        str2 = match[1];
      }
      return str2;
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "protocol",
    get() {
      const str = this._url;
      const match = str.match(/^([a-zA-Z][a-zA-Z\d+\-.]*):/);
      let str2 = "";
      if (match) {
        str2 = `${tmp[1]}:`;
      }
      return str2;
    }
  };
  items[8] = obj9;
  const obj10 = {
    key: "search",
    get() {
      const str = this._url;
      const match = str.match(/\?([^#]*)/);
      let str2 = "";
      if (match) {
        const _HermesInternal = HermesInternal;
        str2 = "?" + match[1];
      }
      return str2;
    }
  };
  items[9] = obj10;
  const obj11 = {
    key: "searchParams",
    get() {
      const self = this;
      if (this._searchParamsInstance == null) {
        const _URLSearchParams = URLSearchParams;
        const self2 = this;
        const self3 = this;
        const uRLSearchParams = new URLSearchParams(self.search);
        self._searchParamsInstance = uRLSearchParams;
      }
      return self._searchParamsInstance;
    }
  };
  items[10] = obj11;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      return this.toString();
    }
  };
  items[11] = entry;
  const entry1 = {
    key: "toString",
    value: function toString() {
      let _searchParamsInstance;
      let _url;
      const self = this;
      if (this._searchParamsInstance === null) {
        return self._url;
      } else {
        ({ _searchParamsInstance, _url } = self);
        let str = "?";
        const str1 = _searchParamsInstance.toString();
        if (_url.indexOf("?") > -1) {
          str = "&";
        }
        return self._url + str + str1;
      }
    }
  };
  items[12] = entry1;
  const obj12 = {
    key: "username",
    get() {
      const str = this._url;
      const match = str.match(/^https?:\/\/([^:@]+)(?::[^@]*)?@/);
      let str2 = "";
      if (match) {
        str2 = match[1];
      }
      return str2;
    }
  };
  items[13] = obj12;
  const entry2 = {
    key: "createObjectURL",
    value: function createObjectURL(data) {
      if (closure_1_3 === null) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Cannot create URL for blob!");
        throw error;
      } else {
        const _HermesInternal = HermesInternal;
        return "" + closure_1_3 + data.data.blobId + "?offset=" + data.data.offset + "&size=" + data.size;
      }
    }
  };
  const items1 = [entry2, ];
  const entry3 = {
    key: "revokeObjectURL",
    value: function revokeObjectURL(arg0) {

    }
  };
  items1[1] = entry3;
  return _createClass.default(URL, items, items1);
})();
const URL_export = closure_4;

export const URLSearchParams = module_260.URLSearchParams;
export { URL_export as URL };
