// Module ID: 256
// Function ID: 3557
// Dependencies: [8, 9, 14, 19, 166, 230, 231, 257, 33]

// Module 256
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod166 from "module_166" /* 166 */;
import _mod231 from "module_231" /* 231 */;
import FileReaderModule2 from "FileReaderModule" /* 257 */;
import module_230 from "module_230" /* 230 */;
import byteLength from "byteLength" /* 33 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_166 = _interopDefault(_mod166);
const module_231 = _interopDefault(_mod231);
const FileReaderModule = _interopDefault(FileReaderModule2);
const tmp4 = ((module_231) => {
  class FileReader {
    constructor() {
      FileReader.default(this, FileReader);
      const defaultResult1 = _callSuper.default(this, FileReader);
      defaultResult1.EMPTY = 0;
      defaultResult1.LOADING = 1;
      defaultResult1.DONE = 2;
      defaultResult1._aborted = false;
      defaultResult1._reset();
      return defaultResult1;
    }
  }
  _inherits.default(FileReader, module_231);
  const entry = {
    key: "_reset",
    value: function _reset() {
      this._readyState = 0;
      this._error = null;
      this._result = null;
    }
  };
  const items = [entry, , , , , , , , , , , , , , ];
  const entry1 = {
    key: "_setReadyState",
    value: function _setReadyState(_readyState) {
      const self = this;
      this._readyState = _readyState;
      const dispatchEvent = this.dispatchEvent;
      const _default1 = new module_166.default("readystatechange");
      dispatchEvent(_default1);
      if (_readyState === 2) {
        if (self._aborted) {
          const prototype2 = _default2.prototype;
          const self3 = this;
          const self4 = this;
          const dispatchEvent3 = self.dispatchEvent;
          const _default21 = new module_166.default("abort");
          dispatchEvent3(_default21);
        } else {
          const dispatchEvent2 = self.dispatchEvent;
          const prototype = _default.prototype;
          const self2 = this;
          if (self._error) {
            const _default4 = new module_166.default("error");
            dispatchEvent2(_default4);
          } else {
            const _default5 = new module_166.default("load");
            dispatchEvent2(_default5);
          }
        }
        const prototype3 = _default3.prototype;
        const self5 = this;
        const self6 = this;
        const dispatchEvent4 = self.dispatchEvent;
        const _default31 = new module_166.default("loadend");
        dispatchEvent4(_default31);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "readAsArrayBuffer",
    value: function readAsArrayBuffer(data) {
      let self = this;
      this._aborted = false;
      if (data == null) {
        const _TypeError = TypeError;
        self = this;
        const self2 = this;
        const typeError = new TypeError("Failed to execute 'readAsArrayBuffer' on 'FileReader': parameter 1 is not of type 'Blob'");
        throw typeError;
      } else {
        const _default = FileReaderModule.default;
        const asDataURL = _default.readAsDataURL(data.data);
        asDataURL.then((result) => {
          if (!self._aborted) {
            self._result = byteLength.toByteArray(result.split(",")[1]).buffer;
            self._setReadyState(2);
          }
        }, (_error) => {
          if (!self._aborted) {
            self._error = _error;
            self._setReadyState(2);
          }
        });
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "readAsDataURL",
    value: function readAsDataURL(data) {
      let self = this;
      this._aborted = false;
      if (data == null) {
        const _TypeError = TypeError;
        self = this;
        const self2 = this;
        const typeError = new TypeError("Failed to execute 'readAsDataURL' on 'FileReader': parameter 1 is not of type 'Blob'");
        throw typeError;
      } else {
        const _default = FileReaderModule.default;
        const asDataURL = _default.readAsDataURL(data.data);
        asDataURL.then((_result) => {
          if (!self._aborted) {
            self._result = _result;
            self._setReadyState(2);
          }
        }, (_error) => {
          if (!self._aborted) {
            self._error = _error;
            self._setReadyState(2);
          }
        });
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "readAsText",
    value: function readAsText(data) {
      let self = this;
      let str = "UTF-8";
      if (arguments.length > 1) {
        str = "UTF-8";
        if (arguments[1] !== undefined) {
          str = arguments[1];
        }
      }
      this._aborted = false;
      if (data == null) {
        const _TypeError = TypeError;
        self = this;
        const self2 = this;
        const typeError = new TypeError("Failed to execute 'readAsText' on 'FileReader': parameter 1 is not of type 'Blob'");
        throw typeError;
      } else {
        const _default = FileReaderModule.default;
        const asText = _default.readAsText(data.data, str);
        asText.then((_result) => {
          if (!self._aborted) {
            self._result = _result;
            self._setReadyState(2);
          }
        }, (_error) => {
          if (!self._aborted) {
            self._error = _error;
            self._setReadyState(2);
          }
        });
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "abort",
    value: function abort() {
      const self = this;
      this._aborted = true;
      if (this._readyState !== 0) {
        if (self._readyState !== 2) {
          self._reset();
          self._setReadyState(2);
        }
      }
      self._reset();
    }
  };
  items[5] = entry5;
  const obj = {
    key: "readyState",
    get() {
      return this._readyState;
    }
  };
  items[6] = obj;
  const obj2 = {
    key: "error",
    get() {
      return this._error;
    }
  };
  items[7] = obj2;
  const obj3 = {
    key: "result",
    get() {
      return this._result;
    }
  };
  items[8] = obj3;
  const obj4 = {
    key: "onabort",
    get() {
      return module_230.getEventHandlerAttribute(this, "abort");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "abort", handleEvent);
    }
  };
  items[9] = obj4;
  const obj5 = {
    key: "onerror",
    get() {
      return module_230.getEventHandlerAttribute(this, "error");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "error", handleEvent);
    }
  };
  items[10] = obj5;
  const obj6 = {
    key: "onload",
    get() {
      return module_230.getEventHandlerAttribute(this, "load");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "load", handleEvent);
    }
  };
  items[11] = obj6;
  const obj7 = {
    key: "onloadstart",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadstart");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadstart", handleEvent);
    }
  };
  items[12] = obj7;
  const obj8 = {
    key: "onloadend",
    get() {
      return module_230.getEventHandlerAttribute(this, "loadend");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "loadend", handleEvent);
    }
  };
  items[13] = obj8;
  const obj9 = {
    key: "onprogress",
    get() {
      return module_230.getEventHandlerAttribute(this, "progress");
    },
    set(handleEvent) {
      const result = module_230.setEventHandlerAttribute(this, "progress", handleEvent);
    }
  };
  items[14] = obj9;
  return _createClass.default(FileReader, items);
})(module_231.default);
tmp4.EMPTY = 0;
tmp4.LOADING = 1;
tmp4.DONE = 2;
let closure_8 = tmp4;

export default closure_8;
