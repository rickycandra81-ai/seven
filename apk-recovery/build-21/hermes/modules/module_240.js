// Module ID: 240
// Function ID: 3352
// Dependencies: [8, 9]

// Module 240
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

function createPerformanceLogger() {
  const tmp = new closure_4();
  return tmp;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let fn = global.nativeQPLTimestamp;
if (fn == null) {
  fn = () => {
    const _performance = global.performance;
    return _performance.now();
  };
}
let closure_4 = (() => {
  class PerformanceLogger {
    constructor() {
      _classCallCheck.default(this, PerformanceLogger);
      this._timespans = {};
      this._extras = {};
      this._points = {};
      this._pointExtras = {};
      this._closed = false;
    }
  }
  const entry = {
    key: "addTimespan",
    value: function addTimespan(arg0, arg1, endTime, startExtras, endExtras) {
      let num = arg1;
      const self = this;
      if (!this._closed) {
        if (!self._timespans[arg0]) {
          const _timespans = self._timespans;
          const obj = { startTime: num, endTime, totalTime: endTime - num, startExtras, endExtras };
          if (!num) {
            num = 0;
          }
          _timespans[arg0] = obj;
        }
      }
    }
  };
  const items = [entry, , , , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "append",
    value: function append(getTimespans) {
      const obj = {};
      const merged = Object.assign(getTimespans.getTimespans());
      const merged1 = Object.assign(this._timespans);
      this._timespans = obj;
      const obj2 = {};
      const merged2 = Object.assign(getTimespans.getExtras());
      const merged3 = Object.assign(this._extras);
      this._extras = obj2;
      const obj3 = {};
      const merged4 = Object.assign(getTimespans.getPoints());
      const merged5 = Object.assign(this._points);
      this._points = obj3;
      const obj4 = {};
      const merged6 = Object.assign(getTimespans.getPointExtras());
      const merged7 = Object.assign(this._pointExtras);
      this._pointExtras = obj4;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "clear",
    value: function clear() {
      this._timespans = {};
      this._extras = {};
      this._points = {};
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "clearCompleted",
    value: function clearCompleted() {
      const self = this;
      for (const key10005 in this._timespans) {
        let tmp3 = self._timespans[key10005];
        let totalTime;
        let tmp2 = key10005;
        if (tmp3 != null) {
          totalTime = tmp3.totalTime;
        }
        if (totalTime == null) {
          continue;
        } else {
          delete self._timespans[tmp2];
          continue;
        }
        continue;
      }
      self._extras = {};
      self._points = {};
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "close",
    value: function close() {
      this._closed = true;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "currentTimestamp",
    value: function currentTimestamp() {
      return fn();
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "getExtras",
    value: function getExtras() {
      return this._extras;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "getPoints",
    value: function getPoints() {
      return this._points;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "getPointExtras",
    value: function getPointExtras() {
      return this._pointExtras;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "getTimespans",
    value: function getTimespans() {
      return this._timespans;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "hasTimespan",
    value: function hasTimespan(arg0) {
      return this._timespans[arg0];
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "isClosed",
    value: function isClosed() {
      return this._closed;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "logEverything",
    value: function logEverything() {

    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "markPoint",
    value: function markPoint(initializeCore_end) {
      const self = this;
      if (arguments.length > 1) {
        let tmp;
        let tmp2;
        if (arguments[1] !== undefined) {
          tmp = arguments[1];
        }
        if (arguments.length > 2) {
          tmp2 = arguments[2];
        }
        if (!self._closed) {
          if (self._points[initializeCore_end] == null) {
            self._points[initializeCore_end] = tmp;
            if (tmp2) {
              self._pointExtras[initializeCore_end] = tmp2;
            }
          }
        }
      }
      tmp = fn();
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "removeExtra",
    value: function removeExtra(arg0) {
      const tmp = this._extras[arg0];
      delete this._extras[arg0];
      return tmp;
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "setExtra",
    value: function setExtra(usedReactConcurrentRoot, _1) {
      const self = this;
      if (!this._closed) {
        const _extras = self._extras;
        if (!_extras.hasOwnProperty(usedReactConcurrentRoot)) {
          self._extras[usedReactConcurrentRoot] = _1;
        }
      }
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "startTimespan",
    value: function startTimespan(_perfKey) {
      const self = this;
      if (arguments.length > 1) {
        let tmp;
        let tmp2;
        if (arguments[1] !== undefined) {
          tmp = arguments[1];
        }
        if (arguments.length > 2) {
          tmp2 = arguments[2];
        }
        if (!self._closed) {
          if (!self._timespans[_perfKey]) {
            const obj = { startTime: tmp, startExtras: tmp2 };
            self._timespans[_perfKey] = obj;
          }
        }
      }
      tmp = fn();
    }
  };
  items[16] = entry16;
  const entry17 = {
    key: "stopTimespan",
    value: function stopTimespan(_perfKey) {
      let endTime;
      let startTime;
      const self = this;
      if (arguments.length > 1) {
        let tmp;
        let tmp2;
        if (arguments[1] !== undefined) {
          tmp = arguments[1];
        }
        if (arguments.length > 2) {
          tmp2 = arguments[2];
        }
        if (!self._closed) {
          if (self._timespans[_perfKey]) {
            if (self._timespans[_perfKey].startTime != null) {
              if (self._timespans[_perfKey].endTime == null) {
                self._timespans[_perfKey].endExtras = tmp2;
                self._timespans[_perfKey].endTime = tmp;
                ({ startTime, endTime } = self._timespans[_perfKey]);
                if (!startTime) {
                  startTime = 0;
                }
                self._timespans[_perfKey].totalTime = endTime - startTime;
              }
            }
          }
        }
      }
      tmp = fn();
    }
  };
  items[17] = entry17;
  return _createClass.default(PerformanceLogger, items);
})();

export default createPerformanceLogger;
export const getCurrentTimestamp = fn;
