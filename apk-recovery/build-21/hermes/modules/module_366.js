// Module ID: 366
// Function ID: 5295
// Dependencies: [76, 8, 9, 14, 19, 83, 112, 367, 382, 114, 288, 78, 161, 89, 51]

// Module 366
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod83 from "module_83" /* 83 */;
import get_Version from "get Version" /* 89 */;
import View2 from "View" /* 112 */;
import react2 from "react" /* 114 */;
import _mod161 from "module_161" /* 161 */;
import get_VirtualizedList from "get VirtualizedList" /* 367 */;
import memoizeOne2 from "memoizeOne" /* 382 */;
import Fragment from "Fragment" /* 288 */;
import invariant from "invariant" /* 51 */;

let _checkPropsResult, arr1, defaultResult1, obj1, prop, prop1;

function removeClippedSubviewsOrDefault(arg0) {
  let flag = arg0;
  if (module_83.shouldUseRemoveClippedSubviewsAsDefaultOnIOS()) {
    if (flag == null) {
      flag = true;
    }
    return flag;
  } else {
    let flag2 = flag;
    if (flag == null) {
      flag2 = true;
    }
    return flag2;
  }
}
function numColumnsOrDefault(arg0) {
  let num = arg0;
  if (arg0 == null) {
    num = 1;
  }
  return num;
}
function isArrayLike(arg0) {
  return typeof Object(arg0).length === "number";
}
let closure_0 = ["numColumns", "columnWrapperStyle", "removeClippedSubviews", "strictMode"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_83 = _interopNamespace(_mod83);
const View = _interopDefault(View2);
const get_VirtualizedList2 = _interopDefault(get_VirtualizedList);
const memoizeOne = _interopDefault(memoizeOne2);
const react = _interopNamespace(react2);
const _default = _mod78.default;
let closure_12 = _mod161.default;
get_Version.default;
const VirtualizedList = get_VirtualizedList2.default.VirtualizedList;
let keyExtractor = get_VirtualizedList2.default.keyExtractor;
const tmp5 = ((PureComponent) => {
  let row;
  class FlatList {
    constructor(arg0) {
      defaultResult = closure_1_2.default(this, closure_0);
      items = [];
      items[0] = PureComponent;
      defaultResult1 = closure_1_4.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1._virtualizedListPairs = [];
      defaultResult1._captureRef = (_listRef) => {
        defaultResult1._listRef = _listRef;
      };
      defaultResult1._getItem = (arg0, arg1) => {
        const tmp = numColumnsOrDefault(defaultResult1.props.numColumns);
        if (tmp > 1) {
          let num;
          const items = [];
          for (let num = 0; num < tmp; num = num + 1) {
            let sum = arg1 * tmp + num;
            if (sum < arg0.length) {
              let arr = items.push(arg0[sum]);
            }
          }
          return items;
        } else {
          return arg0[arg1];
        }
      };
      defaultResult1._getItemCount = (arg0) => {
        if (arg0 != null) {
          if (isArrayLike(arg0)) {
            let length;
            const tmp4 = numColumnsOrDefault(defaultResult1.props.numColumns);
            if (tmp4 > 1) {
              const _Math = Math;
              length = Math.ceil(arg0.length / tmp4);
            } else {
              length = arg0.length;
            }
            return length;
          }
        }
        return 0;
      };
      defaultResult1._keyExtractor = (arr, diff) => {
        const tmp = numColumnsOrDefault(diff.props.numColumns);
        let closure_1 = tmp;
        keyExtractor = defaultResult1.props.keyExtractor;
        if (keyExtractor == null) {
          keyExtractor = closure_2_15;
        }
        if (tmp > 1) {
          const _Array = Array;
          invariant(Array.isArray(arr), "FlatList: Encountered internal consistency error, expected each item to consist of an array with 1-%s columns; instead, received a single item.", tmp);
          const mapped = arr.map((item, index) => keyExtractor(item, closure_0 * closure_1 + index));
          return mapped.join(":");
        } else {
          return keyExtractor(arr, diff);
        }
      };
      defaultResult1._renderer = (arg0, arg1, arg2, arg3, arg4) => {
        let tmp;
        closure_0 = arg0;
        let closure_1 = arg1;
        let closure_2 = arg2;
        let closure_3 = numColumnsOrDefault(arg3);
        function render(defaultResult) {
          const tmp = closure_0;
          if (tmp) {
            const jsx = React2.jsx;
            const merged = Object.assign(defaultResult);
            return <closure_0 />;
          } else {
            const tmp2 = closure_1;
            if (tmp2) {
              return closure_1(defaultResult);
            } else {
              return null;
            }
          }
        }
        function renderProp(arg0) {
          let item;
          const separators = arg0;
          if (closure_3 > 1) {
            ({ item, index: closure_1 } = arg0);
            const _Array = Array;
            invariant(Array.isArray(item), "Expected array of items with numColumns > 1");
            const jsx = React2.jsx;
            return <_default style={closure_3_11.compose(row.row, closure_2)}>{item.map((item, index) => {
              const obj = { item, index: closure_1 * closure_1_3 + index, separators: separators.separators };
              const tmp = render(obj);
              let jsxResult = null;
              if (tmp != null) {
                jsxResult = < key={arg1}>{tmp}</>;
              }
              return jsxResult;
            })}</_default>;
          } else {
            let tmp = render;
            return render(arg0);
          }
        }
        let obj = {};
        if (arg0) {
          obj.ListItemComponent = renderProp;
          tmp = obj;
        } else {
          obj.renderItem = renderProp;
          tmp = obj;
        }
        return tmp;
      };
      defaultResult1._memoizedRenderer = closure_1_8.default(defaultResult1._renderer);
      _checkPropsResult = defaultResult1._checkProps(defaultResult1.props);
      props = defaultResult1.props;
      if (defaultResult1.props.viewabilityConfigCallbackPairs) {
        prop = props.viewabilityConfigCallbackPairs;
        defaultResult1._virtualizedListPairs = prop.map((viewabilityConfig) => {
          const obj = { viewabilityConfig: viewabilityConfig.viewabilityConfig, onViewableItemsChanged: defaultResult1._createOnViewableItemsChanged(viewabilityConfig.onViewableItemsChanged) };
          return obj;
        });
      } else if (props.onViewableItemsChanged) {
        prop1 = defaultResult1._virtualizedListPairs;
        obj1 = {};
        obj1.viewabilityConfig = defaultResult1.props.viewabilityConfig;
        push = prop1.push;
        obj1.onViewableItemsChanged = defaultResult1._createOnViewableItemsChanged(function() {
          invariant(defaultResult1.props.onViewableItemsChanged, "Changing the nullability of onViewableItemsChanged is not supported. Once a function or null is supplied that cannot be changed.");
          const props = defaultResult1.props;
          const items = [...arguments];
          return props.onViewableItemsChanged.apply(items);
        });
        arr1 = push(obj1);
      }
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(FlatList, PureComponent);
  const entry = {
    key: "scrollToEnd",
    value: function scrollToEnd(arg0) {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.scrollToEnd(arg0);
      }
    }
  };
  let items = [entry, , , , , , , , , , , , , , ];
  const entry1 = {
    key: "scrollToIndex",
    value: function scrollToIndex(arg0) {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.scrollToIndex(arg0);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "scrollToItem",
    value: function scrollToItem(arg0) {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.scrollToItem(arg0);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "scrollToOffset",
    value: function scrollToOffset(arg0) {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.scrollToOffset(arg0);
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "recordInteraction",
    value: function recordInteraction() {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.recordInteraction();
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "flashScrollIndicators",
    value: function flashScrollIndicators() {
      if (this._listRef) {
        const _listRef = this._listRef;
        const result = _listRef.flashScrollIndicators();
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "getScrollResponder",
    value: function getScrollResponder() {
      if (this._listRef) {
        const _listRef = this._listRef;
        return _listRef.getScrollResponder();
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "getNativeScrollRef",
    value: function getNativeScrollRef() {
      if (this._listRef) {
        const _listRef = this._listRef;
        return _listRef.getScrollRef();
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "getScrollableNode",
    value: function getScrollableNode() {
      if (this._listRef) {
        const _listRef = this._listRef;
        return _listRef.getScrollableNode();
      }
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      if (this._listRef) {
        const _listRef = this._listRef;
        _listRef.setNativeProps(arg0);
      }
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(numColumns) {
      invariant(numColumns.numColumns === this.props.numColumns, "Changing numColumns on the fly is not supported. Change the key prop on FlatList when changing the number of columns to force a fresh render of the component.");
      invariant(numColumns.onViewableItemsChanged == null === (this.props.onViewableItemsChanged == null), "Changing onViewableItemsChanged nullability on the fly is not supported");
      invariant(!closure_1_12(numColumns.viewabilityConfig, this.props.viewabilityConfig), "Changing viewabilityConfig on the fly is not supported");
      invariant(numColumns.viewabilityConfigCallbackPairs === this.props.viewabilityConfigCallbackPairs, "Changing viewabilityConfigCallbackPairs on the fly is not supported");
      this._checkProps(this.props);
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "_checkProps",
    value: function _checkProps(onViewableItemsChanged) {
      let columnWrapperStyle;
      let getItem;
      let getItemCount;
      let horizontal;
      let viewabilityConfigCallbackPairs;
      onViewableItemsChanged = onViewableItemsChanged.onViewableItemsChanged;
      ({ getItem, getItemCount, horizontal, columnWrapperStyle, viewabilityConfigCallbackPairs } = onViewableItemsChanged);
      let tmp3 = !getItem;
      const tmp = numColumnsOrDefault(this.props.numColumns);
      const tmp2 = invariant;
      if (tmp3) {
        tmp3 = !getItemCount;
      }
      tmp2(tmp3, "FlatList does not support custom data formats.");
      if (tmp > 1) {
        invariant(!horizontal, "numColumns does not support horizontal.");
      } else {
        invariant(!columnWrapperStyle, "columnWrapperStyle not supported for single column lists");
      }
      const tmp9 = invariant;
      if (onViewableItemsChanged) {
        onViewableItemsChanged = viewabilityConfigCallbackPairs;
      }
      tmp9(!onViewableItemsChanged, "FlatList does not support setting both onViewableItemsChanged and viewabilityConfigCallbackPairs.");
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "_pushMultiColumnViewable",
    value: function _pushMultiColumnViewable(items, item) {
      let closure_2 = numColumnsOrDefault(this.props.numColumns);
      keyExtractor = this.props.keyExtractor;
      if (keyExtractor == null) {
        keyExtractor = closure_1_15;
      }
      item = item.item;
      const item1 = item.forEach((item, index) => {
        invariant(item.index != null, "Missing index!");
        const sum = item.index * closure_2 + index;
        const obj = {};
        const push = items.push;
        const merged = Object.assign(item);
        obj["item"] = item;
        obj["key"] = keyExtractor(item, sum);
        obj["index"] = sum;
        push(obj);
      });
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "_createOnViewableItemsChanged",
    value: function _createOnViewableItemsChanged(onViewableItemsChanged) {
      const self = this;
      let closure_1 = onViewableItemsChanged;
      return (viewableItems) => {
        let items1;
        const tmp2 = items1;
        if (tmp2) {
          if (tmp > 1) {
            const items = [];
            items1 = [];
            viewableItems = viewableItems.viewableItems;
            const item = viewableItems.forEach((item) => items._pushMultiColumnViewable(items1, item));
            const changed = viewableItems.changed;
            const item1 = changed.forEach((item) => items._pushMultiColumnViewable(items, item));
            const obj = { viewableItems: items1, changed: items };
            items1(obj);
          } else {
            items1(viewableItems);
          }
        }
      };
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "render",
    value: function render() {
      let columnWrapperStyle;
      let numColumns;
      let strictMode;
      const self = this;
      const props = this.props;
      ({ numColumns, columnWrapperStyle, strictMode } = props);
      let flag = false;
      const removeClippedSubviews = props.removeClippedSubviews;
      if (strictMode !== undefined) {
        flag = strictMode;
      }
      const obj = {};
      const jsx = React2.jsx;
      const defaultResult = _objectWithoutProperties.default(props, FlatList);
      const tmp2 = flag ? self._memoizedRenderer : self._renderer;
      const merged = Object.assign(defaultResult);
      obj["getItem"] = self._getItem;
      obj["getItemCount"] = self._getItemCount;
      obj["keyExtractor"] = self._keyExtractor;
      obj["ref"] = self._captureRef;
      obj["viewabilityConfigCallbackPairs"] = self._virtualizedListPairs;
      obj["removeClippedSubviews"] = removeClippedSubviewsOrDefault(removeClippedSubviews);
      const merged1 = Object.assign(tmp2(self.props.ListItemComponent, self.props.renderItem, columnWrapperStyle, numColumns, self.props.extraData));
      return <VirtualizedList />;
    }
  };
  items[14] = entry14;
  return _createClass.default(FlatList, items);
})(react.PureComponent);
let closure_16 = _default.create({ row: { flexDirection: "row" } });
let closure_17 = tmp5;

export default closure_17;
