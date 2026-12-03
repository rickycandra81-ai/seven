// Module ID: 373
// Function ID: 5478
// Dependencies: [8, 9, 51]

// Module 373
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const invariant = _interopDefault(invariant2);
let closure_3 = (() => {
  class ChildListCollection {
    constructor() {
      ChildListCollection.default(this, ChildListCollection);
      this._cellKeyToChildren = new Map();
      new Map();
      this._childrenToCellKey = new Map();
      new Map();
    }
  }
  const entry = {
    key: "add",
    value: function add(arg0, arg1) {
      const self = this;
      const _childrenToCellKey = this._childrenToCellKey;
      invariant.default(!_childrenToCellKey.has(arg0), "Trying to add already present child list");
      const _cellKeyToChildren = this._cellKeyToChildren;
      let set = _cellKeyToChildren.get(arg1);
      if (set == null) {
        const _Set = Set;
        const self2 = this;
        const self3 = this;
        set = new Set();
      }
      set.add(arg0);
      const _cellKeyToChildren2 = self._cellKeyToChildren;
      const result = _cellKeyToChildren2.set(arg1, set);
      const _childrenToCellKey2 = self._childrenToCellKey;
      const result1 = _childrenToCellKey2.set(arg0, arg1);
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "remove",
    value: function remove(arg0) {
      const _childrenToCellKey = this._childrenToCellKey;
      const value = _childrenToCellKey.get(arg0);
      invariant.default(value != null, "Trying to remove non-present child list");
      const _childrenToCellKey2 = this._childrenToCellKey;
      _childrenToCellKey2.delete(arg0);
      const _cellKeyToChildren = this._cellKeyToChildren;
      const value2 = _cellKeyToChildren.get(value);
      invariant.default(value2, "_cellKeyToChildren should contain cellKey");
      value2.delete(arg0);
      if (value2.size === 0) {
        const _cellKeyToChildren2 = this._cellKeyToChildren;
        _cellKeyToChildren2.delete(value);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "forEach",
    value: function forEach(fn) {
      const _cellKeyToChildren = this._cellKeyToChildren;
      const values = _cellKeyToChildren.values();
      for (const item10008 of values) {
        for (const item10012 of item10008) {
          let tmp4 = fn(item10012);
          continue;
        }
        continue;
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "forEachInCell",
    value: function forEachInCell(defaultResult1, fn) {
      const _cellKeyToChildren = this._cellKeyToChildren;
      let items = _cellKeyToChildren.get(defaultResult1);
      if (items == null) {
        items = [];
      }
      for (const item10010 of items) {
        let tmp2 = fn(item10010);
        continue;
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "anyInCell",
    value: function anyInCell(value, fn) {
      const _cellKeyToChildren = this._cellKeyToChildren;
      let items = _cellKeyToChildren.get(value);
      if (items == null) {
        items = [];
      }
      for (const item10010 of items) {
        if (fn(item10010)) {
          obj.return();
          let flag = true;
          return true;
        }
      }
      return false;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "size",
    value: function size() {
      return this._childrenToCellKey.size;
    }
  };
  items[5] = entry5;
  return _createClass.default(ChildListCollection, items);
})();

export default closure_3;
