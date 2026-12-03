// Module ID: 466
// Function ID: 6313
// Name: TouchableHighlight
// Dependencies: [76, 8, 9, 14, 19, 112, 309, 306, 78, 89, 114, 288]

// Module 466 (TouchableHighlight)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import get_Version from "get Version" /* 89 */;
import View2 from "View" /* 112 */;
import _mod309 from "module_309" /* 309 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let cloneElement;

let closure_0 = ["onBlur", "onFocus"];
let closure_1 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const View = _interopDefault(View2);
const module_309 = _interopDefault(_mod309);
const module_78 = _interopDefault(_mod78);
const get_Version2 = _interopDefault(get_Version);
let react = react_mod;
react = _interopNamespace(react);
let closure_14 = ((Component) => {
  class TouchableHighlightImpl {
    constructor() {
      let _createExtraStylesResult;
      let num;
      _classCallCheck.default(this, TouchableHighlightImpl);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, TouchableHighlightImpl, items);
      defaultResult1._isMounted = false;
      const obj = { pressability: new module_309.default(defaultResult1._createPressabilityConfig()), extraStyles: _createExtraStylesResult };
      _createExtraStylesResult = null;
      new module_309.default(defaultResult1._createPressabilityConfig());
      if (defaultResult1.props.testOnly_pressed === true) {
        _createExtraStylesResult = defaultResult1._createExtraStyles();
      }
      defaultResult1.state = obj;
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(TouchableHighlightImpl, Component);
  const entry = {
    key: "_createPressabilityConfig",
    value: function _createPressabilityConfig() {
      let disabled;
      const self = this;
      const obj = {
        cancelable: !this.props.rejectResponderTermination,
        disabled,
        hitSlop: self.props.hitSlop,
        delayLongPress: self.props.delayLongPress,
        delayPressIn: self.props.delayPressIn,
        delayPressOut: self.props.delayPressOut,
        minPressDuration: 0,
        pressRectOffset: self.props.pressRetentionOffset,
        android_disableSound: self.props.touchSoundDisabled,
        onBlur(arg0) {
          if (closure_2_10.default.isTV) {
            self._hideUnderlay();
          }
          if (self.props.onBlur != null) {
            const props = self.props;
            props.onBlur(arg0);
          }
        },
        onFocus(arg0) {
          if (closure_2_10.default.isTV) {
            self._showUnderlay();
          }
          if (self.props.onFocus != null) {
            const props = self.props;
            props.onFocus(arg0);
          }
        },
        onLongPress: self.props.onLongPress,
        onPress(arg0) {
          if (self._hideTimeout != null) {
            const _clearTimeout = clearTimeout;
            clearTimeout(self._hideTimeout);
          }
          if (!closure_2_10.default.isTV) {
            self._showUnderlay();
            let num = self.props.delayPressOut;
            const _setTimeout = setTimeout;
            const tmp4 = self;
            if (num == null) {
              num = 0;
            }
            tmp4._hideTimeout = _setTimeout(() => {
              self._hideUnderlay();
            }, num);
          }
          if (self.props.onPress != null) {
            const props = self.props;
            props.onPress(arg0);
          }
        },
        onPressIn(arg0) {
          if (self._hideTimeout != null) {
            const _clearTimeout = clearTimeout;
            clearTimeout(self._hideTimeout);
            self._hideTimeout = null;
          }
          self._showUnderlay();
          if (self.props.onPressIn != null) {
            const props = self.props;
            props.onPressIn(arg0);
          }
        },
        onPressOut(arg0) {
          if (self._hideTimeout == null) {
            self._hideUnderlay();
          }
          if (self.props.onPressOut != null) {
            const props = self.props;
            props.onPressOut(arg0);
          }
        }
      };
      if (this.props.disabled != null) {
        disabled = self.props.disabled;
      } else {
        const accessibilityState = self.props.accessibilityState;
        if (accessibilityState != null) {
          disabled = accessibilityState.disabled;
        }
      }
      return obj;
    }
  };
  let items = [entry, , , , , , , , ];
  const entry1 = {
    key: "_createExtraStyles",
    value: function _createExtraStyles() {
      let num;
      let obj2;
      let obj3;
      let str;
      const self = this;
      const obj = { child: obj2, underlay: obj3 };
      obj2 = { opacity: num };
      num = this.props.activeOpacity;
      if (num == null) {
        num = 0.85;
      }
      obj3 = { backgroundColor: str };
      str = "black";
      if (self.props.underlayColor !== undefined) {
        str = self.props.underlayColor;
      }
      return obj;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "_showUnderlay",
    value: function _showUnderlay() {
      const self = this;
      if (this._isMounted) {
        if (self._hasPressHandler()) {
          const setState = self.setState;
          const obj = { extraStyles: self._createExtraStyles() };
          setState(obj);
          if (self.props.onShowUnderlay != null) {
            const props = self.props;
            props.onShowUnderlay();
          }
        }
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_hideUnderlay",
    value: function _hideUnderlay() {
      const self = this;
      if (this._hideTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._hideTimeout);
        self._hideTimeout = null;
      }
      if (self.props.testOnly_pressed !== true) {
        if (self._hasPressHandler()) {
          const obj = { extraStyles: null };
          self.setState(obj);
          if (self.props.onHideUnderlay != null) {
            const props = self.props;
            props.onHideUnderlay();
          }
        }
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_hasPressHandler",
    value: function _hasPressHandler() {
      const self = this;
      return this.props.onPress != null || self.props.onPressIn != null || self.props.onPressOut != null || self.props.onLongPress != null;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "render",
    value: function render() {
      let accessibilityElementsHidden;
      let accessibilityState;
      let accessibilityViewIsModal;
      let child;
      let compose;
      let compose2;
      let nativeID;
      let onBlur;
      let onFocus;
      let prop;
      let prop1;
      let prop2;
      let prop3;
      let str3;
      let style;
      let style2;
      let underlay;
      const self = this;
      const Children = React.Children;
      const onlyResult = Children.only(this.props.children);
      const pressability = this.state.pressability;
      const eventHandlers = pressability.getEventHandlers();
      ({ onBlur, onFocus } = eventHandlers);
      const defaultResult = _objectWithoutProperties.default(eventHandlers, TouchableHighlightImpl);
      if (this.props.disabled != null) {
        const obj = {};
        const merged = Object.assign(self.props.accessibilityState);
        obj["disabled"] = self.props.disabled;
        accessibilityState = obj;
      } else {
        accessibilityState = self.props.accessibilityState;
      }
      const obj2 = { max: prop, min: prop1, now: prop2, text: prop3 };
      prop = self.props["aria-valuemax"];
      if (prop == null) {
        const accessibilityValue = self.props.accessibilityValue;
        let max;
        if (accessibilityValue != null) {
          max = accessibilityValue.max;
        }
        prop = max;
      }
      prop1 = self.props["aria-valuemin"];
      if (prop1 == null) {
        const accessibilityValue2 = self.props.accessibilityValue;
        let min;
        if (accessibilityValue2 != null) {
          min = accessibilityValue2.min;
        }
        prop1 = min;
      }
      prop2 = self.props["aria-valuenow"];
      if (prop2 == null) {
        const accessibilityValue3 = self.props.accessibilityValue;
        let now;
        if (accessibilityValue3 != null) {
          now = accessibilityValue3.now;
        }
        prop2 = now;
      }
      prop3 = self.props["aria-valuetext"];
      if (prop3 == null) {
        const accessibilityValue4 = self.props.accessibilityValue;
        let text;
        if (accessibilityValue4 != null) {
          text = accessibilityValue4.text;
        }
        prop3 = text;
      }
      let str2 = "none";
      if (self.props["aria-live"] !== "off") {
        let accessibilityLiveRegion = self.props["aria-live"];
        if (accessibilityLiveRegion == null) {
          accessibilityLiveRegion = self.props.accessibilityLiveRegion;
        }
        str2 = accessibilityLiveRegion;
      }
      let accessibilityLabel = self.props["aria-label"];
      if (accessibilityLabel == null) {
        accessibilityLabel = self.props.accessibilityLabel;
      }
      const obj3 = { accessible: self.props.accessible !== false, accessibilityLabel, accessibilityHint: self.props.accessibilityHint, accessibilityLanguage: self.props.accessibilityLanguage, accessibilityRole: self.props.accessibilityRole, accessibilityState, accessibilityValue: obj2, accessibilityActions: self.props.accessibilityActions, onAccessibilityAction: self.props.onAccessibilityAction, importantForAccessibility: str3, accessibilityViewIsModal, accessibilityLiveRegion: str2, accessibilityElementsHidden, style: compose(style, underlay), onLayout: self.props.onLayout, hitSlop: self.props.hitSlop, hasTVPreferredFocus: self.props.hasTVPreferredFocus, nextFocusDown: self.props.nextFocusDown, nextFocusForward: self.props.nextFocusForward, nextFocusLeft: self.props.nextFocusLeft, nextFocusRight: self.props.nextFocusRight, nextFocusUp: self.props.nextFocusUp, focusable: self.props.focusable !== false && self.props.onPress !== undefined && !self.props.disabled, nativeID, testID: self.props.testID, ref: self.props.hostRef };
      str3 = "no-hide-descendants";
      const jsxs = React2.jsxs;
      if (self.props["aria-hidden"] !== true) {
        str3 = self.props.importantForAccessibility;
      }
      accessibilityViewIsModal = self.props["aria-modal"];
      if (accessibilityViewIsModal == null) {
        accessibilityViewIsModal = self.props.accessibilityViewIsModal;
      }
      accessibilityElementsHidden = self.props["aria-hidden"];
      if (accessibilityElementsHidden == null) {
        accessibilityElementsHidden = self.props.accessibilityElementsHidden;
      }
      const extraStyles = self.state.extraStyles;
      underlay = undefined;
      compose = module_78.default.compose;
      style = self.props.style;
      if (extraStyles != null) {
        underlay = extraStyles.underlay;
      }
      nativeID = self.props.id;
      if (nativeID == null) {
        nativeID = self.props.nativeID;
      }
      const merged1 = Object.assign(defaultResult);
      const extraStyles2 = self.state.extraStyles;
      const obj4 = { style: compose2(style2, child) };
      child = undefined;
      cloneElement = cloneElement.cloneElement;
      compose2 = module_78.default.compose;
      style2 = onlyResult.props.style;
      if (extraStyles2 != null) {
        child = extraStyles2.child;
      }
      const items = [cloneElement(onlyResult, obj4), null];
      obj3["children"] = items;
      return <_default accessible={self.props.accessible !== false} accessibilityLabel={accessibilityLabel} accessibilityHint={self.props.accessibilityHint} accessibilityLanguage={self.props.accessibilityLanguage} accessibilityRole={self.props.accessibilityRole} accessibilityState={accessibilityState} accessibilityValue={obj2} accessibilityActions={self.props.accessibilityActions} onAccessibilityAction={self.props.onAccessibilityAction} importantForAccessibility={str3} accessibilityViewIsModal={accessibilityViewIsModal} accessibilityLiveRegion={str2} accessibilityElementsHidden={accessibilityElementsHidden} style={compose(style, underlay)} onLayout={self.props.onLayout} hitSlop={self.props.hitSlop} hasTVPreferredFocus={self.props.hasTVPreferredFocus} nextFocusDown={self.props.nextFocusDown} nextFocusForward={self.props.nextFocusForward} nextFocusLeft={self.props.nextFocusLeft} nextFocusRight={self.props.nextFocusRight} nextFocusUp={self.props.nextFocusUp} focusable={self.props.focusable !== false && self.props.onPress !== undefined && !self.props.disabled} nativeID={nativeID} testID={self.props.testID} ref={self.props.hostRef} />;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "componentDidMount",
    value: function componentDidMount() {
      this._isMounted = true;
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(arg0, arg1) {
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const self = this;
      this._isMounted = false;
      if (this._hideTimeout != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self._hideTimeout);
      }
      const pressability = self.state.pressability;
      pressability.reset();
    }
  };
  items[8] = entry8;
  return _createClass.default(TouchableHighlightImpl, items);
})(react.Component);
class TouchableHighlight {
  constructor(ref) {
    const jsx = Fragment.jsx;
    const obj = {};
    ref = ref.ref;
    const merged = Object.assign(_objectWithoutProperties.default(ref, closure_1));
    obj["hostRef"] = ref;
    return <closure_14 />;
  }
}
TouchableHighlight.displayName = "TouchableHighlight";

export default TouchableHighlight;
