// Module ID: 30
// Function ID: 799
// Name: implementation
// Dependencies: [8, 9, 31, 37, 44]

// Module 30 (implementation)
import _classCallCheck from "_classCallCheck" /* 8 */;
import _createClass from "_createClass" /* 9 */;
import module_31 from "module_31" /* 31 */;
import module_37 from "module_37" /* 37 */;
import module_44 from "module_44" /* 44 */;

let closure_0 = _classCallCheck.default;
let closure_1 = _createClass.default;

export const implementation = (() => {
  let authStore;
  class URLImpl {
    constructor(arg0, URLImpl) {
      const self = this;
      URLImpl(this, URLImpl);
      const first = URLImpl[0];
      let basicURLParseResult = null;
      if (URLImpl[1] !== undefined) {
        basicURLParseResult = authStore.basicURLParse(tmp3);
        if (basicURLParseResult === null) {
          const _TypeError2 = TypeError;
          const _HermesInternal2 = HermesInternal;
          const prototype2 = TypeError.prototype;
          const self4 = this;
          const self5 = this;
          const typeError = new TypeError("Invalid base URL: " + tmp3);
          throw typeError;
        }
      }
      const obj = { baseURL: basicURLParseResult };
      const basicURLParseResult1 = authStore.basicURLParse(first, obj);
      if (basicURLParseResult1 === null) {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self2 = this;
        const self3 = this;
        const typeError1 = new TypeError("Invalid URL: " + first);
        throw typeError1;
      } else {
        let str = "";
        if (basicURLParseResult1.query !== null) {
          str = basicURLParseResult1.query;
        }
        self._url = basicURLParseResult1;
        const items = [str];
        const obj2 = { doNotStripQMark: true };
        self._query = module_44.createImpl(arg0, items, obj2);
        self._query._url = self;
      }
    }
  }
  let obj = {
    key: "href",
    get() {
      return authStore.serializeURL(this._url);
    },
    set(c5) {
      const self = this;
      const basicURLParseResult = authStore.basicURLParse(c5);
      if (basicURLParseResult === null) {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("Invalid URL: " + c5);
        throw typeError;
      } else {
        self._url = basicURLParseResult;
        const _list = self._query._list;
        _list.splice(0);
        const query = basicURLParseResult.query;
        if (query !== null) {
          self._query._list = module_37.parseUrlencoded(query);
        }
      }
    }
  };
  let items = [obj, , , , , , , , , , , , ];
  let obj2 = {
    key: "origin",
    get() {
      return authStore.serializeURLOrigin(this._url);
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "protocol",
    get() {
      return this._url.scheme + ":";
    },
    set(arg0) {
      const obj = { url: this._url, stateOverride: "scheme start" };
      authStore.basicURLParse(`${arg0}:`, obj);
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "username",
    get() {
      return this._url.username;
    },
    set(arg0) {
      if (!authStore.cannotHaveAUsernamePasswordPort(this._url)) {
        authStore.setTheUsername(this._url, arg0);
      }
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "password",
    get() {
      return this._url.password;
    },
    set(arg0) {
      if (!authStore.cannotHaveAUsernamePasswordPort(this._url)) {
        authStore.setThePassword(this._url, arg0);
      }
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "host",
    get() {
      const _url = this._url;
      if (_url.host === null) {
        return "";
      } else if (_url.port === null) {
        return authStore.serializeHost(_url.host);
      } else {
        const text = `${closure_1_2.serializeHost(_url.host)}:`;
        return `${closure_1_2.serializeHost(_url.host)}:` + authStore.serializeInteger(_url.port);
      }
    },
    set(arg0) {
      if (!this._url.cannotBeABaseURL) {
        const obj = { url: tmp._url, stateOverride: "host" };
        authStore.basicURLParse(arg0, obj);
      }
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "hostname",
    get() {
      if (this._url.host === null) {
        return "";
      } else {
        return authStore.serializeHost(tmp._url.host);
      }
    },
    set(arg0) {
      if (!this._url.cannotBeABaseURL) {
        const obj = { url: tmp._url, stateOverride: "hostname" };
        authStore.basicURLParse(arg0, obj);
      }
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "port",
    get() {
      if (this._url.port === null) {
        return "";
      } else {
        return authStore.serializeInteger(tmp._url.port);
      }
    },
    set(arg0) {
      const self = this;
      if (!authStore.cannotHaveAUsernamePasswordPort(this._url)) {
        if (arg0 === "") {
          self._url.port = null;
        } else {
          const obj = { url: self._url, stateOverride: "port" };
          authStore.basicURLParse(arg0, obj);
        }
      }
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "pathname",
    get() {
      const path1 = this._url.path;
      if (this._url.cannotBeABaseURL) {
        return path1[0];
      } else if (path1.length === 0) {
        return "";
      } else {
        const path = tmp._url.path;
        return "/" + path.join("/");
      }
    },
    set(arg0) {
      const self = this;
      if (!this._url.cannotBeABaseURL) {
        self._url.path = [];
        const obj = { url: self._url, stateOverride: "path start" };
        authStore.basicURLParse(arg0, obj);
      }
    }
  };
  items[8] = obj9;
  const obj10 = {
    key: "search",
    get() {
      const self = this;
      if (this._url.query !== null) {
        if (self._url.query !== "") {
          return "?" + self._url.query;
        }
      }
      return "";
    },
    set(str) {
      const self = this;
      const _url = this._url;
      if (str === "") {
        _url.query = null;
        self._query._list = [];
      } else {
        let substr = str;
        if (str[0] === "?") {
          substr = str.substring(1);
        }
        _url.query = "";
        const obj = { url: _url, stateOverride: "query" };
        authStore.basicURLParse(substr, obj);
        self._query._list = module_37.parseUrlencoded(substr);
      }
    }
  };
  items[9] = obj10;
  const obj11 = {
    key: "searchParams",
    get() {
      return this._query;
    }
  };
  items[10] = obj11;
  const obj12 = {
    key: "hash",
    get() {
      const self = this;
      if (this._url.fragment !== null) {
        if (self._url.fragment !== "") {
          return "#" + self._url.fragment;
        }
      }
      return "";
    },
    set(str) {
      const self = this;
      if (str === "") {
        self._url.fragment = null;
      } else {
        let substr = str;
        if (str[0] === "#") {
          substr = str.substring(1);
        }
        self._url.fragment = "";
        const obj = { url: self._url, stateOverride: "fragment" };
        authStore.basicURLParse(substr, obj);
      }
    }
  };
  items[11] = obj12;
  const entry = {
    key: "toJSON",
    value: function toJSON() {
      return this.href;
    }
  };
  items[12] = entry;
  return closure_1(URLImpl, items);
})();
