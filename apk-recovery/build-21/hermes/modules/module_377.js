// Module ID: 377
// Function ID: 5541
// Dependencies: [38, 8, 9, 375, 51]

// Module 377
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import module_375 from "module_375" /* 375 */;
import invariant from "invariant" /* 51 */;

function _isViewable(arg0, arg1, arg2, arg3, arg4, arg5) {
  if (_isEntirelyVisible(arg2, arg3, arg4)) {
    return true;
  } else {
    let result;
    const tmp2 = _getPixelsVisible(arg2, arg3, arg4);
    const tmp3 = arg0;
    if (tmp3) {
      result = tmp2 / arg4;
    } else {
      result = tmp2 / arg5;
    }
    return 100 * result >= arg1;
  }
}
function _getPixelsVisible(arg0, arg1, arg2) {
  const bound = Math.min(arg1, arg2);
  return Math.max(0, bound - Math.max(arg0, 0));
}
function _isEntirelyVisible(arg0, arg1, arg2) {
  return arg0 >= 0 && arg1 <= arg2 && arg1 > arg0;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_4 = (() => {
  class ViewabilityHelper {
    constructor() {
      const self = this;
      if (arguments.length > 0) {
        if (arguments[0] !== undefined) {
          const first = arguments[0];
        }
        _classCallCheck.default(self, ViewabilityHelper);
        self._hasInteracted = false;
        const _Set = Set;
        const self2 = this;
        const self3 = this;
        self._timers = new Set();
        self._viewableIndices = [];
        const _Map = Map;
        const prototype2 = Map.prototype;
        const self4 = this;
        const self5 = this;
        const set = new Set();
        self._viewableItems = new Map();
        self._config = { viewAreaCoveragePercentThreshold: 0 };
        const map = new Map();
      }
    }
  }
  const entry = {
    key: "dispose",
    value: function dispose() {
      const _timers = this._timers;
      const item = _timers.forEach(clearTimeout);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "computeViewableItems",
    value: function computeViewableItems(getItemCount, arg1, arg2, getCellMetrics, renderRange) {
      let first;
      let itemVisiblePercentThreshold;
      let last;
      let tmp22;
      let tmp23;
      let viewAreaCoveragePercentThreshold;
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      ({ itemVisiblePercentThreshold, viewAreaCoveragePercentThreshold } = this._config);
      let tmp3 = itemVisiblePercentThreshold;
      if (viewAreaCoveragePercentThreshold != null) {
        tmp3 = viewAreaCoveragePercentThreshold;
      }
      let tmp5 = tmp3 != null;
      const tmp4 = invariant;
      if (tmp5) {
        tmp5 = itemVisiblePercentThreshold != null !== (viewAreaCoveragePercentThreshold != null);
      }
      tmp4(tmp5, "Must set exactly one of itemVisiblePercentThreshold or viewAreaCoveragePercentThreshold");
      const items = [];
      if (itemCount === 0) {
        return items;
      } else {
        let tmp7 = renderRange;
        if (!tmp7) {
          tmp7 = { first: 0, last: itemCount - 1 };
          const obj = { first: 0, last: itemCount - 1 };
        }
        ({ first, last } = tmp7);
        if (last >= itemCount) {
          const _console = console;
          const _JSON = JSON;
          console.warn(`Invalid render range computing viewability ${JSON.stringify(obj2)}`);
          return [];
        } else {
          let num2 = -1;
          if (first <= last) {
            while (true) {
              let cellMetrics = getCellMetrics.getCellMetrics(first, getItemCount);
              let tmp10 = tmp22;
              let tmp11 = tmp23;
              let tmp12 = num2;
              if (!cellMetrics) {
                first = first + 1;
                num2 = tmp12;
                tmp22 = tmp10;
                tmp23 = tmp11;
                if (first > last) {
                  break;
                }
              } else {
                let _Math = Math;
                let rounded = Math.floor(cellMetrics.offset - arg1);
                let _Math2 = Math;
                let rounded1 = Math.floor(rounded + cellMetrics.length);
                if (rounded < arg2) {
                  if (rounded1 > 0) {
                    tmp12 = first;
                    tmp10 = rounded;
                    tmp11 = rounded1;
                    if (_isViewable(tmp2, tmp3, rounded, rounded1, arg2, cellMetrics.length)) {
                      let arr = items.push(first);
                      tmp12 = first;
                      tmp10 = rounded;
                      tmp11 = rounded1;
                    }
                  }
                }
                tmp12 = num2;
                tmp10 = rounded;
                tmp11 = rounded1;
                if (num2 >= 0) {
                  break;
                }
              }
              break;
            }
          }
          return items;
        }
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "onUpdate",
    value: function onUpdate(getItemCount, arg1, arg2, getCellMetrics, arg4, fn, renderRange) {
      const self = this;
      let closure_1 = getItemCount;
      let closure_2 = arg4;
      let closure_3 = fn;
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      if (!this._config.waitForInteraction) {
        if (itemCount !== 0) {
          if (getCellMetrics.getCellMetrics(0, getItemCount)) {
            let items = [];
            let viewableItems = items;
            if (itemCount) {
              viewableItems = self.computeViewableItems(getItemCount, arg1, arg2, getCellMetrics, renderRange);
              items = viewableItems;
            }
            if (self._viewableIndices.length === items.length) {
              const _viewableIndices = self._viewableIndices;
            }
            self._viewableIndices = items;
            if (self._config.minimumViewTime) {
              const _setTimeout = setTimeout;
              const timerId = setTimeout(() => {
                const _timers = self._timers;
                _timers.delete(timerId);
                self._onUpdateSync(closure_1, viewableItems, closure_3, closure_2);
              }, self._config.minimumViewTime);
              let _timers = self._timers;
              _timers.add(timerId);
            } else {
              self._onUpdateSync(getItemCount, items, fn, arg4);
            }
          }
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "resetViewableIndices",
    value: function resetViewableIndices() {
      this._viewableIndices = [];
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "recordInteraction",
    value: function recordInteraction() {
      this._hasInteracted = true;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_onUpdateSync",
    value: function _onUpdateSync(getItemCount, items, fn, arg3) {
      const self = this;
      let closure_1 = getItemCount;
      let closure_2 = arg3;
      const found = items.filter((item) => {
        const _viewableIndices = self._viewableIndices;
        return _viewableIndices.includes(item);
      });
      const _viewableItems = this._viewableItems;
      const map = new Map(found.map((item) => {
        const tmp = closure_2(item, true, closure_1);
        const items = [tmp.key, tmp];
        return items;
      }));
      items = [];
      const tmp3 = map[Symbol.iterator]();
      while (tmp3 !== undefined) {
        let defaultResult = ViewabilityHelper.default(tmp4, 2);
        let tmp7 = defaultResult[1];
        if (!_viewableItems.has(defaultResult[0])) {
          let arr = items.push(tmp7);
        }
        continue;
      }
      const tmp12 = _viewableItems[Symbol.iterator]();
      while (tmp12 !== undefined) {
        let defaultResult1 = ViewabilityHelper.default(tmp13, 2);
        let tmp16 = defaultResult1[1];
        if (!obj.has(defaultResult1[0])) {
          let obj2 = {};
          let push = items.push;
          let merged = Object.assign(tmp16);
          obj2["isViewable"] = false;
          let arr2 = push(obj2);
        }
        continue;
      }
      if (items.length > 0) {
        self._viewableItems = map;
        const _Array = Array;
        const obj3 = { viewableItems: Array.from(map.values()), changed: items, viewabilityConfig: self._config };
        fn(obj3);
      }
    }
  };
  items[5] = entry5;
  return _createClass.default(ViewabilityHelper, items);
})();

export default closure_4;
