// Module ID: 372
// Function ID: 5467
// Dependencies: [38, 8, 9, 51]

// Module 372
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import invariant2 from "invariant" /* 51 */;

const _slicedToArray = _interopDefault(_slicedToArray2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const invariant = _interopDefault(invariant2);
let closure_4 = (() => {
  class CellRenderMask {
    constructor(itemCount) {
      const self = this;
      _classCallCheck.default(this, CellRenderMask);
      invariant.default(itemCount >= 0, "CellRenderMask must contain a non-negative number os cells");
      this._numCells = itemCount;
      if (itemCount === 0) {
        self._regions = [];
      } else {
        const items = [{ first: 0, last: itemCount - 1, isSpacer: true }];
        const obj = { first: 0, last: itemCount - 1, isSpacer: true };
        self._regions = items;
      }
    }
  }
  const entry = {
    key: "enumerateRegions",
    value: function enumerateRegions() {
      return this._regions;
    }
  };
  let items = [entry, , , , ];
  const entry1 = {
    key: "addCells",
    value: function addCells(VirtualizedList) {
      let tmp27;
      let tmp28;
      const self = this;
      let tmp2 = VirtualizedList.first >= 0;
      const _default = invariant.default;
      if (tmp2) {
        tmp2 = VirtualizedList.first < self._numCells;
      }
      if (tmp2) {
        tmp2 = VirtualizedList.last >= -1;
      }
      if (tmp2) {
        tmp2 = VirtualizedList.last < self._numCells;
      }
      if (tmp2) {
        tmp2 = VirtualizedList.last >= VirtualizedList.first - 1;
      }
      _default(tmp2, "CellRenderMask.addCells called with invalid cell range");
      if (VirtualizedList.last >= VirtualizedList.first) {
        const defaultResult = CellRenderMask.default(self._findRegion(VirtualizedList.first), 2);
        const first = defaultResult[0];
        [tmp27, tmp28] = CellRenderMask.default(self._findRegion(VirtualizedList.last), 2);
        CellRenderMask.default(self._findRegion(VirtualizedList.last), 2);
        const items = [];
        const items1 = [];
        const obj = {};
        const merged = Object.assign(VirtualizedList);
        obj["isSpacer"] = false;
        if (first.first < obj.first) {
          if (first.isSpacer) {
            const obj2 = { first: first.first, last: obj.first - 1, isSpacer: true };
            items.push(obj2);
          } else {
            obj.first = first.first;
          }
        }
        if (tmp27.last > obj.last) {
          if (tmp27.isSpacer) {
            const obj3 = { first: obj.last + 1, last: tmp27.last, isSpacer: true };
            items1.push(obj3);
          } else {
            obj.last = tmp27.last;
          }
        }
        const items2 = [];
        const arraySpreadResult = HermesBuiltin.arraySpread(items2, items, 0);
        items2[arraySpreadResult] = obj;
        HermesBuiltin.arraySpread(items2, items1, arraySpreadResult + 1);
        const _regions = self._regions;
        const splice = _regions.splice;
        const items3 = [defaultResult[1], tmp28 - defaultResult[1] + 1];
        HermesBuiltin.arraySpread(items3, items2, 2);
        HermesBuiltin.apply(splice, items3, _regions);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "numCells",
    value: function numCells() {
      return this._numCells;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "equals",
    value: function equals(_numCells) {
      const self = this;
      let everyResult = this._numCells === _numCells._numCells && self._regions.length === _numCells._regions.length;
      if (everyResult) {
        const _regions = self._regions;
        everyResult = _regions.every((item, index) => item.first === _numCells._regions[index].first && item.last === _numCells._regions[index].last && item.isSpacer === _numCells._regions[index].isSpacer);
      }
      return everyResult;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_findRegion",
    value: function _findRegion(c5) {
      let rounded;
      let tmp4;
      let diff = this._regions.length - 1;
      let num = 0;
      if (0 <= diff) {
        while (true) {
          let diff1;
          let sum;
          let _Math = Math;
          rounded = Math.floor((num + diff) / 2);
          tmp4 = tmp._regions[rounded];
          if (c5 >= tmp4.first) {
            if (c5 <= tmp4.last) {
              break;
            }
          }
          if (c5 < tmp4.first) {
            diff1 = rounded - 1;
            sum = num;
          } else {
            sum = num;
            diff1 = diff;
            if (c5 > tmp4.last) {
              sum = rounded + 1;
              diff1 = diff;
            }
          }
          num = sum;
          diff = diff1;
        }
        const items = [tmp4, rounded];
        return items;
      }
      invariant.default(false, "A region was not found containing cellIdx " + c5);
    }
  };
  items[4] = entry4;
  return _createClass.default(CellRenderMask, items);
})();
const CellRenderMask_export = closure_4;

export { CellRenderMask_export as CellRenderMask };
