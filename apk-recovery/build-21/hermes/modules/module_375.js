// Module ID: 375
// Function ID: 5506
// Dependencies: [8, 9, 368, 51]

// Module 375
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import elementsThatOverlapOffsets from "elementsThatOverlapOffsets" /* 368 */;

let keyExtractor;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const invariant = _interopDefault(invariant2);
let closure_4 = (() => {
  class ListMetricsAggregator {
    constructor() {
      ListMetricsAggregator.default(this, ListMetricsAggregator);
      this._averageCellLength = 0;
      this._cellMetrics = new Map();
      this._highestMeasuredCellIndex = 0;
      this._measuredCellsLength = 0;
      this._measuredCellsCount = 0;
      this._orientation = { horizontal: false, rtl: false };
      new Map();
    }
  }
  const entry = {
    key: "notifyCellLayout",
    value: function notifyCellLayout(orientation) {
      let cellIndex;
      let cellKey;
      let layout;
      const self = this;
      ({ cellIndex, cellKey, layout } = orientation);
      const result = this._invalidateIfOrientationChanged(orientation.orientation);
      const obj = { index: cellIndex, length: this._selectLength(layout), isMounted: true, offset: this.flowRelativeOffset(layout) };
      const _cellMetrics = this._cellMetrics;
      const value = _cellMetrics.get(cellKey);
      if (value) {
        if (obj.offset === value.offset) {
          if (obj.length === value.length) {
            value.isMounted = true;
            return false;
          }
        }
      }
      if (value) {
        self._measuredCellsLength = self._measuredCellsLength + (obj.length - value.length);
      } else {
        self._measuredCellsLength = self._measuredCellsLength + obj.length;
        self._measuredCellsCount = self._measuredCellsCount + 1;
      }
      self._averageCellLength = self._measuredCellsLength / self._measuredCellsCount;
      const _cellMetrics2 = self._cellMetrics;
      const result1 = _cellMetrics2.set(cellKey, obj);
      self._highestMeasuredCellIndex = Math.max(self._highestMeasuredCellIndex, cellIndex);
      return true;
    }
  };
  const items = [entry, , , , , , , , , , , , , , ];
  const entry1 = {
    key: "notifyCellUnmounted",
    value: function notifyCellUnmounted(arg0) {
      const _cellMetrics = this._cellMetrics;
      const value = _cellMetrics.get(arg0);
      if (value) {
        value.isMounted = false;
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "notifyListContentLayout",
    value: function notifyListContentLayout(layout) {
      layout = layout.layout;
      const result = this._invalidateIfOrientationChanged(layout.orientation);
      this._contentLength = this._selectLength(layout);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "getAverageCellLength",
    value: function getAverageCellLength() {
      return this._averageCellLength;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getHighestMeasuredCellIndex",
    value: function getHighestMeasuredCellIndex() {
      return this._highestMeasuredCellIndex;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "getCellMetricsApprox",
    value: function getCellMetricsApprox(diff, props) {
      const self = this;
      const cellMetrics = this.getCellMetrics(diff, props);
      if (cellMetrics) {
        if (cellMetrics.index === diff) {
          return cellMetrics;
        }
      }
      const highestMeasuredCellIndex = self.getHighestMeasuredCellIndex();
      let sum;
      if (highestMeasuredCellIndex < diff) {
        const cellMetrics1 = self.getCellMetrics(highestMeasuredCellIndex, props);
        if (cellMetrics1) {
          sum = cellMetrics1.offset + cellMetrics1.length + self._averageCellLength * (diff - highestMeasuredCellIndex - 1);
        }
      }
      if (sum == null) {
        sum = self._averageCellLength * diff;
      }
      let tmp4 = diff >= 0;
      const _default = invariant.default;
      if (tmp4) {
        tmp4 = diff < props.getItemCount(props.data);
      }
      _default(tmp4, `Tried to get frame for out of range index ${diff}`);
      return { length: self._averageCellLength, offset: sum, index: diff, isMounted: false };
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "getCellMetrics",
    value: function getCellMetrics(highestMeasuredCellIndex, getItem) {
      let data;
      let getItemLayout;
      ({ data, getItemLayout } = getItem);
      let tmp2 = highestMeasuredCellIndex >= 0;
      getItem = getItem.getItem;
      const _default = invariant.default;
      if (tmp2) {
        tmp2 = highestMeasuredCellIndex < tmp(data);
      }
      _default(tmp2, `Tried to get metrics for out of range cell index ${highestMeasuredCellIndex}`);
      keyExtractor = getItem.keyExtractor;
      if (keyExtractor == null) {
        keyExtractor = keyExtractor.keyExtractor;
      }
      const _cellMetrics = this._cellMetrics;
      const value = _cellMetrics.get(keyExtractor(getItem(data, highestMeasuredCellIndex), highestMeasuredCellIndex));
      if (value) {
        if (value.index === highestMeasuredCellIndex) {
          return value;
        }
      }
      if (getItemLayout) {
        const itemLayout = getItemLayout(data, highestMeasuredCellIndex);
        const obj = { index: highestMeasuredCellIndex, isMounted: true };
        ({ length: obj.length, offset: obj.offset } = itemLayout);
        return obj;
      } else {
        return null;
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "getCellOffsetApprox",
    value: function getCellOffsetApprox(index, props) {
      const self = this;
      const getCellMetricsApprox = this.getCellMetricsApprox;
      if (Number.isInteger(index)) {
        return getCellMetricsApprox(index, props).offset;
      } else {
        const _Math = Math;
        const cellMetricsApprox = getCellMetricsApprox(Math.floor(index), props);
        const _Math2 = Math;
        return cellMetricsApprox.offset + (index - Math.floor(index)) * cellMetricsApprox.length;
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "getContentLength",
    value: function getContentLength() {
      let num = this._contentLength;
      if (num == null) {
        num = 0;
      }
      return num;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "hasContentLength",
    value: function hasContentLength() {
      return this._contentLength != null;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "flowRelativeOffset",
    value: function flowRelativeOffset(layout, arg1) {
      let _contentLength = arg1;
      const self = this;
      const _orientation = this._orientation;
      if (_orientation.horizontal) {
        if (_orientation.rtl) {
          if (_contentLength == null) {
            _contentLength = self._contentLength;
          }
          invariant.default(_contentLength != null, "ListMetricsAggregator must be notified of list content layout before resolving offsets");
          const _selectOffsetResult = self._selectOffset(layout);
          return _contentLength - (_selectOffsetResult + self._selectLength(layout));
        }
      }
      return self._selectOffset(layout);
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "cartesianOffset",
    value: function cartesianOffset(arg0) {
      const self = this;
      const _orientation = this._orientation;
      if (_orientation.horizontal) {
        if (_orientation.rtl) {
          invariant.default(self._contentLength != null, "ListMetricsAggregator must be notified of list content layout before resolving offsets");
          return self._contentLength - arg0;
        }
      }
      return arg0;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "_invalidateIfOrientationChanged",
    value: function _invalidateIfOrientationChanged(orientation) {
      const self = this;
      if (orientation.rtl !== this._orientation.rtl) {
        const _cellMetrics = self._cellMetrics;
        _cellMetrics.clear();
      }
      if (orientation.horizontal !== self._orientation.horizontal) {
        self._averageCellLength = 0;
        self._highestMeasuredCellIndex = 0;
        self._measuredCellsLength = 0;
        self._measuredCellsCount = 0;
      }
      self._orientation = orientation;
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "_selectLength",
    value: function _selectLength(height) {
      let width = height.height;
      if (this._orientation.horizontal) {
        width = height.width;
      }
      return width;
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "_selectOffset",
    value: function _selectOffset(arg0) {
      let x = arg0.y;
      if (this._orientation.horizontal) {
        x = arg0.x;
      }
      return x;
    }
  };
  items[14] = entry14;
  return _createClass.default(ListMetricsAggregator, items);
})();

export default closure_4;
