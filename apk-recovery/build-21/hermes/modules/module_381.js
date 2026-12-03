// Module ID: 381
// Function ID: 5592
// Dependencies: [38, 76, 8, 9, 14, 19, 369, 368, 51, 114, 288]

// Module 381
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod369 from "module_369" /* 369 */;
import elementsThatOverlapOffsets from "elementsThatOverlapOffsets" /* 368 */;
import react_mod from "react" /* 114 */;
import Fragment_mod from "Fragment" /* 288 */;

let array, length;

function ItemWithSeparator(leadingItem) {
  let closure_11;
  let first2;
  let index;
  let inverted;
  let item;
  let jsxs;
  let section;
  let setSelfHighlightCallback;
  let setSelfUpdatePropsCallback;
  const LeadingSeparatorComponent = leadingItem.LeadingSeparatorComponent;
  const SeparatorComponent = leadingItem.SeparatorComponent;
  const cellKey = leadingItem.cellKey;
  ({ prevCellKey: _classCallCheck, setSelfHighlightCallback } = leadingItem);
  ({ updateHighlightFor: _callSuper, setSelfUpdatePropsCallback } = leadingItem);
  const updatePropsFor = leadingItem.updatePropsFor;
  ({ item, index, section, inverted } = leadingItem);
  const defaultResult = SeparatorComponent.default(first2.useState(false), 2);
  let closure_8 = defaultResult[1];
  const first = defaultResult[0];
  const defaultResult1 = SeparatorComponent.default(first2.useState(false), 2);
  let closure_9 = defaultResult1[1];
  let obj = { leadingItem: leadingItem.leadingItem, leadingSection: leadingItem.leadingSection, section: leadingItem.section, trailingItem: leadingItem.item, trailingSection: leadingItem.trailingSection };
  const first1 = defaultResult1[0];
  const defaultResult2 = SeparatorComponent.default(first2.useState(obj), 2);
  first2 = defaultResult2[0];
  Fragment = defaultResult2[1];
  let obj2 = { leadingItem: leadingItem.item, leadingSection: leadingItem.leadingSection, section: leadingItem.section, trailingItem: leadingItem.trailingItem, trailingSection: leadingItem.trailingSection };
  const defaultResult3 = SeparatorComponent.default(first2.useState(obj2), 2);
  const first3 = defaultResult3[0];
  let closure_13 = tmp9;
  const items = [cellKey, setSelfHighlightCallback, tmp9, setSelfUpdatePropsCallback];
  const effect = first2.useEffect(() => {
    setSelfHighlightCallback(cellKey, closure_9);
    setSelfUpdatePropsCallback(cellKey, closure_13);
    return () => {
      setSelfUpdatePropsCallback(cellKey, null);
      setSelfHighlightCallback(cellKey, null);
    };
  }, items);
  let obj3 = {
    highlight() {
      closure_8(true);
      closure_9(true);
      if (closure_3 != null) {
        closure_5(closure_3, true);
      }
    },
    unhighlight() {
      closure_8(false);
      closure_9(false);
      if (closure_3 != null) {
        closure_5(closure_3, false);
      }
    },
    updateProps(arg0, defaultResult) {
      if (arg0 === "leading") {
        if (LeadingSeparatorComponent != null) {
          const obj2 = {};
          const merged = Object.assign(first2);
          const merged1 = Object.assign(defaultResult);
          closure_11(obj2);
        } else if (closure_3 != null) {
          const obj = {};
          const merged2 = Object.assign(first2);
          const merged3 = Object.assign(defaultResult);
          updatePropsFor(closure_3, obj);
        }
      } else if (arg0 === "trailing") {
        if (SeparatorComponent != null) {
          const obj3 = {};
          const merged4 = Object.assign(first3);
          const merged5 = Object.assign(defaultResult);
          closure_13(obj3);
        }
      }
    }
  };
  let jsxResult = LeadingSeparatorComponent != null;
  const renderItemResult = leadingItem.renderItem({ item, index, section, separators: obj3 });
  if (jsxResult) {
    const jsx = Fragment.jsx;
    const obj4 = { highlighted: first };
    let merged = Object.assign(first2);
    jsxResult = <LeadingSeparatorComponent highlighted={first} />;
  }
  let jsx2Result = SeparatorComponent != null;
  if (jsx2Result) {
    const jsx2 = Fragment.jsx;
    const obj5 = { highlighted: first1 };
    let merged1 = Object.assign(first3);
    jsx2Result = jsx2(SeparatorComponent, obj5);
  }
  let tmp24 = jsx2Result;
  if (inverted === false) {
    tmp24 = jsxResult;
  }
  if (inverted === false) {
    jsxResult = jsx2Result;
  }
  let tmp25 = null;
  ({ jsxs, Fragment } = Fragment);
  if (jsxResult || jsx2Result) {
    tmp25 = tmp24;
  }
  const items1 = [tmp25, renderItemResult, ];
  let tmp26 = null;
  if (jsxResult || jsx2Result) {
    tmp26 = jsxResult;
  }
  items1[2] = tmp26;
  return <>{items1}</>;
}
let closure_0 = ["ItemSeparatorComponent", "SectionSeparatorComponent", "renderItem", "renderSectionFooter", "renderSectionHeader", "sections", "stickySectionHeadersEnabled"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_369 = _interopDefault(_mod369);
const invariant = _interopDefault(invariant2);
let react = react_mod;
react = _interopNamespace(react);
let Fragment = Fragment_mod;
let closure_12 = ((PureComponent) => {
  class VirtualizedSectionList {
    constructor() {
      defaultResult = closure_1_3.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_5.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1._keyExtractor = (arg0, index) => {
        const _subExtractorResult = defaultResult1._subExtractor(index);
        let StringResult = _subExtractorResult && _subExtractorResult.key;
        if (!StringResult) {
          const _String = String;
          StringResult = String(index);
        }
        return StringResult;
      };
      defaultResult1._convertViewable = (index) => {
        invariant.default(index.index != null, "Received a broken ViewToken");
        const _subExtractorResult = defaultResult1._subExtractor(index.index);
        if (_subExtractorResult) {
          let keyExtractorResult;
          const keyExtractor = _subExtractorResult.section.keyExtractor;
          const keyExtractor2 = defaultResult1.props.keyExtractor || elementsThatOverlapOffsets.keyExtractor;
          if (keyExtractor != null) {
            keyExtractorResult = keyExtractor(index.item, _subExtractorResult.index);
          } else {
            let num = _subExtractorResult.index;
            const item = index.item;
            if (num == null) {
              num = 0;
            }
            keyExtractorResult = keyExtractor2(item, num);
          }
          const obj = {};
          const merged = Object.assign(index);
          obj["index"] = _subExtractorResult.index;
          obj["key"] = keyExtractorResult;
          obj["section"] = _subExtractorResult.section;
          return obj;
        } else {
          return null;
        }
      };
      defaultResult1._onViewableItemsChanged = (arg0) => {
        let changed;
        let mapped;
        let mapped1;
        let viewableItems;
        ({ viewableItems, changed } = arg0);
        const onViewableItemsChanged = defaultResult1.props.onViewableItemsChanged;
        if (onViewableItemsChanged != null) {
          const obj = { viewableItems: mapped.filter(Boolean), changed: mapped1.filter(Boolean) };
          mapped = viewableItems.map(defaultResult1._convertViewable, defaultResult1);
          const _Boolean = Boolean;
          mapped1 = changed.map(defaultResult1._convertViewable, defaultResult1);
          const _Boolean2 = Boolean;
          const result = onViewableItemsChanged(obj);
        }
      };
      defaultResult1._renderItem = (arg0) => {
        closure_0 = arg0;
        return (index) => {
          let prop;
          index = index.index;
          const item = index.item;
          const _subExtractorResult = closure_0._subExtractor(index);
          if (_subExtractorResult) {
            const index2 = _subExtractorResult.index;
            if (index2 == null) {
              const section = _subExtractorResult.section;
              if (_subExtractorResult.header === true) {
                const renderSectionHeader = closure_0.props.renderSectionHeader;
                let renderSectionHeaderResult = null;
                if (renderSectionHeader) {
                  const obj2 = { section };
                  renderSectionHeaderResult = renderSectionHeader(obj2);
                }
                return renderSectionHeaderResult;
              } else {
                const renderSectionFooter = closure_0.props.renderSectionFooter;
                let renderSectionFooterResult = null;
                if (renderSectionFooter) {
                  const obj3 = { section };
                  renderSectionFooterResult = renderSectionFooter(obj3);
                }
                return renderSectionFooterResult;
              }
            } else {
              const renderItem = _subExtractorResult.section.renderItem || closure_0.props.renderItem;
              const result = closure_0._getSeparatorComponent(index, _subExtractorResult, closure_0);
              invariant.default(renderItem, "no renderItem!");
              const obj = { SeparatorComponent: result, LeadingSeparatorComponent: prop, cellKey: _subExtractorResult.key, index: index2, item, prevCellKey: (closure_0._subExtractor(index - 1) || {}).key, setSelfHighlightCallback: closure_0._setUpdateHighlightFor, setSelfUpdatePropsCallback: closure_0._setUpdatePropsFor, updateHighlightFor: closure_0._updateHighlightFor, updatePropsFor: closure_0._updatePropsFor, renderItem, inverted: closure_0.props.inverted };
              prop = undefined;
              const jsx = React.jsx;
              if (index2 === 0) {
                prop = closure_0.props.SectionSeparatorComponent;
              }
              ({ leadingItem: obj.leadingItem, leadingSection: obj.leadingSection } = _subExtractorResult);
              ({ section: obj.section, trailingItem: obj.trailingItem, trailingSection: obj.trailingSection } = _subExtractorResult);
              closure_0._subExtractor(index - 1) || {};
              return <tmp9 SeparatorComponent={result} LeadingSeparatorComponent={prop} cellKey={_subExtractorResult.key} index={index2} item={item} prevCellKey={(closure_0._subExtractor(index - 1) || {}).key} setSelfHighlightCallback={closure_0._setUpdateHighlightFor} setSelfUpdatePropsCallback={closure_0._setUpdatePropsFor} updateHighlightFor={closure_0._updateHighlightFor} updatePropsFor={closure_0._updatePropsFor} renderItem={renderItem} inverted={closure_0.props.inverted} />;
            }
          } else {
            return null;
          }
        };
      };
      defaultResult1._updatePropsFor = (arg0, arg1) => {
        if (defaultResult1._updatePropsMap[arg0] != null) {
          defaultResult1._updatePropsMap[arg0](arg1);
        }
      };
      defaultResult1._updateHighlightFor = (arg0, arg1) => {
        if (defaultResult1._updateHighlightMap[arg0] != null) {
          defaultResult1._updateHighlightMap[arg0](arg1);
        }
      };
      defaultResult1._setUpdateHighlightFor = (arg0, arg1) => {
        if (arg1 != null) {
          defaultResult1._updateHighlightMap[arg0] = arg1;
        } else {
          delete defaultResult1._updateHighlightFor[tmp];
        }
      };
      defaultResult1._setUpdatePropsFor = (arg0, arg1) => {
        if (arg1 != null) {
          defaultResult1._updatePropsMap[arg0] = arg1;
        } else {
          delete defaultResult1._updatePropsMap[tmp];
        }
      };
      defaultResult1._updateHighlightMap = {};
      defaultResult1._updatePropsMap = {};
      defaultResult1._captureRef = (_listRef) => {
        defaultResult1._listRef = _listRef;
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(VirtualizedSectionList, PureComponent);
  const entry = {
    key: "scrollToLocation",
    value: function scrollToLocation(itemIndex) {
      let sectionIndex;
      const self = this;
      itemIndex = itemIndex.itemIndex;
      let num = 0;
      let tmp = itemIndex;
      if (0 < itemIndex.sectionIndex) {
        do {
          let props = self.props;
          itemIndex = itemIndex + (props.getItemCount(self.props.sections[num].data) + 2);
          num = num + 1;
          tmp = itemIndex;
          sectionIndex = itemIndex.sectionIndex;
        } while (num < sectionIndex);
      }
      if (self._listRef != null) {
        const _listRef2 = self._listRef;
        let sum = tmp2;
        if (itemIndex.itemIndex > 0) {
          sum = tmp2;
          if (self.props.stickySectionHeadersEnabled) {
            const __getListMetricsResult = _listRef2.__getListMetrics();
            sum = tmp2 + __getListMetricsResult.getCellMetricsApprox(tmp - itemIndex.itemIndex, _listRef2.props).length;
          }
        }
        const obj = {};
        const merged = Object.assign(itemIndex);
        obj["viewOffset"] = sum;
        obj["index"] = tmp;
        const _listRef = self._listRef;
        _listRef.scrollToIndex(obj);
      }
    }
  };
  let items = [entry, , , , , ];
  const entry1 = {
    key: "getListRef",
    value: function getListRef() {
      return this._listRef;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "render",
    value: function render() {
      let ItemSeparatorComponent;
      let SectionSeparatorComponent;
      let renderItem;
      let renderSectionFooter;
      let renderSectionHeader;
      let sections;
      let stickySectionHeadersEnabled;
      const self = this;
      const props = this.props;
      ({ ItemSeparatorComponent, SectionSeparatorComponent, renderItem, renderSectionFooter, renderSectionHeader, sections, stickySectionHeadersEnabled } = props);
      let num = 0;
      const defaultResult = _objectWithoutProperties.default(props, VirtualizedSectionList);
      if (this.props.ListHeaderComponent) {
        num = 1;
      }
      let items;
      const tmp2 = num;
      if (self.props.stickySectionHeadersEnabled) {
        items = [];
      }
      let num2 = 0;
      let sum1 = 0;
      const iter = self.props.sections[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp4 = nextResult;
        if (arr2 != null) {
          let arr = arr2.push(num2 + tmp2);
        }
        let sum = num2 + 2;
        let props2 = self.props;
        sum1 = sum + props2.getItemCount(tmp4.data);
        num2 = sum1;
        continue;
      }
      const obj = {};
      const jsx = React.jsx;
      const _renderItemResult = self._renderItem(num2);
      const merged = Object.assign(defaultResult);
      obj["keyExtractor"] = self._keyExtractor;
      obj["stickyHeaderIndices"] = items;
      obj["renderItem"] = _renderItemResult;
      obj["data"] = self.props.sections;
      obj["getItem"] = function getItem(arg0, arg1) {
        return self._getItem(self.props, arg0, arg1);
      };
      obj["getItemCount"] = function getItemCount() {
        return sum1;
      };
      let prop;
      if (self.props.onViewableItemsChanged) {
        prop = self._onViewableItemsChanged;
      }
      obj["onViewableItemsChanged"] = prop;
      obj["ref"] = self._captureRef;
      return <_default />;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_getItem",
    value: function _getItem(props, arg1, arg2) {
      const tmp = arg1;
      if (tmp) {
        let diff = arg2 - 1;
        let num2 = 0;
        if (0 < arg1.length) {
          const data = tmp5.data;
          const itemCount = props.getItemCount(data);
          while (diff !== -1) {
            if (diff === itemCount) {
              break;
            } else if (diff < itemCount) {
              return props.getItem(data, diff);
            } else {
              diff = diff - (itemCount + 2);
              num2 = num2 + 1;
            }
          }
          return arg1[num2];
        }
        return null;
      } else {
        return null;
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_subExtractor",
    value: function _subExtractor(index) {
      let data;
      let diff;
      let getItem;
      let getItemCount;
      let key;
      let sections;
      let diff1 = index;
      ({ getItem, getItemCount, sections } = this.props);
      let num = 0;
      if (0 < sections.length) {
        while (true) {
          ({ data, key } = sections[num]);
          if (!key) {
            let _String = String;
            key = String(num);
          }
          diff = diff1 - 1;
          if (diff < getItemCount(data) + 1) {
            break;
          } else {
            diff1 = diff - (getItemCount(data) + 1);
            num = num + 1;
          }
        }
        if (diff === -1) {
          return { section: tmp3, key: `${key}:header`, index: null, header: true, trailingSection: sections[num + 1] };
        } else if (diff === getItemCount(data)) {
          return { section: tmp3, key: `${key}:footer`, index: null, header: false, trailingSection: sections[num + 1] };
        } else {
          const keyExtractor = tmp3.keyExtractor || tmp2 || elementsThatOverlapOffsets.keyExtractor;
          const text = `${key}:`;
          const obj = { section: tmp3, key: `${key}:` + keyExtractor(getItem(data, diff), diff), index: diff, leadingItem: getItem(data, diff - 1), leadingSection: sections[num - 1], trailingItem: getItem(data, diff + 1), trailingSection: sections[num + 1] };
          return obj;
        }
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_getSeparatorComponent",
    value: function _getSeparatorComponent(index, _subExtractorResult, arg2) {
      const self = this;
      if (!_subExtractorResult) {
        _subExtractorResult = self._subExtractor(index);
      }
      if (_subExtractorResult) {
        const SectionSeparatorComponent = self.props.SectionSeparatorComponent;
        const props = self.props;
        const diff = arg2 - 1;
        const tmp6 = _subExtractorResult.index === props.getItemCount(_subExtractorResult.section.data) - 1;
        if (SectionSeparatorComponent) {
          if (tmp6) {
            return SectionSeparatorComponent;
          }
        }
        if (_subExtractorResult.section.ItemSeparatorComponent || self.props.ItemSeparatorComponent) {
          if (!tmp6) {
            if (index !== diff) {
              return _subExtractorResult.section.ItemSeparatorComponent || self.props.ItemSeparatorComponent;
            }
          }
        }
        return null;
      } else {
        return null;
      }
    }
  };
  items[5] = entry5;
  return _createClass.default(VirtualizedSectionList, items);
})(react.PureComponent);

export default closure_12;
