// Module ID: 399
// Function ID: 5733
// Name: ScrollView
// Dependencies: [76, 8, 9, 14, 19, 400, 405, 321, 406, 144, 128, 81, 409, 78, 102, 410, 89, 411, 157, 112, 415, 416, 417, 418, 51, 382, 130, 114, 288]

// Module 399 (ScrollView)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod81 from "module_81" /* 81 */;
import get_Version from "get Version" /* 89 */;
import _mod102 from "module_102" /* 102 */;
import _mod128 from "module_128" /* 128 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod157 from "module_157" /* 157 */;
import _mod321 from "module_321" /* 321 */;
import memoizeOne2 from "memoizeOne" /* 382 */;
import _mod406 from "module_406" /* 406 */;
import _mod409 from "module_409" /* 409 */;
import _mod410 from "module_410" /* 410 */;
import _mod411 from "module_411" /* 411 */;
import _mod415 from "module_415" /* 415 */;
import _mod416 from "module_416" /* 416 */;
import _mod418 from "module_418" /* 418 */;
import module_400 from "module_400" /* 400 */;
import module_405 from "module_405" /* 405 */;
import "module_144";
import View from "View" /* 112 */;
import react_mod from "react" /* 417 */;
import react_mod2 from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let _self, cloneElement;

function createRefForwarder(arg0) {
  let closure_0 = arg0;
  const obj = {
    getForwardingRef: memoizeOne.default((arg0) => {
      closure_0 = arg0;
      return (nativeInstance) => {
        let tmp = null;
        if (nativeInstance != null) {
          tmp = closure_0(nativeInstance);
        }
        obj.nativeInstance = nativeInstance;
        obj.publicInstance = tmp;
        if (closure_0 != null) {
          if (typeof closure_0 === "function") {
            closure_0(tmp);
          } else {
            closure_0.current = tmp;
          }
        }
      };
    }),
    nativeInstance: null,
    publicInstance: null
  };
  return obj;
}
let closure_1 = ["experimental_endDraggingSensitivityMultiplier"];
let closure_2 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_321 = _interopDefault(_mod321);
const module_406 = _interopDefault(_mod406);
const module_128 = _interopDefault(_mod128);
const module_81 = _interopDefault(_mod81);
const module_409 = _interopDefault(_mod409);
const module_78 = _interopDefault(_mod78);
const module_102 = _interopDefault(_mod102);
const module_410 = _interopDefault(_mod410);
_interopDefault(get_Version);
const module_411 = _interopDefault(_mod411);
const module_157 = _interopDefault(_mod157);
const get_Version2 = _interopDefault(_mod415);
const renderElement = _interopDefault(_mod416);
let react = react_mod2;
_interopDefault(react);
const module_418 = _interopDefault(_mod418);
const invariant = _interopDefault(invariant2);
const memoizeOne = _interopDefault(memoizeOne2);
const nullthrows = _interopDefault(nullthrows2);
react = react_mod2;
react = _interopNamespace(react);
const tmp9 = ((Component) => {
  class ScrollView {
    constructor(arg0) {
      let defaultResult1;
      _classCallCheck.default(this, defaultResult1);
      const items = [arg0];
      defaultResult1 = _callSuper.default(this, defaultResult1, items);
      defaultResult1._scrollAnimatedValueAttachment = null;
      defaultResult1._stickyHeaderRefs = new Map();
      new Map();
      defaultResult1._headerLayoutYs = new Map();
      defaultResult1._keyboardMetrics = null;
      defaultResult1._additionalScrollOffset = 0;
      defaultResult1._isTouching = false;
      defaultResult1._lastMomentumScrollBeginTime = 0;
      defaultResult1._lastMomentumScrollEndTime = 0;
      defaultResult1._observedScrollSinceBecomingResponder = false;
      defaultResult1._becameResponderWhileAnimating = false;
      defaultResult1._preventNegativeScrollOffset = null;
      defaultResult1._animated = null;
      defaultResult1._subscriptionKeyboardWillShow = null;
      defaultResult1._subscriptionKeyboardWillHide = null;
      defaultResult1._subscriptionKeyboardDidShow = null;
      defaultResult1._subscriptionKeyboardDidHide = null;
      defaultResult1.state = { layoutHeight: null };
      defaultResult1.getScrollResponder = () => defaultResult1;
      defaultResult1.getScrollableNode = () => renderElement.findNodeHandle(defaultResult1.getNativeScrollRef());
      defaultResult1.getInnerViewNode = () => renderElement.findNodeHandle(defaultResult1._innerView.nativeInstance);
      defaultResult1.getInnerViewRef = () => defaultResult1._innerView.nativeInstance;
      defaultResult1.getNativeScrollRef = () => defaultResult1._scrollView.nativeInstance;
      defaultResult1.scrollTo = (num, arg1, arg2) => {
        let animated;
        let x;
        let y;
        if (typeof num === "number") {
          const _console = console;
          console.warn("`scrollTo(y, x, animated)` is deprecated. Use `scrollTo({x: 5, y: 5, animated: true})` instead.");
          x = arg1;
          y = num;
          animated = arg2;
        } else if (num) {
          ({ y, x, animated } = num);
        }
        const nativeScrollRef = defaultResult1.getNativeScrollRef();
        if (nativeScrollRef != null) {
          const scrollTo = _default.scrollTo;
          if (!x) {
            x = 0;
          }
          if (!y) {
            y = 0;
          }
          scrollTo(nativeScrollRef, x, y, animated !== false);
        }
      };
      defaultResult1.scrollToEnd = (animated) => {
        const tmp = animated && animated.animated;
        const nativeScrollRef = defaultResult1.getNativeScrollRef();
        if (nativeScrollRef != null) {
          const _default = renderElement.default;
          _default.scrollToEnd(nativeScrollRef, tmp !== false);
        }
      };
      defaultResult1.flashScrollIndicators = () => {
        const nativeScrollRef = defaultResult1.getNativeScrollRef();
        if (nativeScrollRef != null) {
          const _default = renderElement.default;
          const result = _default.flashScrollIndicators(nativeScrollRef);
        }
      };
      defaultResult1.scrollResponderScrollNativeHandleToKeyboard = (measureLayout, arg1, _preventNegativeScrollOffset) => {
        let num = arg1;
        const tmp = defaultResult1;
        if (!arg1) {
          num = 0;
        }
        tmp._additionalScrollOffset = num;
        defaultResult1._preventNegativeScrollOffset = _preventNegativeScrollOffset;
        if (defaultResult1._innerView.nativeInstance != null) {
          if (typeof measureLayout === "number") {
            module_128.default.measureLayout(measureLayout, nullthrows.default(renderElement.findNodeHandle(defaultResult1)), defaultResult1._textInputFocusError, defaultResult1._inputMeasureAndScrollToKeyboard);
          } else {
            measureLayout.measureLayout(defaultResult1._innerView.nativeInstance, defaultResult1._inputMeasureAndScrollToKeyboard, defaultResult1._textInputFocusError);
          }
        }
      };
      defaultResult1.scrollResponderZoomTo = (animated, arg1) => {
        invariant.default(false, "zoomToRect is not implemented");
        const tmp = animated;
        if ("animated" in animated) {
          defaultResult1._animated = animated.animated;
          delete tmp.animated;
        } else if (typeof arg1 !== "undefined") {
          const _console = console;
          console.warn("`scrollResponderZoomTo` `animated` argument is deprecated. Use `options.animated` instead");
        }
        const nativeScrollRef = defaultResult1.getNativeScrollRef();
        if (nativeScrollRef != null) {
          const _default = renderElement.default;
          _default.zoomToRect(nativeScrollRef, animated, arg1 !== false);
        }
      };
      defaultResult1._inputMeasureAndScrollToKeyboard = (arg0, arg1, arg2, arg3) => {
        let closure_0;
        closure_1 = arg3;
        const _default = module_102.default;
        const height = _default.get("window").height;
        function scrollTextInputIntoVisibleRect() {
          let screenY;
          if (closure_0._keyboardMetrics != null) {
            screenY = closure_0._keyboardMetrics.screenY;
          }
          const sum = closure_0 - screenY + closure_1 + closure_0._additionalScrollOffset;
          let bound = sum;
          if (closure_0._preventNegativeScrollOffset === true) {
            const _Math = Math;
            bound = Math.max(0, sum);
          }
          closure_0.scrollTo({ x: 0, y: bound, animated: true });
          closure_0._additionalScrollOffset = 0;
          closure_0._preventNegativeScrollOffset = false;
        }
        defaultResult1 = arg1;
        if (defaultResult1._keyboardMetrics == null) {
          const _setTimeout = setTimeout;
          const timerId = setTimeout(() => {
            scrollTextInputIntoVisibleRect();
          }, 0);
        } else {
          const result = scrollTextInputIntoVisibleRect();
        }
      };
      defaultResult1._handleScroll = (nativeEvent) => {
        defaultResult1._observedScrollSinceBecomingResponder = true;
        if (defaultResult1.props.onScroll) {
          const props = defaultResult1.props;
          props.onScroll(nativeEvent);
        }
      };
      defaultResult1._handleLayout = (nativeEvent) => {
        if (defaultResult1.props.invertStickyHeaders === true) {
          const obj = { layoutHeight: nativeEvent.nativeEvent.layout.height };
          defaultResult1.setState(obj);
        }
        if (defaultResult1.props.onLayout) {
          const props = defaultResult1.props;
          props.onLayout(nativeEvent);
        }
      };
      defaultResult1._handleContentOnLayout = (arg0) => {
        if (defaultResult1.props.onContentSizeChange) {
          const props = defaultResult1.props;
          props.onContentSizeChange(tmp, tmp2);
        }
      };
      new Map();
      defaultResult1._innerView = createRefForwarder((arg0) => arg0);
      defaultResult1._scrollView = createRefForwarder((defaultResult) => {
        const obj = { getScrollResponder: defaultResult1.getScrollResponder, getScrollableNode: defaultResult1.getScrollableNode, getInnerViewNode: defaultResult1.getInnerViewNode, getInnerViewRef: defaultResult1.getInnerViewRef, getNativeScrollRef: defaultResult1.getNativeScrollRef, scrollTo: defaultResult1.scrollTo, scrollToEnd: defaultResult1.scrollToEnd, flashScrollIndicators: defaultResult1.flashScrollIndicators, scrollResponderZoomTo: defaultResult1.scrollResponderZoomTo, scrollResponderScrollNativeHandleToKeyboard: defaultResult1.scrollResponderScrollNativeHandleToKeyboard };
        return Object.assign(defaultResult, obj);
      });
      defaultResult1.scrollResponderKeyboardWillShow = (endCoordinates) => {
        defaultResult1._keyboardMetrics = endCoordinates.endCoordinates;
        if (defaultResult1.props.onKeyboardWillShow) {
          const props = defaultResult1.props;
          props.onKeyboardWillShow(endCoordinates);
        }
      };
      defaultResult1.scrollResponderKeyboardWillHide = (arg0) => {
        defaultResult1._keyboardMetrics = null;
        if (defaultResult1.props.onKeyboardWillHide) {
          const props = defaultResult1.props;
          props.onKeyboardWillHide(arg0);
        }
      };
      defaultResult1.scrollResponderKeyboardDidShow = (endCoordinates) => {
        defaultResult1._keyboardMetrics = endCoordinates.endCoordinates;
        if (defaultResult1.props.onKeyboardDidShow) {
          const props = defaultResult1.props;
          props.onKeyboardDidShow(endCoordinates);
        }
      };
      defaultResult1.scrollResponderKeyboardDidHide = (arg0) => {
        defaultResult1._keyboardMetrics = null;
        if (defaultResult1.props.onKeyboardDidHide) {
          const props = defaultResult1.props;
          props.onKeyboardDidHide(arg0);
        }
      };
      defaultResult1._handleMomentumScrollBegin = (arg0) => {
        const _performance = ScrollView.performance;
        defaultResult1._lastMomentumScrollBeginTime = _performance.now();
        if (defaultResult1.props.onMomentumScrollBegin) {
          const props = defaultResult1.props;
          const result = props.onMomentumScrollBegin(arg0);
        }
      };
      defaultResult1._handleMomentumScrollEnd = (arg0) => {
        const _default = module_406.default;
        _default.endScroll();
        const _performance = ScrollView.performance;
        defaultResult1._lastMomentumScrollEndTime = _performance.now();
        if (defaultResult1.props.onMomentumScrollEnd) {
          const props = defaultResult1.props;
          props.onMomentumScrollEnd(arg0);
        }
      };
      defaultResult1._handleScrollBeginDrag = (arg0) => {
        const _default = module_406.default;
        _default.beginScroll();
        if (defaultResult1.props.keyboardDismissMode === "on-drag") {
          module_410.default();
        }
        if (defaultResult1.props.onScrollBeginDrag) {
          const props = defaultResult1.props;
          props.onScrollBeginDrag(arg0);
        }
      };
      defaultResult1._handleScrollEndDrag = (nativeEvent) => {
        const velocity = nativeEvent.nativeEvent.velocity;
        if (!defaultResult1._isAnimating()) {
          if (!velocity) {
            const _default = module_406.default;
            _default.endScroll();
          }
        }
        if (defaultResult1.props.onScrollEndDrag) {
          const props = defaultResult1.props;
          props.onScrollEndDrag(nativeEvent);
        }
      };
      defaultResult1._isAnimating = () => {
        const _performance = ScrollView.performance;
        const tmp = _performance.now() - defaultResult1._lastMomentumScrollEndTime < 16 || defaultResult1._lastMomentumScrollEndTime < defaultResult1._lastMomentumScrollBeginTime;
        return tmp;
      };
      defaultResult1._handleResponderGrant = (arg0) => {
        defaultResult1._observedScrollSinceBecomingResponder = false;
        if (defaultResult1.props.onResponderGrant) {
          const props = defaultResult1.props;
          props.onResponderGrant(arg0);
        }
        defaultResult1._becameResponderWhileAnimating = defaultResult1._isAnimating();
      };
      defaultResult1._handleResponderReject = () => {

      };
      defaultResult1._handleResponderRelease = (nativeEvent) => {
        defaultResult1._isTouching = nativeEvent.nativeEvent.touches.length !== 0;
        if (defaultResult1.props.onResponderRelease) {
          const props = defaultResult1.props;
          props.onResponderRelease(nativeEvent);
        }
        if (typeof nativeEvent.target !== "number") {
          const _default2 = module_157.default;
          const result = _default2.currentlyFocusedInput();
          if (result != null) {
            if (defaultResult1.props.keyboardShouldPersistTaps !== true) {
              if (defaultResult1.props.keyboardShouldPersistTaps !== "always") {
                if (defaultResult1._keyboardIsDismissible()) {
                  if (nativeEvent.target !== result) {
                    if (!defaultResult1._observedScrollSinceBecomingResponder) {
                      if (!defaultResult1._becameResponderWhileAnimating) {
                        const _default = module_157.default;
                        _default.blurTextInput(result);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      };
      defaultResult1._handleResponderTerminationRequest = () => !defaultResult1._observedScrollSinceBecomingResponder;
      defaultResult1._handleScrollShouldSetResponder = () => {
        if (defaultResult1.props.disableScrollViewPanResponder === true) {
          return false;
        } else {
          return defaultResult1._isTouching;
        }
      };
      defaultResult1._handleStartShouldSetResponder = (target) => {
        if (defaultResult1.props.disableScrollViewPanResponder === true) {
          return false;
        } else {
          if (defaultResult1.props.keyboardShouldPersistTaps === "handled") {
            if (defaultResult1._keyboardIsDismissible()) {
              if (target.target !== tmp2) {
                return true;
              }
            }
          }
          return false;
        }
      };
      defaultResult1._handleStartShouldSetResponderCapture = (target) => {
        if (defaultResult1._isAnimating()) {
          return true;
        } else if (defaultResult1.props.disableScrollViewPanResponder === true) {
          return false;
        } else {
          const keyboardShouldPersistTaps = defaultResult1.props.keyboardShouldPersistTaps;
          const tmp2 = !keyboardShouldPersistTaps || keyboardShouldPersistTaps === "never";
          if (typeof target.target === "number") {
            return false;
          } else if (defaultResult1._softKeyboardIsDetached()) {
            return false;
          } else {
            if (tmp2) {
              if (defaultResult1._keyboardIsDismissible()) {
                if (target.target != null) {
                  const _default = module_157.default;
                  if (!_default.isTextInput(target.target)) {
                    return true;
                  }
                }
              }
            }
            return false;
          }
        }
      };
      defaultResult1._keyboardIsDismissible = () => {
        const _default = module_157.default;
        const result = _default.currentlyFocusedInput();
        let isTextInputResult = result != null;
        if (isTextInputResult) {
          const _default2 = module_157.default;
          isTextInputResult = _default2.isTextInput(result);
        }
        const result1 = defaultResult1._keyboardMetrics != null || defaultResult1._keyboardEventsAreUnreliable();
        if (isTextInputResult) {
          isTextInputResult = result1;
        }
        return isTextInputResult;
      };
      defaultResult1._softKeyboardIsDetached = () => defaultResult1._keyboardMetrics != null && defaultResult1._keyboardMetrics.height === 0;
      defaultResult1._keyboardEventsAreUnreliable = () => closure_2_19.default.Version < 30;
      defaultResult1._handleTouchEnd = (nativeEvent) => {
        defaultResult1._isTouching = nativeEvent.nativeEvent.touches.length !== 0;
        const keyboardShouldPersistTaps = defaultResult1.props.keyboardShouldPersistTaps;
        const _default = module_157.default;
        const tmp = !keyboardShouldPersistTaps || keyboardShouldPersistTaps === "never";
        const result = _default.currentlyFocusedInput();
        if (result != null) {
          if (nativeEvent.target !== result) {
            if (defaultResult1._softKeyboardIsDetached()) {
              if (defaultResult1._keyboardIsDismissible()) {
                if (tmp) {
                  const _default2 = module_157.default;
                  _default2.blurTextInput(result);
                }
              }
            }
          }
        }
        if (defaultResult1.props.onTouchEnd) {
          const props = defaultResult1.props;
          props.onTouchEnd(nativeEvent);
        }
      };
      defaultResult1._handleTouchCancel = (arg0) => {
        defaultResult1._isTouching = false;
        if (defaultResult1.props.onTouchCancel) {
          const props = defaultResult1.props;
          props.onTouchCancel(arg0);
        }
      };
      defaultResult1._handleTouchStart = (arg0) => {
        defaultResult1._isTouching = true;
        if (defaultResult1.props.onTouchStart) {
          const props = defaultResult1.props;
          props.onTouchStart(arg0);
        }
      };
      defaultResult1._handleTouchMove = (arg0) => {
        if (defaultResult1.props.onTouchMove) {
          const props = defaultResult1.props;
          props.onTouchMove(arg0);
        }
      };
      const Value = module_321.default.Value;
      const contentOffset = defaultResult1.props.contentOffset;
      let num;
      if (contentOffset != null) {
        num = contentOffset.y;
      }
      if (num == null) {
        num = 0;
      }
      const value = new Value(num);
      defaultResult1._scrollAnimatedValue = value;
      const _scrollAnimatedValue = defaultResult1._scrollAnimatedValue;
      const contentInset = defaultResult1.props.contentInset;
      let num2;
      const setOffset = _scrollAnimatedValue.setOffset;
      if (contentInset != null) {
        num2 = contentInset.top;
      }
      if (num2 == null) {
        num2 = 0;
      }
      setOffset(num2);
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(ScrollView, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const self = this;
      if (typeof this.props.keyboardShouldPersistTaps === "boolean") {
        let str = "false";
        const _console = console;
        if (self.props.keyboardShouldPersistTaps === true) {
          str = "true";
        }
        const _HermesInternal = HermesInternal;
        let str4 = "never";
        const combined = "'keyboardShouldPersistTaps={" + str + "}' is deprecated. ";
        if (self.props.keyboardShouldPersistTaps) {
          str4 = "always";
        }
        const _HermesInternal2 = HermesInternal;
        warn(combined + "Use 'keyboardShouldPersistTaps=\"" + str4 + "\"' instead");
      }
      const _default = module_411.default;
      self._keyboardMetrics = _default.metrics();
      self._additionalScrollOffset = 0;
      const _default2 = module_411.default;
      self._subscriptionKeyboardWillShow = _default2.addListener("keyboardWillShow", self.scrollResponderKeyboardWillShow);
      const _default3 = module_411.default;
      self._subscriptionKeyboardWillHide = _default3.addListener("keyboardWillHide", self.scrollResponderKeyboardWillHide);
      const _default4 = module_411.default;
      self._subscriptionKeyboardDidShow = _default4.addListener("keyboardDidShow", self.scrollResponderKeyboardDidShow);
      const _default5 = module_411.default;
      self._subscriptionKeyboardDidHide = _default5.addListener("keyboardDidHide", self.scrollResponderKeyboardDidHide);
      const result = self._updateAnimatedNodeAttachment();
    }
  };
  let items = [entry, , , , , , , , ];
  const entry1 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(contentInset) {
      const self = this;
      let num = 0;
      if (contentInset.contentInset) {
        num = contentInset.contentInset.top;
      }
      let num2 = 0;
      if (self.props.contentInset) {
        num2 = self.props.contentInset.top;
      }
      if (num !== num2) {
        const _scrollAnimatedValue = self._scrollAnimatedValue;
        const setOffset = _scrollAnimatedValue.setOffset;
        if (!num2) {
          num2 = 0;
        }
        setOffset(num2);
      }
      const result = self._updateAnimatedNodeAttachment();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const self = this;
      if (this._subscriptionKeyboardWillShow != null) {
        const _subscriptionKeyboardWillShow = self._subscriptionKeyboardWillShow;
        _subscriptionKeyboardWillShow.remove();
      }
      if (self._subscriptionKeyboardWillHide != null) {
        const _subscriptionKeyboardWillHide = self._subscriptionKeyboardWillHide;
        _subscriptionKeyboardWillHide.remove();
      }
      if (self._subscriptionKeyboardDidShow != null) {
        const _subscriptionKeyboardDidShow = self._subscriptionKeyboardDidShow;
        _subscriptionKeyboardDidShow.remove();
      }
      if (self._subscriptionKeyboardDidHide != null) {
        const _subscriptionKeyboardDidHide = self._subscriptionKeyboardDidHide;
        _subscriptionKeyboardDidHide.remove();
      }
      if (self._scrollAnimatedValueAttachment) {
        const _scrollAnimatedValueAttachment = self._scrollAnimatedValueAttachment;
        _scrollAnimatedValueAttachment.detach();
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_textInputFocusError",
    value: function _textInputFocusError() {
      console.warn("Error measuring text field.");
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_getKeyForIndex",
    value: function _getKeyForIndex(key, toArrayResult) {
      return toArrayResult[key] && toArrayResult[key].key;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_updateAnimatedNodeAttachment",
    value: function _updateAnimatedNodeAttachment() {
      let obj2;
      let obj3;
      const self = this;
      if (this._scrollAnimatedValueAttachment) {
        const _scrollAnimatedValueAttachment = self._scrollAnimatedValueAttachment;
        _scrollAnimatedValueAttachment.detach();
      }
      if (self.props.stickyHeaderIndices) {
        if (self.props.stickyHeaderIndices.length > 0) {
          const obj = { nativeEvent: obj2 };
          obj2 = { contentOffset: obj3 };
          const items = [obj];
          const _default = module_321.default;
          obj3 = { y: self._scrollAnimatedValue };
          self._scrollAnimatedValueAttachment = _default.attachNativeEvent(self.getNativeScrollRef(), "onScroll", items);
        }
      }
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "_setStickyHeaderRef",
    value: function _setStickyHeaderRef(key, arg1) {
      const _stickyHeaderRefs = this._stickyHeaderRefs;
      if (arg1) {
        const result = _stickyHeaderRefs.set(key, arg1);
      } else {
        _stickyHeaderRefs.delete(key);
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "_onStickyHeaderLayout",
    value: function _onStickyHeaderLayout(key, nativeEvent, key2) {
      const self = this;
      const stickyHeaderIndices = this.props.stickyHeaderIndices;
      if (stickyHeaderIndices) {
        const Children = React.Children;
        const toArrayResult = Children.toArray(self.props.children);
        if (key === self._getKeyForIndex(key, toArrayResult)) {
          const y = nativeEvent.nativeEvent.layout.y;
          const _headerLayoutYs = self._headerLayoutYs;
          const result = _headerLayoutYs.set(key, y);
          const tmp7 = stickyHeaderIndices[stickyHeaderIndices.indexOf(stickyHeaderIndices, key) - 1];
          if (tmp7 != null) {
            const _stickyHeaderRefs = self._stickyHeaderRefs;
            const value = _stickyHeaderRefs.get(self._getKeyForIndex(tmp7, toArrayResult));
            const tmp3 = value && value.setNextHeaderY;
            if (tmp3) {
              value.setNextHeaderY(y);
            }
          }
        }
      }
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "render",
    value: function render() {
      let VScrollViewNativeComponent;
      let _default2;
      let alwaysBounceVertical;
      let flag2;
      let horizontal;
      const self = this;
      if (this.props.horizontal === true) {
        let tmp3 = module_400;
        VScrollViewNativeComponent = module_400.HScrollViewNativeComponent;
      } else {
        VScrollViewNativeComponent = module_405.VScrollViewNativeComponent;
      }
      if (this.props.horizontal === true) {
        let VScrollContentViewNativeComponent = module_400.HScrollContentViewNativeComponent;
      } else {
        VScrollContentViewNativeComponent = module_405.VScrollContentViewNativeComponent;
      }
      let contentContainerHorizontal = tmp;
      if (contentContainerHorizontal) {
        contentContainerHorizontal = closure_1_34.contentContainerHorizontal;
      }
      const items = [contentContainerHorizontal, self.props.contentContainerStyle];
      let tmp7 = null;
      if (self.props.onContentSizeChange != null) {
        tmp7 = { onLayout: self._handleContentOnLayout };
        const obj = { onLayout: self._handleContentOnLayout };
      }
      const stickyHeaderIndices = self.props.stickyHeaderIndices;
      const children = self.props.children;
      const Children = React.Children;
      const toArrayResult = Children.toArray(children);
      let mapped = toArrayResult;
      let tmp8 = toArrayResult;
      if (stickyHeaderIndices != null) {
        let num = 0;
        tmp8 = toArrayResult;
        if (stickyHeaderIndices.length > 0) {
          mapped = toArrayResult.map((key, index) => {
            _self = index;
            let num = -1;
            if (key) {
              num = key.indexOf(index);
            }
            if (num > -1) {
              key = key.key;
              let _default = _self.props.StickyHeaderComponent;
              const tmp3 = key[num + 1];
              if (!_default) {
                _default = module_418.default;
              }
              const _headerLayoutYs = _self._headerLayoutYs;
              const jsx = React2.jsx;
              return <_default key={key} ref={function ref(arg0) {
                return index._setStickyHeaderRef(key, arg0);
              }} nextHeaderLayoutY={_headerLayoutYs.get(_self._getKeyForIndex(tmp3, mapped))} onLayout={function onLayout(nativeEvent) {
                return index._onStickyHeaderLayout(index, nativeEvent, key);
              }} scrollAnimatedValue={_self._scrollAnimatedValue} inverted={_self.props.invertStickyHeaders} hiddenOnScroll={_self.props.stickyHeaderHiddenOnScroll} scrollViewHeight={_self.state.layoutHeight}>{arg0}</_default>;
            } else {
              return key;
            }
          });
          tmp8 = mapped;
        }
      }
      const jsxResult = React2.jsx(react.default.Provider, { value: this.props.horizontal === true ? tmp10.HORIZONTAL : tmp10.VERTICAL, children: tmp8 });
      mapped = jsxResult;
      let isArray = Array.isArray(stickyHeaderIndices);
      if (isArray) {
        isArray = stickyHeaderIndices.length > 0;
      }
      const obj3 = {};
      let jsx = React2.jsx;
      const tmp13 = self.props.maintainVisibleContentPosition != null || self.props.snapToAlignment != null;
      const merged = Object.assign(tmp7);
      const _innerView = self._innerView;
      obj3["ref"] = _innerView.getForwardingRef(self.props.innerViewRef);
      obj3["style"] = items;
      let flag = false;
      if (!isArray) {
        flag = self.props.removeClippedSubviews;
      }
      obj3["removeClippedSubviews"] = flag;
      obj3["collapsable"] = false;
      obj3["collapsableChildren"] = !tmp13;
      obj3["children"] = jsxResult;
      const jsxResult1 = <VScrollContentViewNativeComponent />;
      if (self.props.alwaysBounceHorizontal !== undefined) {
        horizontal = self.props.alwaysBounceHorizontal;
      } else {
        horizontal = self.props.horizontal;
      }
      if (self.props.alwaysBounceVertical !== undefined) {
        alwaysBounceVertical = self.props.alwaysBounceVertical;
      } else {
        alwaysBounceVertical = !self.props.horizontal;
      }
      const tmp17 = this.props.horizontal === true ? closure_1_34.baseHorizontal : closure_1_34.baseVertical;
      const props = self.props;
      const experimental_endDraggingSensitivityMultiplier = props.experimental_endDraggingSensitivityMultiplier;
      const obj4 = {};
      const merged1 = Object.assign(_objectWithoutProperties.default(props, closure_1_1));
      obj4["alwaysBounceHorizontal"] = horizontal;
      obj4["alwaysBounceVertical"] = alwaysBounceVertical;
      let _default = module_78.default;
      obj4["style"] = _default.compose(tmp17, self.props.style);
      obj4["onContentSizeChange"] = null;
      obj4["onLayout"] = self._handleLayout;
      obj4["onMomentumScrollBegin"] = self._handleMomentumScrollBegin;
      obj4["onMomentumScrollEnd"] = self._handleMomentumScrollEnd;
      obj4["onResponderGrant"] = self._handleResponderGrant;
      obj4["onResponderReject"] = self._handleResponderReject;
      obj4["onResponderRelease"] = self._handleResponderRelease;
      obj4["onResponderTerminationRequest"] = self._handleResponderTerminationRequest;
      obj4["onScrollBeginDrag"] = self._handleScrollBeginDrag;
      obj4["onScrollEndDrag"] = self._handleScrollEndDrag;
      obj4["onScrollShouldSetResponder"] = self._handleScrollShouldSetResponder;
      obj4["onStartShouldSetResponder"] = self._handleStartShouldSetResponder;
      obj4["onStartShouldSetResponderCapture"] = self._handleStartShouldSetResponderCapture;
      obj4["onTouchEnd"] = self._handleTouchEnd;
      obj4["onTouchMove"] = self._handleTouchMove;
      obj4["onTouchStart"] = self._handleTouchStart;
      obj4["onTouchCancel"] = self._handleTouchCancel;
      obj4["onScroll"] = self._handleScroll;
      obj4["endDraggingSensitivityMultiplier"] = experimental_endDraggingSensitivityMultiplier;
      let num3 = 1;
      if (!isArray) {
        num3 = self.props.scrollEventThrottle;
      }
      obj4["scrollEventThrottle"] = num3;
      if (self.props.onMomentumScrollBegin) {
        flag2 = true;
      } else {
        flag2 = false;
      }
      obj4["sendMomentumEvents"] = flag2;
      obj4["snapToStart"] = self.props.snapToStart !== false;
      obj4["snapToEnd"] = self.props.snapToEnd !== false;
      const tmp19 = self.props.pagingEnabled === true || self.props.snapToInterval != null || self.props.snapToOffsets != null;
      obj4["pagingEnabled"] = tmp19;
      const decelerationRate = self.props.decelerationRate;
      if (decelerationRate != null) {
        obj4.decelerationRate = closure_1_22.default(decelerationRate);
      }
      const refreshControl = self.props.refreshControl;
      const _scrollView = self._scrollView;
      const forwardingRef = _scrollView.getForwardingRef(self.props.scrollViewRef);
      if (refreshControl != null) {
        const defaultResult = module_409.default(module_81.default(obj4.style));
        const inner = defaultResult.inner;
        cloneElement = cloneElement.cloneElement;
        const obj5 = { style: _default2.compose(tmp17, defaultResult.outer) };
        const obj6 = {};
        const jsx3 = React2.jsx;
        _default2 = module_78.default;
        const merged2 = Object.assign(obj4);
        const _default3 = module_78.default;
        obj6["style"] = _default3.compose(tmp17, inner);
        obj6["ref"] = forwardingRef;
        obj6["children"] = jsxResult1;
        return cloneElement(refreshControl, obj5, jsx3(VScrollViewNativeComponent, obj6));
      } else {
        const obj7 = {};
        const jsx2 = React2.jsx;
        const merged3 = Object.assign(obj4);
        obj7["ref"] = forwardingRef;
        obj7["children"] = jsxResult1;
        return jsx2(VScrollViewNativeComponent, obj7);
      }
    }
  };
  items[8] = entry8;
  return _createClass.default(ScrollView, items);
})(react.Component);
let closure_33 = tmp9;
tmp9.Context = react.default;
let _default = module_78.default;
let closure_34 = _default.create({ baseVertical: { flexGrow: 1, flexShrink: 1, flexDirection: "column", overflow: "scroll" }, baseHorizontal: { flexGrow: 1, flexShrink: 1, flexDirection: "row", overflow: "scroll" }, contentContainerHorizontal: { flexDirection: "row" } });
class Wrapper {
  constructor(ref) {
    let jsx2Result;
    const defaultResult = _objectWithoutProperties.default(ref, closure_2);
    if (ref.ref == null) {
      const jsx2 = Fragment.jsx;
      const obj2 = {};
      const merged = Object.assign(defaultResult);
      jsx2Result = jsx2(closure_33, obj2);
    } else {
      const jsx = Fragment.jsx;
      const obj = {};
      const merged1 = Object.assign(defaultResult);
      obj["scrollViewRef"] = ref.ref;
      jsx2Result = <closure_33 />;
    }
    return jsx2Result;
  }
}
Wrapper.displayName = "ScrollView";
Wrapper.Context = react.default;

export default Wrapper;
