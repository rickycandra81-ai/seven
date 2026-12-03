// Module ID: 369
// Function ID: 5351
// Dependencies: [76, 8, 9, 14, 19, 370, 371, 372, 373, 374, 375, 376, 377, 378, 379, 380, 368, 51, 130, 114, 74, 83, 288]

// Module 369
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod83 from "module_83" /* 83 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod370 from "module_370" /* 370 */;
import _mod371 from "module_371" /* 371 */;
import _mod373 from "module_373" /* 373 */;
import _mod374 from "module_374" /* 374 */;
import _mod375 from "module_375" /* 375 */;
import _mod376 from "module_376" /* 376 */;
import _mod377 from "module_377" /* 377 */;
import _mod378 from "module_378" /* 378 */;
import module_372 from "module_372" /* 372 */;
import VirtualizedListContextResetter from "VirtualizedListContextResetter" /* 379 */;
import "react";
import elementsThatOverlapOffsets from "elementsThatOverlapOffsets" /* 368 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import Fragment from "Fragment" /* 288 */;

let displayName, prevCellKey, viewabilityHelper;

function getScrollingThreshold(arg0, arg1) {
  return arg0 * arg1 / 2;
}
let closure_0 = ["onContentSizeChange"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_370 = _interopDefault(_mod370);
const module_371 = _interopDefault(_mod371);
const module_373 = _interopDefault(_mod373);
const module_374 = _interopDefault(_mod374);
const module_375 = _interopDefault(_mod375);
const module_376 = _interopDefault(_mod376);
const module_377 = _interopDefault(_mod377);
const module_378 = _interopDefault(_mod378);
const invariant = _interopDefault(invariant2);
const nullthrows = _interopDefault(nullthrows2);
let closure_20 = _interopNamespace(react);
const module_83 = _interopNamespace(_mod83);
let c24 = false;
let c25 = "";
const tmp7 = ((module_376) => {
  let CellRenderMask;
  let RN;
  class VirtualizedList {
    constructor(getItemCount) {
      let _default4;
      let _getItemKeyResult;
      let defaultResult1;
      let num2;
      let onViewableItemsChanged;
      let viewabilityConfig;
      _classCallCheck.default(this, defaultResult1);
      let items = [getItemCount];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1._getScrollMetrics = () => defaultResult1._scrollMetrics;
      defaultResult1._getOutermostParentListRef = () => {
        if (defaultResult1._isNestedWithSameOrientation()) {
          const context = tmp.context;
          return context.getOutermostParentListRef();
        } else {
          return defaultResult1;
        }
      };
      defaultResult1._registerAsNestedChild = (ref) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        _nestedChildLists.add(ref.ref, ref.cellKey);
        if (defaultResult1._hasInteracted) {
          ref = ref.ref;
          ref.recordInteraction();
        }
      };
      defaultResult1._unregisterAsNestedChild = (ref) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        _nestedChildLists.remove(ref.ref);
      };
      defaultResult1._onUpdateSeparators = (arr, arg1) => {
        const _cellRefs = arg1;
        const item = arr.forEach((item) => {
          if (item != null && _cellRefs._cellRefs[item]) {
            (item != null && _cellRefs._cellRefs[item]).updateSeparatorProps(_cellRefs);
          }
        });
      };
      defaultResult1._getSpacerKey = (arg0) => {
        let str = "width";
        const tmp = arg0;
        if (tmp) {
          str = "height";
        }
        return str;
      };
      defaultResult1._cellRefs = {};
      defaultResult1._listMetrics = new module_375.default();
      defaultResult1._footerLength = 0;
      defaultResult1._hasTriggeredInitialScrollToIndex = false;
      defaultResult1._hasInteracted = false;
      defaultResult1._hasMore = false;
      defaultResult1._hasWarned = {};
      defaultResult1._headerLength = 0;
      defaultResult1._hiPriInProgress = false;
      new module_375.default();
      defaultResult1._indicesToKeys = new Map();
      defaultResult1._lastFocusedCellKey = null;
      new Map();
      defaultResult1._nestedChildLists = new module_373.default();
      defaultResult1._offsetFromParentVirtualizedList = 0;
      defaultResult1._pendingViewabilityUpdate = false;
      defaultResult1._prevParentOffset = 0;
      defaultResult1._scrollMetrics = { dOffset: 0, dt: 10, offset: 0, timestamp: 0, velocity: 0, visibleLength: 0, zoomScale: 1 };
      defaultResult1._scrollRef = null;
      defaultResult1._sentStartForContentLength = 0;
      defaultResult1._sentEndForContentLength = 0;
      defaultResult1._updateCellsToRenderTimeoutID = null;
      defaultResult1._viewabilityTuples = [];
      defaultResult1._captureScrollRef = (_scrollRef) => {
        defaultResult1._scrollRef = _scrollRef;
      };
      defaultResult1._defaultRenderScrollComponent = (onRefresh) => {
        onRefresh = onRefresh.onRefresh;
        if (defaultResult1._isNestedWithSameOrientation()) {
          const onContentSizeChange = onRefresh.onContentSizeChange;
          const jsx3 = React2.jsx;
          const View = RN.View;
          const obj2 = {};
          const merged = Object.assign(_objectWithoutProperties.default(onRefresh, VirtualizedList));
          return jsx3(View, obj2);
        } else if (onRefresh) {
          let refreshControl;
          let str = onRefresh.refreshing;
          const refreshing = onRefresh.refreshing;
          const _JSON = JSON;
          const _default = invariant.default;
          if (str == null) {
            str = "undefined";
          }
          _default(typeof refreshing === "boolean", `\`refreshing\` prop must be set as a boolean in order to use \`onRefresh\`, but got \`${stringify(str)}\``);
          const obj3 = {};
          const jsx2 = React2.jsx;
          const ScrollView2 = RN.ScrollView;
          const merged1 = Object.assign(onRefresh);
          if (onRefresh.refreshControl == null) {
            refreshControl = <RN.RefreshControl refreshing={arg0.refreshing} onRefresh={onRefresh} progressViewOffset={arg0.progressViewOffset} />;
          } else {
            refreshControl = onRefresh.refreshControl;
          }
          obj3["refreshControl"] = refreshControl;
          return jsx2(ScrollView2, obj3);
        } else {
          const jsx = React2.jsx;
          const ScrollView = RN.ScrollView;
          const merged2 = Object.assign(onRefresh);
          return <ScrollView />;
        }
      };
      defaultResult1._onCellLayout = (layout, cellKey, cellIndex) => {
        const _listMetrics = defaultResult1._listMetrics;
        const obj = { cellIndex, cellKey, layout: layout.nativeEvent.layout, orientation: defaultResult1._orientation() };
        if (_listMetrics.notifyCellLayout(obj)) {
          const result = defaultResult1._scheduleCellsToRenderUpdate();
        }
        const result1 = defaultResult1._triggerRemeasureForChildListsInCell(cellKey);
        defaultResult1._computeBlankness();
        defaultResult1._updateViewableItems(defaultResult1.props, defaultResult1.state.cellsAroundViewport);
      };
      defaultResult1._onCellFocusCapture = (_lastFocusedCellKey) => {
        defaultResult1._lastFocusedCellKey = _lastFocusedCellKey;
        if (module_83.deferFlatListFocusChangeRenderUpdate()) {
          const result = obj._scheduleCellsToRenderUpdate();
        } else {
          defaultResult1._updateCellsToRender();
        }
      };
      defaultResult1._onCellUnmount = (arg0) => {
        delete defaultResult1._cellRefs[arg0];
        const _listMetrics = defaultResult1._listMetrics;
        _listMetrics.notifyCellUnmounted(arg0);
      };
      defaultResult1._onLayout = (nativeEvent) => {
        if (defaultResult1._isNestedWithSameOrientation()) {
          const result = obj.measureLayoutRelativeToContainingList();
        } else {
          defaultResult1._scrollMetrics.visibleLength = defaultResult1._selectLength(nativeEvent.nativeEvent.layout);
        }
        if (defaultResult1.props.onLayout) {
          const props = defaultResult1.props;
          props.onLayout(nativeEvent);
        }
        const result1 = defaultResult1._scheduleCellsToRenderUpdate();
        const result2 = defaultResult1._maybeCallOnEdgeReached();
      };
      defaultResult1._onLayoutEmpty = (arg0) => {
        if (defaultResult1.props.onLayout) {
          const props = defaultResult1.props;
          props.onLayout(arg0);
        }
      };
      defaultResult1._onLayoutFooter = (nativeEvent) => {
        const result = defaultResult1._triggerRemeasureForChildListsInCell(defaultResult1._getFooterCellKey());
        defaultResult1._footerLength = defaultResult1._selectLength(nativeEvent.nativeEvent.layout);
      };
      defaultResult1._onLayoutHeader = (nativeEvent) => {
        defaultResult1._headerLength = defaultResult1._selectLength(nativeEvent.nativeEvent.layout);
      };
      defaultResult1._onContentSizeChange = (width, height) => {
        let size;
        const _listMetrics = defaultResult1._listMetrics;
        const obj = { layout: size, orientation: defaultResult1._orientation() };
        size = { width, height };
        const result = _listMetrics.notifyListContentLayout(obj);
        const result1 = defaultResult1._maybeScrollToInitialScrollIndex(width, height);
        if (defaultResult1.props.onContentSizeChange) {
          const props = defaultResult1.props;
          props.onContentSizeChange(width, height);
        }
        const result2 = defaultResult1._scheduleCellsToRenderUpdate();
        const result3 = defaultResult1._maybeCallOnEdgeReached();
      };
      defaultResult1._convertParentScrollMetrics = (visibleLength) => {
        const diff = visibleLength.offset - defaultResult1._offsetFromParentVirtualizedList;
        const _listMetrics = defaultResult1._listMetrics;
        const diff1 = diff - defaultResult1._scrollMetrics.offset;
        const obj = { visibleLength: visibleLength.visibleLength, contentLength: _listMetrics.getContentLength(), offset: diff, dOffset: diff1 };
        return obj;
      };
      defaultResult1._onScroll = (timeStamp) => {
        let contentLength;
        let dOffset;
        let offset;
        let visibleLength;
        const _nestedChildLists = defaultResult1._nestedChildLists;
        const item = _nestedChildLists.forEach((_onScroll) => {
          _onScroll._onScroll(closure_0);
        });
        if (timeStamp.props.onScroll) {
          const props = defaultResult1.props;
          props.onScroll(timeStamp);
        }
        timeStamp = timeStamp.timeStamp;
        const _selectLengthResult = timeStamp._selectLength(timeStamp.nativeEvent.layoutMeasurement);
        const _selectLengthResult1 = timeStamp._selectLength(timeStamp.nativeEvent.contentSize);
        const result = defaultResult1._offsetFromScrollEvent(timeStamp);
        dOffset = result - defaultResult1._scrollMetrics.offset;
        visibleLength = _selectLengthResult;
        contentLength = _selectLengthResult1;
        offset = result;
        if (timeStamp._isNestedWithSameOrientation()) {
          const _listMetrics = defaultResult1._listMetrics;
          if (_listMetrics.getContentLength() !== 0) {
            const obj2 = { visibleLength: _selectLengthResult, offset: result };
            const result1 = defaultResult1._convertParentScrollMetrics(obj2);
            ({ visibleLength, contentLength, offset, dOffset } = result1);
          }
        }
        let num2 = 1;
        let num3 = 1;
        if (timeStamp._scrollMetrics.timestamp) {
          const _Math = Math;
          num3 = Math.max(num2, timeStamp - defaultResult1._scrollMetrics.timestamp);
        }
        const result2 = dOffset / num3;
        if (num3 > 500) {
          if (timeStamp._scrollMetrics.dt > 500) {
            if (contentLength > 5 * visibleLength) {
              if (!timeStamp._hasWarned.perf) {
                const obj = { dt: num3, prevDt: timeStamp._scrollMetrics.dt, contentLength };
                module_371.default("VirtualizedList: You have a large list that is slow to update - make sure your renderItem function renders components that follow React performance best practices like PureComponent, shouldComponentUpdate, etc.", obj);
                timeStamp._hasWarned.perf = true;
              }
            }
          }
        }
        if (timeStamp.nativeEvent.zoomScale >= 0) {
          num2 = timeStamp.nativeEvent.zoomScale;
        }
        const obj3 = { dt: num3, dOffset, offset, timestamp: timeStamp, velocity: result2, visibleLength, zoomScale: num2 };
        timeStamp._scrollMetrics = obj3;
        if (timeStamp.state.pendingScrollUpdateCount > 0) {
          timeStamp.setState((pendingScrollUpdateCount) => ({ pendingScrollUpdateCount: pendingScrollUpdateCount.pendingScrollUpdateCount - 1 }));
        }
        timeStamp._updateViewableItems(timeStamp.props, timeStamp.state.cellsAroundViewport);
        if (timeStamp.props) {
          const result3 = defaultResult1._maybeCallOnEdgeReached();
          if (result2 !== 0) {
            const _fillRateHelper = defaultResult1._fillRateHelper;
            _fillRateHelper.activate();
          }
          timeStamp._computeBlankness();
          const result4 = defaultResult1._scheduleCellsToRenderUpdate();
        }
      };
      defaultResult1._onScrollBeginDrag = (arg0) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        const item = _nestedChildLists.forEach((_onScrollBeginDrag) => {
          _onScrollBeginDrag._onScrollBeginDrag(closure_0);
        });
        const _viewabilityTuples = defaultResult1._viewabilityTuples;
        const item1 = _viewabilityTuples.forEach((viewabilityHelper) => {
          viewabilityHelper = viewabilityHelper.viewabilityHelper;
          viewabilityHelper.recordInteraction();
        });
        arg0._hasInteracted = true;
        if (arg0.props.onScrollBeginDrag) {
          const props = defaultResult1.props;
          props.onScrollBeginDrag(arg0);
        }
      };
      defaultResult1._onScrollEndDrag = (nativeEvent) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        const item = _nestedChildLists.forEach((_onScrollEndDrag) => {
          _onScrollEndDrag._onScrollEndDrag(closure_0);
        });
        const velocity = nativeEvent.nativeEvent.velocity;
        if (velocity) {
          nativeEvent._scrollMetrics.velocity = nativeEvent._selectOffset(velocity);
        }
        nativeEvent._computeBlankness();
        if (nativeEvent.props.onScrollEndDrag) {
          const props = defaultResult1.props;
          props.onScrollEndDrag(nativeEvent);
        }
      };
      defaultResult1._onMomentumScrollBegin = (arg0) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        const item = _nestedChildLists.forEach((_onMomentumScrollBegin) => {
          const result = _onMomentumScrollBegin._onMomentumScrollBegin(closure_0);
        });
        if (arg0.props.onMomentumScrollBegin) {
          const props = defaultResult1.props;
          let result = props.onMomentumScrollBegin(arg0);
        }
      };
      defaultResult1._onMomentumScrollEnd = (arg0) => {
        const _nestedChildLists = defaultResult1._nestedChildLists;
        const item = _nestedChildLists.forEach((_onMomentumScrollEnd) => {
          _onMomentumScrollEnd._onMomentumScrollEnd(closure_0);
        });
        arg0._scrollMetrics.velocity = 0;
        arg0._computeBlankness();
        if (arg0.props.onMomentumScrollEnd) {
          const props = defaultResult1.props;
          props.onMomentumScrollEnd(arg0);
        }
      };
      defaultResult1._updateCellsToRender = () => {
        defaultResult1._updateViewableItems(defaultResult1.props, defaultResult1.state.cellsAroundViewport);
        defaultResult1.setState((cellsAroundViewport, getItemCount) => {
          cellsAroundViewport = closure_1_0._adjustCellsAroundViewport(getItemCount, cellsAroundViewport.cellsAroundViewport, cellsAroundViewport.pendingScrollUpdateCount);
          const renderMask = defaultResult1._createRenderMask(getItemCount, cellsAroundViewport, closure_1_0._getNonViewportRenderRegions(getItemCount));
          if (cellsAroundViewport.first === cellsAroundViewport.cellsAroundViewport.first) {
            if (cellsAroundViewport.last === cellsAroundViewport.cellsAroundViewport.last) {
              if (renderMask.equals(cellsAroundViewport.renderMask)) {
                return null;
              }
            }
          }
          return { cellsAroundViewport, renderMask };
        });
      };
      defaultResult1._createViewToken = (index, isViewable, getItem) => {
        const value = getItem.getItem(getItem.data, index);
        const obj = { index, item: value, key: defaultResult1._keyExtractor(value, index, getItem), isViewable };
        return obj;
      };
      defaultResult1._getNonViewportRenderRegions = (getItemCount) => {
        if (defaultResult1._lastFocusedCellKey) {
          if (defaultResult1._cellRefs[defaultResult1._lastFocusedCellKey]) {
            const index = defaultResult1._cellRefs[defaultResult1._lastFocusedCellKey].props.index;
            const itemCount = getItemCount.getItemCount(getItemCount.data);
            if (index < itemCount) {
              if (defaultResult1._getItemKey(getItemCount, index) === defaultResult1._lastFocusedCellKey) {
                let diff = index - 1;
                let tmp6 = index;
                if (diff >= 0) {
                  let tmp5 = index;
                  let num = 0;
                  tmp6 = index;
                  if (0 < defaultResult1._scrollMetrics.visibleLength) {
                    const diff1 = tmp5 - 1;
                    const _listMetrics = defaultResult1._listMetrics;
                    const sum = num + _listMetrics.getCellMetricsApprox(diff, getItemCount).length;
                    const diff2 = diff - 1;
                    tmp6 = diff1;
                    while (diff2 >= 0) {
                      tmp5 = diff1;
                      diff = diff2;
                      tmp6 = diff1;
                      num = sum;
                      if (sum >= defaultResult1._scrollMetrics.visibleLength) {
                        break;
                      }
                    }
                  }
                }
                let sum1 = index + 1;
                let tmp14 = index;
                if (sum1 < itemCount) {
                  let tmp16 = index;
                  let num2 = 0;
                  tmp14 = index;
                  if (0 < defaultResult1._scrollMetrics.visibleLength) {
                    const sum2 = tmp16 + 1;
                    const _listMetrics2 = defaultResult1._listMetrics;
                    const sum3 = num2 + _listMetrics2.getCellMetricsApprox(sum1, getItemCount).length;
                    const sum4 = sum1 + 1;
                    tmp14 = sum2;
                    while (sum4 < itemCount) {
                      tmp16 = sum2;
                      sum1 = sum4;
                      tmp14 = sum2;
                      num2 = sum3;
                      if (sum3 >= defaultResult1._scrollMetrics.visibleLength) {
                        break;
                      }
                    }
                  }
                }
                const items = [{ first: tmp6, last: tmp14 }];
                return items;
              }
            }
            return [];
          }
        }
        return [];
      };
      new module_373.default();
      defaultResult1._checkProps(getItemCount);
      defaultResult1._fillRateHelper = new module_374.default(defaultResult1._listMetrics);
      let props = defaultResult1.props;
      new module_374.default(defaultResult1._listMetrics);
      if (defaultResult1.props.viewabilityConfigCallbackPairs) {
        const prop = props.viewabilityConfigCallbackPairs;
        defaultResult1._viewabilityTuples = prop.map((viewabilityConfig) => {
          const obj = { viewabilityHelper: new module_377.default(viewabilityConfig.viewabilityConfig), onViewableItemsChanged: viewabilityConfig.onViewableItemsChanged };
          new module_377.default(viewabilityConfig.viewabilityConfig);
          return obj;
        });
      } else {
        ({ onViewableItemsChanged, viewabilityConfig } = props);
        if (onViewableItemsChanged) {
          let _viewabilityTuples = defaultResult1._viewabilityTuples;
          let obj = { viewabilityHelper: _default4, onViewableItemsChanged };
          let _default = module_377.default;
          const prototype = _default.prototype;
          const self = this;
          const self2 = this;
          const push = _viewabilityTuples.push;
          _default4 = new _default(viewabilityConfig);
          push(obj);
        }
      }
      const _initialRenderRegionResult = defaultResult1._initialRenderRegion(getItemCount);
      const maintainVisibleContentPosition = defaultResult1.props.maintainVisibleContentPosition;
      let num;
      if (maintainVisibleContentPosition != null) {
        num = maintainVisibleContentPosition.minIndexForVisible;
      }
      if (num == null) {
        num = 0;
      }
      let obj2 = { cellsAroundViewport: _initialRenderRegionResult, renderMask: defaultResult1._createRenderMask(getItemCount, _initialRenderRegionResult), firstVisibleItemKey: _getItemKeyResult, pendingScrollUpdateCount: num2 };
      const props2 = defaultResult1.props;
      _getItemKeyResult = null;
      if (props2.getItemCount(defaultResult1.props.data) > num) {
        let tmp14 = defaultResult1;
        _getItemKeyResult = defaultResult1._getItemKey(defaultResult1.props, num);
      }
      num2 = 0;
      if (defaultResult1.props.initialScrollIndex != null) {
        num2 = 0;
        if (defaultResult1.props.initialScrollIndex > 0) {
          num2 = 1;
        }
      }
      defaultResult1.state = obj2;
      return defaultResult1;
    }
  }
  const defaultResult = _inherits.default(VirtualizedList, module_376);
  const entry = {
    key: "scrollToEnd",
    value: function scrollToEnd(animated) {
      const self = this;
      let flag = true;
      if (animated) {
        flag = animated.animated;
      }
      const props = self.props;
      const diff = props.getItemCount(self.props.data) - 1;
      if (diff >= 0) {
        const _listMetrics = self._listMetrics;
        const cellMetricsApprox = _listMetrics.getCellMetricsApprox(diff, self.props);
        const _Math = Math;
        const obj = { animated: flag, offset: Math.max(0, cellMetricsApprox.offset + cellMetricsApprox.length + self._footerLength - self._scrollMetrics.visibleLength) };
        self.scrollToOffset(obj);
      }
    }
  };
  let items = [entry, , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , ];
  const entry1 = {
    key: "scrollToIndex",
    value: function scrollToIndex(animated) {
      let _listMetrics2;
      let _listMetrics3;
      let data;
      let getItemCount;
      let index;
      let onScrollToIndexFailed;
      let viewOffset;
      let viewPosition;
      const self = this;
      const props = this.props;
      ({ data, getItemCount, onScrollToIndexFailed } = props);
      ({ index, viewOffset, viewPosition } = animated);
      const getItemLayout = props.getItemLayout;
      animated = animated.animated;
      const tmp = index >= 0;
      invariant.default(tmp, "scrollToIndex out of range: requested index " + index + " but minimum is 0");
      const _default = invariant.default;
      const tmp3 = getItemCount(data) >= 1;
      _default(tmp3, "scrollToIndex out of range: item length " + getItemCount(data) + " but minimum is 1");
      const _default2 = invariant.default;
      const tmp5 = index < getItemCount(data);
      _default2(tmp5, "scrollToIndex out of range: requested index " + index + " is out of 0 to " + getItemCount(data) - 1);
      if (!getItemLayout) {
        const _listMetrics = self._listMetrics;
        if (index > _listMetrics.getHighestMeasuredCellIndex()) {
          invariant.default(onScrollToIndexFailed, "scrollToIndex should be used in conjunction with getItemLayout or onScrollToIndexFailed, otherwise there is no way to know the location of offscreen indices or handle failures.");
          const obj = { averageItemLength: _listMetrics2.getAverageCellLength(), highestMeasuredFrameIndex: _listMetrics3.getHighestMeasuredCellIndex(), index };
          _listMetrics2 = self._listMetrics;
          _listMetrics3 = self._listMetrics;
          const result = onScrollToIndexFailed(obj);
        }
      }
      const _listMetrics4 = self._listMetrics;
      const _listMetrics5 = self._listMetrics;
      const cellMetricsApprox = _listMetrics4.getCellMetricsApprox(Math.floor(index), self.props);
      const _Math = Math;
      const cellOffsetApprox = _listMetrics5.getCellOffsetApprox(index, self.props);
      if (!viewPosition) {
        viewPosition = 0;
      }
      const maxResult = max(0, cellOffsetApprox - viewPosition * (self._scrollMetrics.visibleLength - cellMetricsApprox.length));
      if (!viewOffset) {
        viewOffset = 0;
      }
      const obj2 = { offset: maxResult - viewOffset, animated };
      self.scrollToOffset(obj2);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "scrollToItem",
    value: function scrollToItem(item) {
      const self = this;
      const props = this.props;
      const data = props.data;
      item = item.item;
      const getItem = props.getItem;
      const itemCount = props.getItemCount(data);
      let num = 0;
      if (0 < itemCount) {
        while (getItem(data, num) !== item) {
          num = num + 1;
        }
        const obj = {};
        const scrollToIndex = self.scrollToIndex;
        const merged = Object.assign(item);
        obj["index"] = num;
        scrollToIndex(obj);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "scrollToOffset",
    value: function scrollToOffset(arg0) {
      const self = this;
      const _scrollRef = this._scrollRef;
      if (_scrollRef != null) {
        if (_scrollRef.scrollTo == null) {
          const _console2 = console;
          console.warn("No scrollTo method provided. This may be because you have two nested VirtualizedLists with the same orientation, or because you are using a custom component that does not implement scrollTo.");
        } else {
          const _orientationResult = self._orientation();
          if (_orientationResult.horizontal) {
            if (_orientationResult.rtl) {
              const _listMetrics = self._listMetrics;
              if (!_listMetrics.hasContentLength()) {
                const _console = console;
                console.warn("scrollToOffset may not be called in RTL before content is laid out");
              }
            }
          }
          const scrollTo = _scrollRef.scrollTo;
          const obj = { animated: tmp };
          const merged = Object.assign(self._scrollToParamsFromOffset(tmp2));
          scrollTo(obj);
        }
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_scrollToParamsFromOffset",
    value: function _scrollToParamsFromOffset(x) {
      let tmp2;
      const self = this;
      const _orientationResult = this._orientation();
      const horizontal = _orientationResult.horizontal;
      if (horizontal) {
        if (_orientationResult.rtl) {
          let tmp4;
          const _listMetrics = self._listMetrics;
          const cartesianOffsetResult = _listMetrics.cartesianOffset(x + self._scrollMetrics.visibleLength);
          const obj2 = {};
          if (horizontal) {
            obj2.x = cartesianOffsetResult;
            tmp4 = obj2;
          } else {
            obj2.y = cartesianOffsetResult;
            tmp4 = obj2;
          }
          return tmp4;
        }
      }
      const obj = {};
      if (horizontal) {
        obj.x = x;
        tmp2 = obj;
      } else {
        obj.y = x;
        tmp2 = obj;
      }
      return tmp2;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "recordInteraction",
    value: function recordInteraction() {
      const _nestedChildLists = this._nestedChildLists;
      const item = _nestedChildLists.forEach((recordInteraction) => {
        recordInteraction.recordInteraction();
      });
      const _viewabilityTuples = this._viewabilityTuples;
      const item1 = _viewabilityTuples.forEach((viewabilityHelper) => {
        viewabilityHelper = viewabilityHelper.viewabilityHelper;
        viewabilityHelper.recordInteraction();
      });
      this._updateViewableItems(this.props, this.state.cellsAroundViewport);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "flashScrollIndicators",
    value: function flashScrollIndicators() {
      if (this._scrollRef != null) {
        const _scrollRef = tmp._scrollRef;
        const result = _scrollRef.flashScrollIndicators();
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "getScrollResponder",
    value: function getScrollResponder() {
      const self = this;
      if (this._scrollRef) {
        if (self._scrollRef.getScrollResponder) {
          const _scrollRef = self._scrollRef;
          return _scrollRef.getScrollResponder();
        }
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "getScrollableNode",
    value: function getScrollableNode() {
      const self = this;
      if (this._scrollRef) {
        if (self._scrollRef.getScrollableNode) {
          const _scrollRef = self._scrollRef;
          return _scrollRef.getScrollableNode();
        }
      }
      return RN.findNodeHandle(self._scrollRef);
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "getScrollRef",
    value: function getScrollRef() {
      const self = this;
      if (this._scrollRef) {
        if (self._scrollRef.getScrollRef) {
          const _scrollRef = self._scrollRef;
          return _scrollRef.getScrollRef();
        }
      }
      return self._scrollRef;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "setNativeProps",
    value: function setNativeProps(arg0) {
      if (this._scrollRef) {
        const _scrollRef = this._scrollRef;
        _scrollRef.setNativeProps(arg0);
      }
    }
  };
  items[10] = entry10;
  const entry11 = {
    key: "_getCellKey",
    value: function _getCellKey() {
      const context = this.context;
      let str;
      if (context != null) {
        str = context.cellKey;
      }
      if (!str) {
        str = "rootList";
      }
      return str;
    }
  };
  items[11] = entry11;
  const entry12 = {
    key: "hasMore",
    value: function hasMore() {
      return this._hasMore;
    }
  };
  items[12] = entry12;
  const entry13 = {
    key: "_checkProps",
    value: function _checkProps(arg0) {
      let data;
      let getItemCount;
      let initialScrollIndex;
      let onScroll;
      let windowSize;
      const self = this;
      ({ onScroll, getItemCount, initialScrollIndex } = arg0);
      let tmp = !onScroll;
      ({ windowSize, data } = arg0);
      const _default = invariant.default;
      if (!tmp) {
        tmp = !onScroll.__isNative;
      }
      _default(tmp, "Components based on VirtualizedList must be wrapped with Animated.createAnimatedComponent to support native onScroll events with useNativeDriver");
      invariant.default(react.windowSizeOrDefault(windowSize) > 0, "VirtualizedList: The windowSize prop must be present and set to a value greater than 0.");
      invariant.default(getItemCount, "VirtualizedList: The \"getItemCount\" prop must be provided");
      const itemCount = getItemCount(data);
      if (initialScrollIndex != null) {
        if (!self._hasTriggeredInitialScrollToIndex) {
          if (initialScrollIndex < 0) {
            if (!self._hasWarned.initialScrollIndex) {
              const _console = console;
              const _HermesInternal = HermesInternal;
              console.warn("initialScrollIndex \"" + initialScrollIndex + "\" is not valid (list has " + itemCount + " items)");
              self._hasWarned.initialScrollIndex = true;
            }
          }
        }
      }
    }
  };
  items[13] = entry13;
  const entry14 = {
    key: "_adjustCellsAroundViewport",
    value: function _adjustCellsAroundViewport(onEndReachedThreshold, cellsAroundViewport, pendingScrollUpdateCount) {
      let data;
      let getItemCount;
      let sum;
      const self = this;
      ({ data, getItemCount } = onEndReachedThreshold);
      const visibleLength = this._scrollMetrics.visibleLength;
      const _listMetrics = this._listMetrics;
      const result = react.onEndReachedThresholdOrDefault(onEndReachedThreshold.onEndReachedThreshold);
      const contentLength = _listMetrics.getContentLength();
      if (visibleLength > 0) {
        if (contentLength > 0) {
          let windowedRenderLimits;
          if (onEndReachedThreshold.disableVirtualization) {
            let num = 0;
            if (tmp3 < result * visibleLength) {
              num = react.maxToRenderPerBatchOrDefault(onEndReachedThreshold.maxToRenderPerBatch);
            }
            const _Math = Math;
            const obj = { first: 0, last: Math.min(sum, getItemCount(data) - 1) };
            sum = cellsAroundViewport.last + num;
            windowedRenderLimits = obj;
          } else if (pendingScrollUpdateCount > 0) {
            let result1 = cellsAroundViewport;
            if (cellsAroundViewport.last >= getItemCount(data)) {
              result1 = VirtualizedList._constrainToItemCount(cellsAroundViewport, onEndReachedThreshold);
            }
            return result1;
          } else {
            const computeWindowedRenderLimits = elementsThatOverlapOffsets.computeWindowedRenderLimits;
            const result2 = react.maxToRenderPerBatchOrDefault(onEndReachedThreshold.maxToRenderPerBatch);
            windowedRenderLimits = computeWindowedRenderLimits(onEndReachedThreshold, result2, react.windowSizeOrDefault(onEndReachedThreshold.windowSize), cellsAroundViewport, self._listMetrics, self._scrollMetrics);
            invariant.default(windowedRenderLimits.last < getItemCount(data), "computeWindowedRenderLimits() should return range in-bounds");
          }
          const _nestedChildLists = self._nestedChildLists;
          if (_nestedChildLists.size() > 0) {
            let last = self._findFirstChildWithMore(windowedRenderLimits.first, windowedRenderLimits.last);
            if (last == null) {
              last = windowedRenderLimits.last;
            }
            windowedRenderLimits.last = last;
          }
          return windowedRenderLimits;
        }
      }
      let result3 = cellsAroundViewport;
      if (cellsAroundViewport.last >= getItemCount(data)) {
        result3 = VirtualizedList._constrainToItemCount(cellsAroundViewport, onEndReachedThreshold);
      }
      return result3;
    }
  };
  items[14] = entry14;
  const entry15 = {
    key: "_findFirstChildWithMore",
    value: function _findFirstChildWithMore(windowedRenderLimits, windowedRenderLimits2) {
      let sum = windowedRenderLimits;
      const self = this;
      if (windowedRenderLimits <= windowedRenderLimits2) {
        while (true) {
          let _indicesToKeys = self._indicesToKeys;
          let value = _indicesToKeys.get(sum);
          if (value != null) {
            let _nestedChildLists = self._nestedChildLists;
            if (_nestedChildLists.anyInCell(value, (hasMore) => hasMore.hasMore())) {
              break;
            }
          }
          sum = sum + 1;
        }
        return sum;
      }
      return null;
    }
  };
  items[15] = entry15;
  const entry16 = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const self = this;
      if (this._isNestedWithSameOrientation()) {
        const context = self.context;
        const obj = { ref: self, cellKey: self.context.cellKey };
        const result = context.registerAsNestedChild(obj);
      }
    }
  };
  items[16] = entry16;
  const entry17 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const self = this;
      if (this._isNestedWithSameOrientation()) {
        const context = self.context;
        const obj = { ref: self };
        const result = context.unregisterAsNestedChild(obj);
      }
      clearTimeout(self._updateCellsToRenderTimeoutID);
      const _viewabilityTuples = self._viewabilityTuples;
      const item = _viewabilityTuples.forEach((viewabilityHelper) => {
        viewabilityHelper = viewabilityHelper.viewabilityHelper;
        viewabilityHelper.dispose();
      });
      const _fillRateHelper = self._fillRateHelper;
      _fillRateHelper.deactivateAndFlush();
    }
  };
  items[17] = entry17;
  const entry18 = {
    key: "_pushCells",
    value: function _pushCells(items, items1, set, index, arg4, inversionStyle) {
      let CellRendererComponent;
      let ListItemComponent;
      let closure_10;
      let closure_11;
      let closure_12;
      let closure_13;
      let closure_5;
      let closure_6;
      let closure_7;
      let closure_9;
      let data;
      let horizontal;
      let renderItem;
      let sum;
      function _loop() {
        let _cellRefs;
        let tmp10;
        function ref(arg0) {
          _cellRefs._cellRefs[closure_0] = arg0;
        }
        const tmp = closure_10(data, index);
        const _keyExtractorResult = items._keyExtractor(tmp, index, self.props);
        items = _keyExtractorResult;
        const _indicesToKeys = self._indicesToKeys;
        const result = _indicesToKeys.set(index, _keyExtractorResult);
        if (set.has(index + num)) {
          items1.push(items.length);
        }
        let enabledResult = closure_11 == null || closure_9;
        if (!enabledResult) {
          const _fillRateHelper = self._fillRateHelper;
          enabledResult = _fillRateHelper.enabled();
        }
        const obj = { CellRendererComponent, ItemSeparatorComponent: tmp10, ListItemComponent, cellKey: _keyExtractorResult, horizontal, index, inversionStyle, item: tmp, prevCellKey, ref, renderItem };
        tmp10 = undefined;
        const push = items.push;
        const jsx = React2.jsx;
        if (index < closure_15) {
          tmp10 = closure_6;
        }
        ({ _onUpdateSeparators: obj.onUpdateSeparators, _onCellFocusCapture: obj.onCellFocusCapture, _onCellUnmount: obj.onUnmount } = self);
        if (enabledResult) {
          enabledResult = { onCellLayout: self._onCellLayout };
          const obj2 = { onCellLayout: self._onCellLayout };
        }
        const merged = Object.assign(enabledResult);
        push(<_default key={_keyExtractorResult} CellRendererComponent={CellRendererComponent} ItemSeparatorComponent={tmp10} ListItemComponent={ListItemComponent} cellKey={_keyExtractorResult} horizontal={horizontal} index={index} inversionStyle={inversionStyle} item={tmp} prevCellKey={prevCellKey} ref={ref} renderItem={renderItem} />);
        prevCellKey = _keyExtractorResult;
      }
      let tmp = index;
      const self = this;
      const props = this.props;
      ({ CellRendererComponent: closure_5, ItemSeparatorComponent: closure_6, ListItemComponent: closure_7, data } = props);
      ({ debug: closure_9, getItem: closure_10, getItemLayout: closure_11, horizontal: closure_12, renderItem: closure_13 } = props);
      let num = 0;
      const getItemCount = props.getItemCount;
      if (props.ListHeaderComponent) {
        num = 1;
      }
      const diff = getItemCount(data) - 1;
      let closure_15 = diff;
      const bound = Math.min(diff, arg4);
      index = tmp;
      if (tmp <= bound) {
        do {
          let tmp4 = _loop();
          sum = tmp + 1;
          index = sum;
          tmp = sum;
        } while (sum <= bound);
      }
    }
  };
  items[18] = entry18;
  const entry19 = {
    key: "_isNestedWithSameOrientation",
    value: function _isNestedWithSameOrientation() {
      const context = this.context;
      let tmp2 = context;
      if (tmp2) {
        const tmp3 = !context.horizontal;
        tmp2 = !tmp3 === react.horizontalOrDefault(tmp.props.horizontal);
      }
      return tmp2;
    }
  };
  items[19] = entry19;
  const entry20 = {
    key: "_renderEmptyComponent",
    value: function _renderEmptyComponent(jsxResult1, arg1) {
      let StyleSheet;
      const self = this;
      if (jsxResult1.type === React.Fragment) {
        return jsxResult1;
      } else {
        const obj = {
          onLayout(arg0) {
              self._onLayoutEmpty(arg0);
              if (jsxResult1.props.onLayout) {
                const props = jsxResult1.props;
                props.onLayout(arg0);
              }
            },
          style: StyleSheet.compose(arg1, jsxResult1.props.style)
        };
        StyleSheet = RN.StyleSheet;
        const cloneElement = react.cloneElement;
        return cloneElement(jsxResult1, obj);
      }
    }
  };
  items[20] = entry20;
  const entry21 = {
    key: "render",
    value: function render() {
      let ListEmptyComponent;
      let ListFooterComponent;
      let ListHeaderComponent;
      let StyleSheet;
      let StyleSheet2;
      let View2;
      let _defaultRenderScrollComponent;
      let cloneElement;
      let data;
      let horizontal;
      let inverted;
      let jsx5;
      let obj13;
      let obj8;
      let style;
      const self = this;
      this._checkProps(this.props);
      ({ ListEmptyComponent, ListFooterComponent, ListHeaderComponent } = this.props);
      let tmp2 = null;
      ({ data, horizontal } = this.props);
      if (this.props.inverted) {
        tmp2 = closure_1_15.horizontalOrDefault(self.props.horizontal) ? tmp4.horizontallyInverted : tmp4.verticallyInverted;
      }
      const items = [];
      const set = new Set(self.props.stickyHeaderIndices);
      const items1 = [];
      if (ListHeaderComponent) {
        if (set.has(0)) {
          items1.push(0);
        }
        let jsxResult = ListHeaderComponent;
        if (!closure_1_19.isValidElement(ListHeaderComponent)) {
          jsxResult = <ListHeaderComponent />;
        }
        const push = items.push;
        const jsx = React2.jsx;
        const VirtualizedListCellContextProvider = VirtualizedListContextResetter.VirtualizedListCellContextProvider;
        const obj3 = { collapsable: false, onLayout: self._onLayoutHeader, style: StyleSheet.compose(tmp2, self.props.ListHeaderComponentStyle), children: jsxResult };
        StyleSheet = RN.StyleSheet;
        const jsx2 = React2.jsx;
        const View = RN.View;
        push(<VirtualizedListCellContextProvider key="$header" cellKey={`${self._getCellKey()}-header`}>{jsx2(View, obj3)}</VirtualizedListCellContextProvider>);
      }
      const props = self.props;
      const itemCount = props.getItemCount(data);
      if (itemCount === 0) {
        if (ListEmptyComponent) {
          let jsxResult1 = ListEmptyComponent;
          if (!closure_1_19.isValidElement(ListEmptyComponent)) {
            jsxResult1 = <ListEmptyComponent />;
          }
          const push2 = items.push;
          const jsx3 = React2.jsx;
          const VirtualizedListCellContextProvider2 = VirtualizedListContextResetter.VirtualizedListCellContextProvider;
          const obj4 = { cellKey: `${self._getCellKey()}-empty`, children: self._renderEmptyComponent(jsxResult1, tmp2) };
          push2(jsx3(VirtualizedListCellContextProvider2, obj4, "$empty"));
        }
      }
      if (itemCount > 0) {
        c24 = false;
        displayName = "";
        const _getSpacerKeyResult = self._getSpacerKey(!horizontal);
        const renderMask = self.state.renderMask;
        const enumerateRegionsResult = renderMask.enumerateRegions();
        let isSpacer;
        if (enumerateRegionsResult[enumerateRegionsResult.length - 1] != null) {
          isSpacer = tmp79.isSpacer;
        }
        let tmp29 = null;
        if (isSpacer) {
          tmp29 = tmp79;
        }
        const iter = enumerateRegionsResult[Symbol.iterator]();
        const nextResult = iter.next();
        const tmp30 = tmp29;
        while (iter !== undefined) {
          let tmp34 = nextResult;
          if (nextResult.isSpacer) {
            if (self.props.disableVirtualization) {
              continue;
            } else {
              let last;
              let tmp44 = tmp34 === tmp30;
              let tmp45 = tmp44 && !self.props.getItemLayout;
              if (tmp45) {
                let _listMetrics = self._listMetrics;
                let diff = tmp34.first - 1;
                last = module_370.default(diff, tmp34.last, _listMetrics.getHighestMeasuredCellIndex());
              } else {
                last = tmp34.last;
              }
              let _listMetrics2 = self._listMetrics;
              let _listMetrics3 = self._listMetrics;
              let cellMetricsApprox = _listMetrics2.getCellMetricsApprox(tmp34.first, self.props);
              let cellMetricsApprox1 = _listMetrics3.getCellMetricsApprox(last, self.props);
              let obj6 = {};
              obj6[_getSpacerKeyResult] = cellMetricsApprox1.offset + cellMetricsApprox1.length - cellMetricsApprox.offset;
              let _HermesInternal = HermesInternal;
              let arr3 = items.push(<RN.View key={"$spacer-" + tmp34.first} style={obj6} />);
            }
          } else {
            let _pushCellsResult = self._pushCells(items, items1, obj, tmp34.first, tmp34.last, tmp5);
          }
          continue;
        }
        if (!self._hasWarned.keys) {
          const tmp57 = c24;
          if (tmp57) {
            const _console = console;
            console.warn("VirtualizedList: missing keys for items, make sure to specify a key or id property on each item or provide a custom keyExtractor.", displayName);
            self._hasWarned.keys = true;
          }
        }
      }
      if (ListFooterComponent) {
        let jsxResult2 = ListFooterComponent;
        if (!closure_1_19.isValidElement(ListFooterComponent)) {
          jsxResult2 = <ListFooterComponent />;
        }
        const push3 = items.push;
        const jsx4 = React2.jsx;
        const VirtualizedListCellContextProvider3 = VirtualizedListContextResetter.VirtualizedListCellContextProvider;
        const obj7 = { cellKey: self._getFooterCellKey(), children: jsx5(View2, obj8) };
        obj8 = { onLayout: self._onLayoutFooter, style: StyleSheet2.compose(tmp2, self.props.ListFooterComponentStyle), children: jsxResult2 };
        StyleSheet2 = RN.StyleSheet;
        jsx5 = React2.jsx;
        View2 = RN.View;
        push3(jsx4(VirtualizedListCellContextProvider3, obj7, "$footer"));
      }
      const obj9 = {};
      const merged = Object.assign(self.props);
      obj9["onContentSizeChange"] = self._onContentSizeChange;
      obj9["onLayout"] = self._onLayout;
      obj9["onScroll"] = self._onScroll;
      obj9["onScrollBeginDrag"] = self._onScrollBeginDrag;
      obj9["onScrollEndDrag"] = self._onScrollEndDrag;
      obj9["onMomentumScrollBegin"] = self._onMomentumScrollBegin;
      obj9["onMomentumScrollEnd"] = self._onMomentumScrollEnd;
      let num2 = self.props.scrollEventThrottle;
      if (num2 == null) {
        num2 = 0.0001;
      }
      obj9["scrollEventThrottle"] = num2;
      if (self.props.invertStickyHeaders !== undefined) {
        inverted = self.props.invertStickyHeaders;
      } else {
        inverted = self.props.inverted;
      }
      obj9["invertStickyHeaders"] = inverted;
      obj9["stickyHeaderIndices"] = items1;
      if (tmp2) {
        const items2 = [tmp2, self.props.style];
        style = items2;
      } else {
        style = self.props.style;
      }
      obj9["style"] = style;
      obj9["isInvertedVirtualizedList"] = self.props.inverted;
      let tmp71;
      if (self.props.maintainVisibleContentPosition != null) {
        const obj10 = {};
        const merged1 = Object.assign(self.props.maintainVisibleContentPosition);
        let num3 = 0;
        const minIndexForVisible = self.props.maintainVisibleContentPosition.minIndexForVisible;
        if (self.props.ListHeaderComponent) {
          num3 = 1;
        }
        obj10["minIndexForVisible"] = minIndexForVisible + num3;
        tmp71 = obj10;
      }
      obj9["maintainVisibleContentPosition"] = tmp71;
      self._hasMore = self.state.cellsAroundViewport.last < itemCount - 1;
      const jsx6 = React2.jsx;
      const VirtualizedListContextProvider = VirtualizedListContextResetter.VirtualizedListContextProvider;
      const obj11 = { value: { cellKey: null, getScrollMetrics: self._getScrollMetrics, horizontal: closure_1_15.horizontalOrDefault(self.props.horizontal), getOutermostParentListRef: self._getOutermostParentListRef, registerAsNestedChild: self._registerAsNestedChild, unregisterAsNestedChild: self._unregisterAsNestedChild }, children: cloneElement(_defaultRenderScrollComponent(obj9), obj13, items) };
      _defaultRenderScrollComponent = self.props.renderScrollComponent;
      cloneElement = closure_1_19.cloneElement;
      ({ cellKey: null, getScrollMetrics: self._getScrollMetrics, horizontal: closure_1_15.horizontalOrDefault(self.props.horizontal), getOutermostParentListRef: self._getOutermostParentListRef, registerAsNestedChild: self._registerAsNestedChild, unregisterAsNestedChild: self._unregisterAsNestedChild });
      if (!_defaultRenderScrollComponent) {
        _defaultRenderScrollComponent = self._defaultRenderScrollComponent;
      }
      obj13 = { ref: self._captureScrollRef };
      const jsx6Result = jsx6(VirtualizedListContextProvider, obj11);
      if (self.props.debug) {
        const items3 = [jsx6Result, ];
        const jsxs = React2.jsxs;
        const View3 = RN.View;
        items3[1] = self._renderDebugOverlay();
        return <View3 style={closure_1_26.debug}>{items3}</View3>;
      } else {
        return jsx6Result;
      }
    }
  };
  items[21] = entry21;
  const entry22 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(data) {
      const self = this;
      const props = this.props;
      const getItemLayout = props.getItemLayout;
      if (props.data !== data.data) {
        const _viewabilityTuples = self._viewabilityTuples;
        const item = _viewabilityTuples.forEach((viewabilityHelper) => {
          viewabilityHelper = viewabilityHelper.viewabilityHelper;
          viewabilityHelper.resetViewableIndices();
        });
      }
      const _hiPriInProgress = self._hiPriInProgress;
      const result = self._scheduleCellsToRenderUpdate();
      if (_hiPriInProgress) {
        self._hiPriInProgress = false;
      }
      if (getItemLayout != null) {
        const result1 = self._maybeCallOnEdgeReached();
      }
    }
  };
  items[22] = entry22;
  const entry23 = {
    key: "_computeBlankness",
    value: function _computeBlankness() {
      const _fillRateHelper = this._fillRateHelper;
      const blankness = _fillRateHelper.computeBlankness(this.props, this.state.cellsAroundViewport, this._scrollMetrics);
    }
  };
  items[23] = entry23;
  const entry24 = {
    key: "_triggerRemeasureForChildListsInCell",
    value: function _triggerRemeasureForChildListsInCell(defaultResult1) {
      const _nestedChildLists = this._nestedChildLists;
      _nestedChildLists.forEachInCell(defaultResult1, (measureLayoutRelativeToContainingList) => {
        const result = measureLayoutRelativeToContainingList.measureLayoutRelativeToContainingList();
      });
    }
  };
  items[24] = entry24;
  const entry25 = {
    key: "measureLayoutRelativeToContainingList",
    value: function measureLayoutRelativeToContainingList() {
      let _scrollRef;
      let context;
      const self = this;
      try {
        if (self._scrollRef) {
          ({ _scrollRef, context } = self);
          const measureLayout = _scrollRef.measureLayout;
          const outermostParentListRef = context.getOutermostParentListRef();
          measureLayout(outermostParentListRef.getScrollRef(), (x, y, width, height) => {
            let _convertParentScrollMetrics;
            let context;
            let size;
            const point = { x, y };
            self._offsetFromParentVirtualizedList = self._selectOffset(point);
            const _listMetrics = self._listMetrics;
            const obj = { layout: size, orientation: self._orientation() };
            size = { width, height };
            let result = _listMetrics.notifyListContentLayout(obj);
            ({ context, _convertParentScrollMetrics } = self);
            const result1 = _convertParentScrollMetrics(context.getScrollMetrics());
            const tmp3 = self._scrollMetrics.visibleLength !== result1.visibleLength || self._scrollMetrics.offset !== result1.offset;
            if (tmp3) {
              ({ visibleLength: self._scrollMetrics.visibleLength, offset: self._scrollMetrics.offset } = result1);
              const _nestedChildLists = self._nestedChildLists;
              const item = _nestedChildLists.forEach((measureLayoutRelativeToContainingList) => {
                const result = measureLayoutRelativeToContainingList.measureLayoutRelativeToContainingList();
              });
            }
          }, (arg0) => {
            console.warn("VirtualizedList: Encountered an error while measuring a list's offset from its containing VirtualizedList.");
          });
        }
      } catch (tmp2) {
        let tmp3 = globalThis;
        const _console = console;
        console.warn("measureLayoutRelativeToContainingList threw an error", tmp2.stack);
      }
    }
  };
  items[25] = entry25;
  const entry26 = {
    key: "_getFooterCellKey",
    value: function _getFooterCellKey() {
      return this._getCellKey() + "-footer";
    }
  };
  items[26] = entry26;
  const entry27 = {
    key: "_renderDebugOverlay",
    value: function _renderDebugOverlay() {
      let num;
      const self = this;
      const _listMetrics = this._listMetrics;
      const visibleLength = this._scrollMetrics.visibleLength;
      const result = visibleLength / (_listMetrics.getContentLength() || 1);
      VirtualizedList = result;
      const items = [];
      const props = self.props;
      _listMetrics.getContentLength() || 1;
      const itemCount = props.getItemCount(self.props.data);
      for (let num = 0; num < itemCount; num = num + 1) {
        let _listMetrics2 = self._listMetrics;
        let cellMetricsApprox = _listMetrics2.getCellMetricsApprox(num, self.props);
        if (cellMetricsApprox.isMounted) {
          let arr = items.push(cellMetricsApprox);
        }
      }
      const _listMetrics3 = self._listMetrics;
      const offset = _listMetrics3.getCellMetricsApprox(self.state.cellsAroundViewport.first, self.props).offset;
      const _listMetrics4 = self._listMetrics;
      const cellMetricsApprox1 = _listMetrics4.getCellMetricsApprox(self.state.cellsAroundViewport.last, self.props);
      const items1 = [closure_1_26.debugOverlayBase, closure_1_26.debugOverlay];
      const diff = cellMetricsApprox1.offset + cellMetricsApprox1.length - offset;
      const offset2 = self._scrollMetrics.offset;
      const visibleLength2 = self._scrollMetrics.visibleLength;
      const jsxs = React2.jsxs;
      const View = RN.View;
      const items2 = [
        items.map((item, index) => {
          const style = [closure_2_26.debugOverlayBase, closure_2_26.debugOverlayFrame, ];
          const obj = { top: item.offset * closure_0, height: item.length * closure_0 };
          style[2] = obj;
          return <RN.View key={"f" + arg1} style={style} />;
        }),
      ,

      ];
      const items3 = [closure_1_26.debugOverlayBase, closure_1_26.debugOverlayFrameLast, { top: offset * result, height: diff * result }];
      items2[1] = <RN.View style={items3} />;
      const items4 = [closure_1_26.debugOverlayBase, closure_1_26.debugOverlayFrameVis, { top: offset2 * result, height: visibleLength2 * result }];
      items2[2] = <RN.View style={items4} />;
      return <View style={items1}>{items2}</View>;
    }
  };
  items[27] = entry27;
  const entry28 = {
    key: "_selectLength",
    value: function _selectLength(width) {
      return react.horizontalOrDefault(this.props.horizontal) ? width.width : width.height;
    }
  };
  items[28] = entry28;
  const entry29 = {
    key: "_selectOffset",
    value: function _selectOffset(arg0) {
      let x;
      let y;
      ({ y, x } = arg0);
      if (this._orientation().horizontal) {
        y = x;
      }
      return y;
    }
  };
  items[29] = entry29;
  const entry30 = {
    key: "_orientation",
    value: function _orientation() {
      const obj = { horizontal: react.horizontalOrDefault(this.props.horizontal), rtl: RN.I18nManager.isRTL };
      return obj;
    }
  };
  items[30] = entry30;
  const entry31 = {
    key: "_maybeCallOnEdgeReached",
    value: function _maybeCallOnEdgeReached() {
      let data;
      let getItemCount;
      let offset;
      let onEndReached;
      let onEndReachedThreshold;
      let onStartReached;
      let onStartReachedThreshold;
      let visibleLength;
      const self = this;
      const props = this.props;
      ({ onStartReached, onStartReachedThreshold, onEndReached, onEndReachedThreshold } = props);
      const _listMetrics = this._listMetrics;
      ({ data, getItemCount } = props);
      if (_listMetrics.hasContentLength()) {
        if (self._scrollMetrics.visibleLength !== 0) {
          if (self.state.pendingScrollUpdateCount <= 0) {
            ({ visibleLength, offset } = self._scrollMetrics);
            const _listMetrics6 = self._listMetrics;
            let num2 = _listMetrics6.getContentLength() - visibleLength - offset;
            if (offset < 0.001) {
              offset = 0;
            }
            if (num2 < 0.001) {
              num2 = 0;
            }
            let num3 = 2;
            let num4 = 2;
            if (onStartReachedThreshold != null) {
              num4 = onStartReachedThreshold * visibleLength;
            }
            if (onEndReachedThreshold != null) {
              num3 = onEndReachedThreshold * visibleLength;
            }
            if (onEndReached) {
              if (self.state.cellsAroundViewport.last === getItemCount(data) - 1) {
                if (num2 <= num3) {
                  const _listMetrics2 = self._listMetrics;
                  if (_listMetrics2.getContentLength() !== self._sentEndForContentLength) {
                    const _listMetrics3 = self._listMetrics;
                    self._sentEndForContentLength = _listMetrics3.getContentLength();
                    const obj = { distanceFromEnd: num2 };
                    onEndReached(obj);
                  }
                }
              }
            }
            if (onStartReached != null) {
              if (self.state.cellsAroundViewport.first === 0) {
                if (offset <= num4) {
                  const _listMetrics4 = self._listMetrics;
                  if (_listMetrics4.getContentLength() !== self._sentStartForContentLength) {
                    const _listMetrics5 = self._listMetrics;
                    self._sentStartForContentLength = _listMetrics5.getContentLength();
                    const obj2 = { distanceFromStart: offset };
                    onStartReached(obj2);
                  }
                }
              }
            }
            if (offset > num4) {
              self._sentStartForContentLength = 0;
            }
            if (num2 > num3) {
              self._sentEndForContentLength = 0;
            }
          }
        }
      }
    }
  };
  items[31] = entry31;
  const entry32 = {
    key: "_maybeScrollToInitialScrollIndex",
    value: function _maybeScrollToInitialScrollIndex(width, height) {
      const self = this;
      if (width > 0) {
        if (height > 0) {
          if (self.props.initialScrollIndex != null) {
            if (self.props.initialScrollIndex > 0) {
              if (!self._hasTriggeredInitialScrollToIndex) {
                if (self.props.contentOffset == null) {
                  const props = self.props;
                  if (self.props.initialScrollIndex < props.getItemCount(self.props.data)) {
                    const scrollToIndex = self.scrollToIndex;
                    const obj2 = { animated: false, index: nullthrows.default(self.props.initialScrollIndex) };
                    scrollToIndex(obj2);
                  } else {
                    const obj = { animated: false };
                    self.scrollToEnd(obj);
                  }
                }
                self._hasTriggeredInitialScrollToIndex = true;
              }
            }
          }
        }
      }
    }
  };
  items[32] = entry32;
  const entry33 = {
    key: "unstable_onScroll",
    value: function unstable_onScroll(nativeEvent) {
      this._onScroll(nativeEvent);
    }
  };
  items[33] = entry33;
  const entry34 = {
    key: "_offsetFromScrollEvent",
    value: function _offsetFromScrollEvent(nativeEvent) {
      let contentOffset;
      let contentSize;
      let layoutMeasurement;
      const self = this;
      ({ contentOffset, contentSize, layoutMeasurement } = nativeEvent.nativeEvent);
      const _orientationResult = this._orientation();
      if (_orientationResult.horizontal) {
        if (_orientationResult.rtl) {
          const _selectLengthResult = self._selectLength(contentSize);
          const _selectOffsetResult = self._selectOffset(contentOffset);
          return _selectLengthResult - (_selectOffsetResult + self._selectLength(layoutMeasurement));
        }
      }
      return self._selectOffset(contentOffset);
    }
  };
  items[34] = entry34;
  const entry35 = {
    key: "_scheduleCellsToRenderUpdate",
    value: function _scheduleCellsToRenderUpdate() {
      const self = this;
      const _listMetrics = this._listMetrics;
      if (_listMetrics.getAverageCellLength() > 0) {
        if (self._shouldRenderWithPriority()) {
          if (!self._hiPriInProgress) {
            self._hiPriInProgress = true;
            if (self._updateCellsToRenderTimeoutID != null) {
              const _clearTimeout = clearTimeout;
              clearTimeout(self._updateCellsToRenderTimeoutID);
              self._updateCellsToRenderTimeoutID = null;
            }
            self._updateCellsToRender();
          }
        }
      }
      if (self._updateCellsToRenderTimeoutID == null) {
        let num = self.props.updateCellsBatchingPeriod;
        const _setTimeout = setTimeout;
        if (num == null) {
          num = 50;
        }
        self._updateCellsToRenderTimeoutID = _setTimeout(() => {
          self._updateCellsToRenderTimeoutID = null;
          self._updateCellsToRender();
        }, num);
      }
    }
  };
  items[35] = entry35;
  const entry36 = {
    key: "_shouldRenderWithPriority",
    value: function _shouldRenderWithPriority() {
      let first;
      let last;
      let offset;
      let velocity;
      let visibleLength;
      const self = this;
      ({ first, last } = this.state.cellsAroundViewport);
      ({ offset, visibleLength, velocity } = this._scrollMetrics);
      const props = this.props;
      const itemCount = props.getItemCount(this.props.data);
      const result = react.onStartReachedThresholdOrDefault(this.props.onStartReachedThreshold);
      let flag = false;
      const result1 = react.onEndReachedThresholdOrDefault(this.props.onEndReachedThreshold);
      if (first > 0) {
        const _listMetrics = self._listMetrics;
        const diff = offset - _listMetrics.getCellMetricsApprox(first, self.props).offset;
        let tmp5 = diff < 0;
        if (!tmp5) {
          tmp5 = velocity < -2 && diff < getScrollingThreshold(result, visibleLength);
          const tmp6 = velocity < -2 && diff < getScrollingThreshold(result, visibleLength);
        }
        flag = tmp5;
      }
      let tmp8 = flag;
      if (!tmp8) {
        tmp8 = flag;
        if (last >= 0) {
          tmp8 = flag;
          if (last < itemCount - 1) {
            const _listMetrics2 = self._listMetrics;
            const diff1 = _listMetrics2.getCellMetricsApprox(last, self.props).offset - (offset + visibleLength);
            let tmp10 = diff1 < 0;
            if (!tmp10) {
              tmp10 = velocity > 2 && diff1 < getScrollingThreshold(result1, visibleLength);
              const tmp11 = velocity > 2 && diff1 < getScrollingThreshold(result1, visibleLength);
            }
            tmp8 = tmp10;
          }
        }
      }
      return tmp8;
    }
  };
  items[36] = entry36;
  const entry37 = {
    key: "unstable_onScrollBeginDrag",
    value: function unstable_onScrollBeginDrag(arg0) {
      this._onScrollBeginDrag(arg0);
    }
  };
  items[37] = entry37;
  const entry38 = {
    key: "unstable_onScrollEndDrag",
    value: function unstable_onScrollEndDrag(arg0) {
      this._onScrollEndDrag(arg0);
    }
  };
  items[38] = entry38;
  const entry39 = {
    key: "unstable_onMomentumScrollBegin",
    value: function unstable_onMomentumScrollBegin(arg0) {
      const result = this._onMomentumScrollBegin(arg0);
    }
  };
  items[39] = entry39;
  const entry40 = {
    key: "unstable_onMomentumScrollEnd",
    value: function unstable_onMomentumScrollEnd(arg0) {
      this._onMomentumScrollEnd(arg0);
    }
  };
  items[40] = entry40;
  const entry41 = {
    key: "__getListMetrics",
    value: function __getListMetrics() {
      return this._listMetrics;
    }
  };
  items[41] = entry41;
  const entry42 = {
    key: "_updateViewableItems",
    value: function _updateViewableItems(props, cellsAroundViewport) {
      const self = this;
      let closure_1 = props;
      let closure_2 = cellsAroundViewport;
      if (this.state.pendingScrollUpdateCount <= 0) {
        const _viewabilityTuples = tmp._viewabilityTuples;
        const item = _viewabilityTuples.forEach((viewabilityHelper) => {
          viewabilityHelper = viewabilityHelper.viewabilityHelper;
          viewabilityHelper.onUpdate(closure_1, self._scrollMetrics.offset, self._scrollMetrics.visibleLength, self._listMetrics, self._createViewToken, viewabilityHelper.onViewableItemsChanged, closure_2);
        });
      }
    }
  };
  items[42] = entry42;
  const entry43 = {
    key: "_findItemIndexWithKey",
    value: function _findItemIndexWithKey(getItemCount, firstVisibleItemKey, index) {
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      if (index != null) {
        if (index >= 0) {
          if (index < itemCount) {
            if (VirtualizedList._getItemKey(getItemCount, index) === firstVisibleItemKey) {
              return index;
            }
          }
        }
      }
      let num2 = 0;
      if (0 < itemCount) {
        while (VirtualizedList._getItemKey(getItemCount, num2) !== firstVisibleItemKey) {
          num2 = num2 + 1;
        }
        return num2;
      }
      return null;
    }
  };
  let items1 = [entry43, , , , , , , ];
  const entry44 = {
    key: "_getItemKey",
    value: function _getItemKey(props, index) {
      return VirtualizedList._keyExtractor(props.getItem(props.data, index), index, props);
    }
  };
  items1[1] = entry44;
  const entry45 = {
    key: "_createRenderMask",
    value: function _createRenderMask(getItemCount, _initialRenderRegionResult, arg2) {
      let items1 = arg2;
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      let tmp2 = _initialRenderRegionResult.first >= 0;
      const _default = invariant.default;
      if (tmp2) {
        tmp2 = _initialRenderRegionResult.last >= _initialRenderRegionResult.first - 1;
      }
      if (tmp2) {
        tmp2 = _initialRenderRegionResult.last < itemCount;
      }
      _default(tmp2, "Invalid cells around viewport \"[" + _initialRenderRegionResult.first + ", " + _initialRenderRegionResult.last + "]\" was passed to VirtualizedList._createRenderMask");
      const cellRenderMask = new CellRenderMask.CellRenderMask(itemCount);
      if (itemCount > 0) {
        const items = [_initialRenderRegionResult];
        if (items1 == null) {
          items1 = [];
        }
        HermesBuiltin.arraySpread(items, items1, 1);
        for (const item10042 of items) {
          let addCellsResult = obj.addCells(item10042);
          continue;
        }
        if (getItemCount.initialScrollIndex == null) {
          cellRenderMask.addCells(VirtualizedList._initialRenderRegion(getItemCount));
        }
        const _Set = Set;
        const self = this;
        const self2 = this;
        const set = new Set(getItemCount.stickyHeaderIndices);
        const result = VirtualizedList._ensureClosestStickyHeader(getItemCount, set, obj, _initialRenderRegionResult.first);
      }
      return cellRenderMask;
    }
  };
  items1[2] = entry45;
  const entry46 = {
    key: "_initialRenderRegion",
    value: function _initialRenderRegion(getItemCount) {
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      let num = getItemCount.initialScrollIndex;
      const _Math = Math;
      const _Math2 = Math;
      const diff = itemCount - 1;
      const _Math3 = Math;
      if (num == null) {
        num = 0;
      }
      const maxResult = max(0, min(diff, floor(num)));
      const obj = { first: maxResult, last: Math.min(itemCount, maxResult + react.initialNumToRenderOrDefault(getItemCount.initialNumToRender)) - 1 };
      return obj;
    }
  };
  items1[3] = entry46;
  const entry47 = {
    key: "_ensureClosestStickyHeader",
    value: function _ensureClosestStickyHeader(ListHeaderComponent, set, cellRenderMask, arg3) {
      let num = 0;
      if (ListHeaderComponent.ListHeaderComponent) {
        num = 1;
      }
      let diff = arg3 - 1;
      if (diff >= 0) {
        while (!set.has(diff + num)) {
          diff = diff - 1;
        }
        const obj = { first: diff, last: diff };
        cellRenderMask.addCells(obj);
      }
    }
  };
  items1[4] = entry47;
  const entry48 = {
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(getItemCount, renderMask) {
      let sum;
      const itemCount = getItemCount.getItemCount(getItemCount.data);
      renderMask = renderMask.renderMask;
      if (itemCount === renderMask.numCells()) {
        return renderMask;
      } else {
        let tmp10;
        const firstVisibleItemKey = renderMask.firstVisibleItemKey;
        const maintainVisibleContentPosition = getItemCount.maintainVisibleContentPosition;
        let num;
        if (maintainVisibleContentPosition != null) {
          num = maintainVisibleContentPosition.minIndexForVisible;
        }
        if (num == null) {
          num = 0;
        }
        let _getItemKeyResult = null;
        if (getItemCount.getItemCount(getItemCount.data) > num) {
          _getItemKeyResult = VirtualizedList._getItemKey(getItemCount, num);
        }
        let tmp4 = null;
        if (getItemCount.maintainVisibleContentPosition != null) {
          tmp4 = null;
          if (firstVisibleItemKey != null) {
            tmp4 = null;
            if (_getItemKeyResult != null) {
              tmp4 = null;
              if (_getItemKeyResult !== firstVisibleItemKey) {
                const renderMask2 = renderMask.renderMask;
                const result = VirtualizedList._findItemIndexWithKey(getItemCount, firstVisibleItemKey, itemCount - renderMask2.numCells() + num);
                let diff = null;
                if (result != null) {
                  diff = result - num;
                }
                tmp4 = diff;
              }
            }
          }
        }
        const cellsAroundViewport = renderMask.cellsAroundViewport;
        const _constrainToItemCount = VirtualizedList._constrainToItemCount;
        if (tmp4 != null) {
          tmp10 = { first: cellsAroundViewport.first + tmp4, last: renderMask.cellsAroundViewport.last + tmp4 };
          const obj = { first: cellsAroundViewport.first + tmp4, last: renderMask.cellsAroundViewport.last + tmp4 };
        } else {
          tmp10 = cellsAroundViewport;
        }
        const result1 = _constrainToItemCount(tmp10, getItemCount);
        const pendingScrollUpdateCount = renderMask.pendingScrollUpdateCount;
        const obj2 = { cellsAroundViewport: result1, renderMask: VirtualizedList._createRenderMask(getItemCount, result1), firstVisibleItemKey: _getItemKeyResult, pendingScrollUpdateCount: sum };
        if (tmp4 != null) {
          sum = pendingScrollUpdateCount + 1;
        } else {
          sum = pendingScrollUpdateCount;
        }
        return obj2;
      }
    }
  };
  items1[5] = entry48;
  const entry49 = {
    key: "_constrainToItemCount",
    value: function _constrainToItemCount(cellsAroundViewport, getItemCount) {
      const diff = getItemCount.getItemCount(getItemCount.data) - 1;
      const obj = { first: module_370.default(0, cellsAroundViewport.first, Math.max(0, diff - react.maxToRenderPerBatchOrDefault(getItemCount.maxToRenderPerBatch))), last: Math.min(diff, cellsAroundViewport.last) };
      return obj;
    }
  };
  items1[6] = entry49;
  const entry50 = {
    key: "_keyExtractor",
    value: function _keyExtractor(value, index, props) {
      if (props.keyExtractor != null) {
        return props.keyExtractor(value, index);
      } else {
        const keyExtractorResult = elementsThatOverlapOffsets.keyExtractor(value, index);
        const _String = String;
        if (keyExtractorResult === String(index)) {
          c24 = true;
          if (value.type) {
            if (value.type.displayName) {
              displayName = value.type.displayName;
            }
          }
        }
        return keyExtractorResult;
      }
    }
  };
  items1[7] = entry50;
  return _createClass.default(VirtualizedList, items, items1);
})(module_376.default);
tmp7.contextType = VirtualizedListContextResetter.VirtualizedListContext;
let StyleSheet = react_native.StyleSheet;
let items = [{ scale: -1 }];
let items1 = [{ scaleX: -1 }];
const styles = StyleSheet.create({ verticallyInverted: { transform: items }, horizontallyInverted: { transform: items1 }, debug: { flex: 1 }, debugOverlayBase: { position: "absolute", top: 0, right: 0 }, debugOverlay: { bottom: 0, width: 20, borderColor: "blue", borderWidth: 1 }, debugOverlayFrame: { left: 0, backgroundColor: "orange" }, debugOverlayFrameLast: { left: 0, borderColor: "green", borderWidth: 2 }, debugOverlayFrameVis: { left: 0, borderColor: "red", borderWidth: 2 } });
let closure_27 = tmp7;

export default closure_27;
