// Module ID: 378
// Function ID: 5559
// Dependencies: [8, 9, 14, 19, 379, 51, 114, 74, 288]

// Module 378
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import VirtualizedListContextResetter from "VirtualizedListContextResetter" /* 379 */;
import react_mod from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const invariant = _interopDefault(invariant2);
let react = react_mod;
react = _interopNamespace(react);
let closure_9 = ((PureComponent) => {
  let RN;
  let row;
  let validElement;
  class CellRenderer {
    constructor() {
      let defaultResult1;
      let num;
      CellRenderer.default(this, defaultResult1);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      let items = [...array];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      const obj = { highlighted: false, leadingItem: defaultResult1.props.item };
      defaultResult1.state = { separatorProps: obj };
      defaultResult1._separators = {
        highlight() {
          const props = defaultResult1.props;
          const items = [, ];
          ({ cellKey: arr[0], prevCellKey: arr[1] } = defaultResult1.props);
          props.onUpdateSeparators(items, { highlighted: true });
        },
        unhighlight() {
          const props = defaultResult1.props;
          const items = [, ];
          ({ cellKey: arr[0], prevCellKey: arr[1] } = defaultResult1.props);
          props.onUpdateSeparators(items, { highlighted: false });
        },
        updateProps(arg0, arg1) {
          const props = defaultResult1.props;
          let prevCellKey = props.cellKey;
          const props2 = defaultResult1.props;
          const onUpdateSeparators = props2.onUpdateSeparators;
          if (arg0 === "leading") {
            prevCellKey = props.prevCellKey;
          }
          const items = [prevCellKey];
          onUpdateSeparators(items, arg1);
        }
      };
      defaultResult1._onLayout = (arg0) => {
        const props = defaultResult1.props;
        const onCellLayout = props.onCellLayout;
        if (onCellLayout != null) {
          onCellLayout(arg0, defaultResult1.props.cellKey, defaultResult1.props.index);
        }
      };
      defaultResult1._onCellFocusCapture = (arg0) => {
        const props = defaultResult1.props;
        const onCellFocusCapture = props.onCellFocusCapture;
        if (onCellFocusCapture != null) {
          onCellFocusCapture(defaultResult1.props.cellKey);
        }
      };
      return defaultResult1;
    }
  }
  _inherits.default(CellRenderer, PureComponent);
  const entry = {
    key: "updateSeparatorProps",
    value: function updateSeparatorProps(arg0) {
      let closure_0 = arg0;
      this.setState((separatorProps) => {
        let obj2;
        const obj = { separatorProps: obj2 };
        obj2 = {};
        const merged = Object.assign(separatorProps.separatorProps);
        const merged1 = Object.assign(closure_0);
        return obj;
      });
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const props = this.props;
      props.onUnmount(this.props.cellKey);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "_renderElement",
    value: function _renderElement(renderItem, ListItemComponent, item, index) {
      const self = this;
      if (renderItem) {
        if (ListItemComponent) {
          const _console = console;
          console.warn("VirtualizedList: Both ListItemComponent and renderItem props are present. ListItemComponent will take precedence over renderItem.");
        }
      }
      if (ListItemComponent) {
        return React.jsx(ListItemComponent, { item, index, separators: self._separators });
      } else if (renderItem) {
        const obj = { item, index, separators: self._separators };
        return renderItem(obj);
      } else {
        invariant.default(false, "VirtualizedList: Either ListItemComponent or renderItem props are required but none were found.");
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "render",
    value: function render() {
      let CellRendererComponent;
      let ItemSeparatorComponent;
      let horizontal;
      let index;
      let inversionStyle;
      let item;
      let jsxsResult;
      let onCellLayout;
      let tmp7;
      const self = this;
      const props = this.props;
      ({ CellRendererComponent, ItemSeparatorComponent, horizontal, item, index, inversionStyle, onCellLayout } = props);
      const cellKey = props.cellKey;
      const _renderElementResult = this._renderElement(props.renderItem, props.ListItemComponent, item, index);
      let tmp2 = ItemSeparatorComponent;
      if (!validElement.isValidElement(ItemSeparatorComponent)) {
        let jsxResult = ItemSeparatorComponent;
        if (jsxResult) {
          const jsx = React.jsx;
          const merged = Object.assign(self.state.separatorProps);
          jsxResult = <ItemSeparatorComponent />;
        }
        tmp2 = jsxResult;
      }
      if (inversionStyle) {
        let items1;
        if (horizontal) {
          const items = [row.rowReverse, inversionStyle];
          items1 = items;
        } else {
          items1 = [row.columnReverse, inversionStyle];
        }
        tmp7 = items1;
      } else {
        tmp7 = inversionStyle;
        if (horizontal) {
          const items2 = [row.row, inversionStyle];
          tmp7 = items2;
        }
      }
      const jsxs = React.jsxs;
      if (CellRendererComponent) {
        const obj2 = { cellKey, index, item, style: tmp7, onFocusCapture: self._onCellFocusCapture };
        if (onCellLayout) {
          onCellLayout = { onLayout: self._onLayout };
          const obj3 = { onLayout: self._onLayout };
        }
        const merged1 = Object.assign(onCellLayout);
        const items3 = [_renderElementResult, tmp2];
        obj2["children"] = items3;
        jsxsResult = <CellRendererComponent cellKey={cellKey} index={index} item={item} style={tmp7} onFocusCapture={self._onCellFocusCapture} />;
      } else {
        let tmp11 = onCellLayout;
        const View = RN.View;
        const obj4 = { style: tmp7, onFocusCapture: self._onCellFocusCapture };
        if (onCellLayout) {
          tmp11 = { onLayout: self._onLayout };
          const obj5 = { onLayout: self._onLayout };
        }
        const merged2 = Object.assign(tmp11);
        const items4 = [_renderElementResult, tmp2];
        obj4["children"] = items4;
        jsxsResult = <View style={tmp7} onFocusCapture={self._onCellFocusCapture} />;
      }
      return <VirtualizedListContextResetter.VirtualizedListCellContextProvider cellKey={self.props.cellKey}>{jsxsResult}</VirtualizedListContextResetter.VirtualizedListCellContextProvider>;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(item, separatorProps) {
      let obj2;
      if (item.item !== separatorProps.separatorProps.leadingItem) {
        const obj = { separatorProps: obj2 };
        obj2 = {};
        const merged = Object.assign(separatorProps.separatorProps);
        obj2["leadingItem"] = item.item;
        return obj;
      } else {
        return null;
      }
    }
  };
  let items1 = [entry4];
  return _createClass.default(CellRenderer, items, items1);
})(react.PureComponent);
const StyleSheet = react_native.StyleSheet;
const styles = StyleSheet.create({ row: { flexDirection: "row" }, rowReverse: { flexDirection: "row-reverse" }, columnReverse: { flexDirection: "column-reverse" } });

export default closure_9;
