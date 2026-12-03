// Module ID: 374
// Function ID: 5489
// Dependencies: [9, 8, 375]

// Module 374
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import module_375 from "module_375" /* 375 */;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
class Info {
  constructor() {
    _classCallCheck.default(this, Info);
    this.any_blank_count = 0;
    this.any_blank_ms = 0;
    this.any_blank_speed_sum = 0;
    this.mostly_blank_count = 0;
    this.mostly_blank_ms = 0;
    this.pixels_blank = 0;
    this.pixels_sampled = 0;
    this.pixels_scrolled = 0;
    this.total_time_spent = 0;
    this.sample_count = 0;
  }
}
let closure_3 = _createClass.default(Info);
let closure_4 = [];
let c5 = 10;
let c6 = null;
let closure_7 = (() => {
  class FillRateHelper {
    constructor(_listMetrics) {
      const self = this;
      _classCallCheck.default(this, FillRateHelper);
      this._anyBlankStartTime = null;
      this._enabled = false;
      this._info = new closure_1_3();
      this._mostlyBlankStartTime = null;
      this._samplesStartTime = null;
      this._listMetrics = _listMetrics;
      new closure_1_3();
      const tmp3 = closure_1_6 || 0;
      self._enabled = tmp3 > Math.random();
      self._resetData();
    }
  }
  const entry = {
    key: "activate",
    value: function activate() {
      const self = this;
      if (this._enabled) {
        if (self._samplesStartTime == null) {
          const _performance = FillRateHelper.performance;
          self._samplesStartTime = _performance.now();
        }
      }
    }
  };
  const items = [entry, , , , ];
  const entry1 = {
    key: "deactivateAndFlush",
    value: function deactivateAndFlush() {
      const self = this;
      if (this._enabled) {
        const _samplesStartTime = self._samplesStartTime;
        if (_samplesStartTime != null) {
          if (self._info.sample_count < closure_1_5) {
            self._resetData();
          } else {
            const _performance = FillRateHelper.performance;
            const obj = {};
            const diff = _performance.now() - _samplesStartTime;
            const merged = Object.assign(self._info);
            obj["total_time_spent"] = diff;
            const item = closure_4.forEach((fn) => fn(obj));
            self._resetData();
          }
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "computeBlankness",
    value: function computeBlankness(props, cellsAroundViewport, _scrollMetrics) {
      let dOffset;
      let offset;
      let visibleLength;
      const self = this;
      if (this._enabled) {
        if (props.getItemCount(props.data) !== 0) {
          if (cellsAroundViewport.last >= cellsAroundViewport.first) {
            if (self._samplesStartTime != null) {
              ({ dOffset, offset, visibleLength } = _scrollMetrics);
              const _info7 = self._info;
              _info7.sample_count = _info7.sample_count + 1;
              const _info8 = self._info;
              const _Math7 = Math;
              const velocity = _scrollMetrics.velocity;
              _info8.pixels_sampled = _info8.pixels_sampled + Math.round(visibleLength);
              const _info9 = self._info;
              const _Math8 = Math;
              const _Math9 = Math;
              _info9.pixels_scrolled = _info9.pixels_scrolled + Math.round(Math.abs(dOffset));
              const _Math10 = Math;
              const _Math11 = Math;
              const rounded = Math.round(Math.abs(velocity) * 1000);
              const _performance = FillRateHelper.performance;
              const nowResult = _performance.now();
              if (self._anyBlankStartTime != null) {
                const _info = self._info;
                _info.any_blank_ms = _info.any_blank_ms + (nowResult - self._anyBlankStartTime);
              }
              self._anyBlankStartTime = null;
              if (self._mostlyBlankStartTime != null) {
                const _info2 = self._info;
                _info2.mostly_blank_ms = _info2.mostly_blank_ms + (nowResult - self._mostlyBlankStartTime);
              }
              self._mostlyBlankStartTime = null;
              const first = cellsAroundViewport.first;
              const _listMetrics = self._listMetrics;
              const cellMetrics = _listMetrics.getCellMetrics(first, props);
              let tmp2 = first;
              let tmp3 = cellMetrics;
              if (first <= cellsAroundViewport.last) {
                let tmp4 = first;
                if (!cellMetrics) {
                  const _listMetrics2 = self._listMetrics;
                  const cellMetrics1 = _listMetrics2.getCellMetrics(tmp4, props);
                  const sum = tmp4 + 1;
                  tmp2 = sum;
                  tmp3 = cellMetrics1;
                  while (sum <= cellsAroundViewport.last) {
                    tmp4 = sum;
                    if (!cellMetrics1) {
                      continue;
                    } else {
                      tmp4 = sum;
                      tmp2 = sum;
                      tmp3 = cellMetrics1;
                      if (cellMetrics1.isMounted) {
                        break;
                      }
                    }
                    continue;
                  }
                } else {
                  tmp4 = first;
                  tmp2 = first;
                  tmp3 = cellMetrics;
                }
              }
              let num2 = 0;
              if (tmp3) {
                num2 = 0;
                if (tmp2 > 0) {
                  const _Math = Math;
                  const _Math2 = Math;
                  num2 = Math.min(visibleLength, Math.max(0, tmp3.offset - offset));
                }
              }
              const last = cellsAroundViewport.last;
              const _listMetrics3 = self._listMetrics;
              const cellMetrics2 = _listMetrics3.getCellMetrics(last, props);
              let tmp8 = last;
              let arr = cellMetrics2;
              if (last >= cellsAroundViewport.first) {
                let tmp9 = last;
                if (!cellMetrics2) {
                  const _listMetrics4 = self._listMetrics;
                  const cellMetrics3 = _listMetrics4.getCellMetrics(tmp9, props);
                  const diff = tmp9 - 1;
                  tmp8 = diff;
                  arr = cellMetrics3;
                  while (diff >= cellsAroundViewport.first) {
                    tmp9 = diff;
                    if (!cellMetrics3) {
                      continue;
                    } else {
                      tmp9 = diff;
                      tmp8 = diff;
                      arr = cellMetrics3;
                      if (cellMetrics3.isMounted) {
                        break;
                      }
                    }
                    continue;
                  }
                } else {
                  tmp9 = last;
                  tmp8 = last;
                  arr = cellMetrics2;
                }
              }
              let num3 = 0;
              if (arr) {
                num3 = 0;
                if (tmp8 < props.getItemCount(props.data) - 1) {
                  const _Math3 = Math;
                  const _Math4 = Math;
                  num3 = Math.min(visibleLength, Math.max(0, offset + visibleLength - (arr.offset + arr.length)));
                }
              }
              const _Math5 = Math;
              const rounded1 = Math.round(num2 + num3);
              const result = rounded1 / visibleLength;
              if (result > 0) {
                self._anyBlankStartTime = nowResult;
                const _info3 = self._info;
                _info3.any_blank_speed_sum = _info3.any_blank_speed_sum + rounded;
                const _info4 = self._info;
                _info4.any_blank_count = _info4.any_blank_count + 1;
                const _info5 = self._info;
                _info5.pixels_blank = _info5.pixels_blank + rounded1;
                if (result > 0.5) {
                  self._mostlyBlankStartTime = nowResult;
                  const _info6 = self._info;
                  _info6.mostly_blank_count = _info6.mostly_blank_count + 1;
                }
              } else if (rounded < 0.01) {
                self.deactivateAndFlush();
              } else {
                const _Math6 = Math;
              }
              return result;
            }
          }
        }
      }
      return 0;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "enabled",
    value: function enabled() {
      return this._enabled;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_resetData",
    value: function _resetData() {
      this._anyBlankStartTime = null;
      this._info = new closure_1_3();
      this._mostlyBlankStartTime = null;
      this._samplesStartTime = null;
      new closure_1_3();
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "addListener",
    value: function addListener(arg0) {
      let closure_0 = arg0;
      if (closure_1_6 === null) {
        const _console = console;
        console.warn("Call `FillRateHelper.setSampleRate` before `addListener`.");
      }
      closure_4.push(arg0);
      return {
        remove() {
          closure_4 = closure_4.filter((item) => closure_1_0 !== item);
        }
      };
    }
  };
  const items1 = [entry5, , ];
  const entry6 = {
    key: "setSampleRate",
    value: function setSampleRate(arg0) {
      let closure_1_6 = arg0;
    }
  };
  items1[1] = entry6;
  const entry7 = {
    key: "setMinSampleCount",
    value: function setMinSampleCount(arg0) {
      let closure_1_5 = arg0;
    }
  };
  items1[2] = entry7;
  return _createClass.default(FillRateHelper, items, items1);
})();

export default closure_7;
