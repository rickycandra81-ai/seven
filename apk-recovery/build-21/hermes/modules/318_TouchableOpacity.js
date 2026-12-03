// Module ID: 318
// Function ID: 4537
// Name: TouchableOpacity
// Dependencies: [76, 8, 9, 14, 19, 319, 336, 309, 306, 81, 89, 114, 288]

// Module 318 (TouchableOpacity)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod81 from "module_81" /* 81 */;
import get_Version from "get Version" /* 89 */;
import react2 from "react" /* 114 */;
import _mod309 from "module_309" /* 309 */;
import get_FlatList from "get FlatList" /* 319 */;
import _mod336 from "module_336" /* 336 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import Fragment from "Fragment" /* 288 */;

let closure_0 = ["onBlur", "onFocus"];
let closure_1 = ["ref"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const get_FlatList2 = _interopDefault(get_FlatList);
const module_336 = _interopDefault(_mod336);
const module_309 = _interopDefault(_mod309);
const module_81 = _interopDefault(_mod81);
const get_Version2 = _interopDefault(get_Version);
const react = _interopNamespace(react2);
let closure_13 = ((Component) => {
  class TouchableOpacity {
    constructor() {
      let num;
      let value;
      _classCallCheck.default(this, TouchableOpacity);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, TouchableOpacity, items);
      const obj = { anim: value, pressability: new module_309.default(defaultResult1._createPressabilityConfig()) };
      value = new getFlatList.default.Value(defaultResult1._getChildStyleOpacityWithDefault());
      defaultResult1.state = obj;
      new module_309.default(defaultResult1._createPressabilityConfig());
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(TouchableOpacity, Component);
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
        onBlur(arg0) {
          if (closure_2_11.default.isTV) {
            self._opacityInactive(250);
          }
          if (self.props.onBlur != null) {
            const props = self.props;
            props.onBlur(arg0);
          }
        },
        onFocus(arg0) {
          if (closure_2_11.default.isTV) {
            self._opacityActive(150);
          }
          if (self.props.onFocus != null) {
            const props = self.props;
            props.onFocus(arg0);
          }
        },
        onLongPress: self.props.onLongPress,
        onPress: self.props.onPress,
        onPressIn(dispatchConfig) {
          let num = 150;
          const _opacityActive = self._opacityActive;
          if (dispatchConfig.dispatchConfig.registrationName === "onResponderGrant") {
            num = 0;
          }
          _opacityActive(num);
          if (self.props.onPressIn != null) {
            const props = self.props;
            props.onPressIn(dispatchConfig);
          }
        },
        onPressOut(arg0) {
          self._opacityInactive(250);
          if (self.props.onPressOut != null) {
            const props = self.props;
            props.onPressOut(arg0);
          }
        }
      };
      disabled = this.props.disabled;
      if (disabled == null) {
        disabled = self.props["aria-disabled"];
      }
      if (disabled == null) {
        const accessibilityState = self.props.accessibilityState;
        let disabled1;
        if (accessibilityState != null) {
          disabled1 = accessibilityState.disabled;
        }
        disabled = disabled1;
      }
      return obj;
    }
  };
  let items = [entry, , , , , , , , ];
  const entry1 = {
    key: "_setOpacityTo",
    value: function _setOpacityTo(toValue, duration) {
      let _default2;
      const _default = getFlatList.default;
      const obj = { toValue, duration, easing: _default2.inOut(module_336.default.quad), useNativeDriver: true };
      _default2 = module_336.default;
      const timingResult = _default.timing(this.state.anim, obj);
      timingResult.start();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "_opacityActive",
    value: function _opacityActive(duration) {
      let num = this.props.activeOpacity;
      const _setOpacityTo = this._setOpacityTo;
      if (num == null) {
        num = 0.2;
      }
      _setOpacityTo(num, duration);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "_opacityInactive",
    value: function _opacityInactive(duration) {
      this._setOpacityTo(this._getChildStyleOpacityWithDefault(), duration);
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "_getChildStyleOpacityWithDefault",
    value: function _getChildStyleOpacityWithDefault() {
      let opacity;
      const defaultResult = module_81.default(this.props.style);
      if (defaultResult != null) {
        opacity = defaultResult.opacity;
      }
      let num = 1;
      if (typeof opacity === "number") {
        num = opacity;
      }
      return num;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "render",
    value: function render() {
      let accessibilityElementsHidden;
      let accessibilityViewIsModal;
      let items;
      let nativeID;
      let onBlur;
      let onFocus;
      let prop;
      let prop1;
      let prop2;
      let prop3;
      let prop4;
      let prop5;
      let prop6;
      let prop7;
      let prop8;
      let str3;
      const self = this;
      const pressability = this.state.pressability;
      const eventHandlers = pressability.getEventHandlers();
      ({ onBlur, onFocus } = eventHandlers);
      const obj = { busy: prop, checked: prop1, disabled: prop2, expanded: prop3, selected: prop4 };
      prop = this.props["aria-busy"];
      const defaultResult = _objectWithoutProperties.default(eventHandlers, TouchableOpacity);
      if (prop == null) {
        const accessibilityState = self.props.accessibilityState;
        let busy;
        if (accessibilityState != null) {
          busy = accessibilityState.busy;
        }
        prop = busy;
      }
      prop1 = self.props["aria-checked"];
      if (prop1 == null) {
        const accessibilityState2 = self.props.accessibilityState;
        let checked;
        if (accessibilityState2 != null) {
          checked = accessibilityState2.checked;
        }
        prop1 = checked;
      }
      prop2 = self.props["aria-disabled"];
      if (prop2 == null) {
        const accessibilityState3 = self.props.accessibilityState;
        let disabled;
        if (accessibilityState3 != null) {
          disabled = accessibilityState3.disabled;
        }
        prop2 = disabled;
      }
      prop3 = self.props["aria-expanded"];
      if (prop3 == null) {
        const accessibilityState4 = self.props.accessibilityState;
        let expanded;
        if (accessibilityState4 != null) {
          expanded = accessibilityState4.expanded;
        }
        prop3 = expanded;
      }
      prop4 = self.props["aria-selected"];
      if (prop4 == null) {
        const accessibilityState5 = self.props.accessibilityState;
        let selected;
        if (accessibilityState5 != null) {
          selected = accessibilityState5.selected;
        }
        prop4 = selected;
      }
      let tmp13 = obj;
      if (self.props.disabled != null) {
        const obj2 = {};
        const merged = Object.assign(obj);
        obj2["disabled"] = self.props.disabled;
        tmp13 = obj2;
      }
      const obj3 = { max: prop5, min: prop6, now: prop7, text: prop8 };
      prop5 = self.props["aria-valuemax"];
      if (prop5 == null) {
        const accessibilityValue = self.props.accessibilityValue;
        let max;
        if (accessibilityValue != null) {
          max = accessibilityValue.max;
        }
        prop5 = max;
      }
      prop6 = self.props["aria-valuemin"];
      if (prop6 == null) {
        const accessibilityValue2 = self.props.accessibilityValue;
        let min;
        if (accessibilityValue2 != null) {
          min = accessibilityValue2.min;
        }
        prop6 = min;
      }
      prop7 = self.props["aria-valuenow"];
      if (prop7 == null) {
        const accessibilityValue3 = self.props.accessibilityValue;
        let now;
        if (accessibilityValue3 != null) {
          now = accessibilityValue3.now;
        }
        prop7 = now;
      }
      prop8 = self.props["aria-valuetext"];
      if (prop8 == null) {
        const accessibilityValue4 = self.props.accessibilityValue;
        let text;
        if (accessibilityValue4 != null) {
          text = accessibilityValue4.text;
        }
        prop8 = text;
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
      const obj4 = { accessible: self.props.accessible !== false, accessibilityLabel, accessibilityHint: self.props.accessibilityHint, accessibilityLanguage: self.props.accessibilityLanguage, accessibilityRole: self.props.accessibilityRole, accessibilityState: tmp13, accessibilityActions: self.props.accessibilityActions, onAccessibilityAction: self.props.onAccessibilityAction, accessibilityValue: obj3, importantForAccessibility: str3, accessibilityViewIsModal, accessibilityLiveRegion: str2, accessibilityElementsHidden, style: items, nativeID, testID: self.props.testID, onLayout: self.props.onLayout, nextFocusDown: self.props.nextFocusDown, nextFocusForward: self.props.nextFocusForward, nextFocusLeft: self.props.nextFocusLeft, nextFocusRight: self.props.nextFocusRight, nextFocusUp: self.props.nextFocusUp, hasTVPreferredFocus: self.props.hasTVPreferredFocus, hitSlop: self.props.hitSlop, focusable: self.props.focusable !== false && self.props.onPress !== undefined && !self.props.disabled, ref: self.props.hostRef };
      str3 = "no-hide-descendants";
      const jsxs = React.jsxs;
      const View = getFlatList.default.View;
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
      items = [self.props.style, { opacity: self.state.anim }];
      nativeID = self.props.id;
      if (nativeID == null) {
        nativeID = self.props.nativeID;
      }
      const merged1 = Object.assign(defaultResult);
      const items1 = [self.props.children, null];
      obj4["children"] = items1;
      return <View accessible={self.props.accessible !== false} accessibilityLabel={accessibilityLabel} accessibilityHint={self.props.accessibilityHint} accessibilityLanguage={self.props.accessibilityLanguage} accessibilityRole={self.props.accessibilityRole} accessibilityState={tmp13} accessibilityActions={self.props.accessibilityActions} onAccessibilityAction={self.props.onAccessibilityAction} accessibilityValue={obj3} importantForAccessibility={str3} accessibilityViewIsModal={accessibilityViewIsModal} accessibilityLiveRegion={str2} accessibilityElementsHidden={accessibilityElementsHidden} style={items} nativeID={nativeID} testID={self.props.testID} onLayout={self.props.onLayout} nextFocusDown={self.props.nextFocusDown} nextFocusForward={self.props.nextFocusForward} nextFocusLeft={self.props.nextFocusLeft} nextFocusRight={self.props.nextFocusRight} nextFocusUp={self.props.nextFocusUp} hasTVPreferredFocus={self.props.hasTVPreferredFocus} hitSlop={self.props.hitSlop} focusable={self.props.focusable !== false && self.props.onPress !== undefined && !self.props.disabled} ref={self.props.hostRef} />;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(disabled, arg1) {
      const self = this;
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
      if (this.props.disabled !== disabled.disabled) {
        self._opacityInactive(250);
      } else {
        const defaultResult = module_81.default(disabled.style);
        let opacity;
        if (defaultResult != null) {
          opacity = defaultResult.opacity;
        }
        const defaultResult1 = module_81.default(self.props.style);
        let opacity1;
        if (defaultResult1 != null) {
          opacity1 = defaultResult1.opacity;
        }
      }
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const pressability = this.state.pressability;
      pressability.reset();
      const anim = this.state.anim;
      anim.resetAnimation();
    }
  };
  items[8] = entry8;
  return _createClass.default(TouchableOpacity, items);
})(react.Component);
class Touchable {
  constructor(ref) {
    const jsx = Fragment.jsx;
    const obj = {};
    ref = ref.ref;
    const merged = Object.assign(_objectWithoutProperties.default(ref, closure_1));
    obj["hostRef"] = ref;
    return <closure_13 />;
  }
}
Touchable.displayName = "TouchableOpacity";

export default Touchable;
