// Module ID: 317
// Function ID: 4514
// Name: TouchableNativeFeedback
// Dependencies: [76, 8, 9, 14, 19, 112, 309, 306, 144, 88, 89, 116, 51, 114, 288]

// Module 317 (TouchableNativeFeedback)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod88 from "module_88" /* 88 */;
import View2 from "View" /* 112 */;
import _mod309 from "module_309" /* 309 */;
import PressabilityDebugView from "PressabilityDebugView" /* 306 */;
import renderElement from "module_144" /* 144 */;
import get_Version from "get Version" /* 89 */;
import RCTView from "RCTView" /* 116 */;
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let cloneElement;

let closure_0 = ["onBlur", "onFocus"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const View = _interopDefault(View2);
const module_309 = _interopDefault(_mod309);
const module_88 = _interopDefault(_mod88);
const invariant = _interopDefault(invariant2);
let react = react_mod;
react = _interopNamespace(react);
const tmp9 = ((Component) => {
  class TouchableNativeFeedback {
    constructor() {
      let num;
      _classCallCheck.default(this, TouchableNativeFeedback);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, TouchableNativeFeedback, items);
      defaultResult1.state = { pressability: new module_309.default(defaultResult1._createPressabilityConfig()) };
      const obj = { pressability: new module_309.default(defaultResult1._createPressabilityConfig()) };
      new module_309.default(defaultResult1._createPressabilityConfig());
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(TouchableNativeFeedback, Component);
  const entry = {
    key: "_createPressabilityConfig",
    value: function _createPressabilityConfig() {
      const self = this;
      let disabled = this.props["aria-disabled"];
      if (disabled == null) {
        const accessibilityState = self.props.accessibilityState;
        let disabled1;
        if (accessibilityState != null) {
          disabled1 = accessibilityState.disabled;
        }
        disabled = disabled1;
      }
      const obj = {
        cancelable: !self.props.rejectResponderTermination,
        disabled,
        hitSlop: self.props.hitSlop,
        delayLongPress: self.props.delayLongPress,
        delayPressIn: self.props.delayPressIn,
        delayPressOut: self.props.delayPressOut,
        minPressDuration: 0,
        pressRectOffset: self.props.pressRetentionOffset,
        android_disableSound: self.props.touchSoundDisabled,
        onLongPress: self.props.onLongPress,
        onPress: self.props.onPress,
        onPressIn(nativeEvent) {
          const result = self._dispatchHotspotUpdate(nativeEvent);
          const result1 = self._dispatchPressedStateChange(true);
          if (self.props.onPressIn != null) {
            const props = self.props;
            props.onPressIn(nativeEvent);
          }
        },
        onPressMove(nativeEvent) {
          const result = self._dispatchHotspotUpdate(nativeEvent);
        },
        onPressOut(arg0) {
          const result = self._dispatchPressedStateChange(false);
          if (self.props.onPressOut != null) {
            const props = self.props;
            props.onPressOut(arg0);
          }
        }
      };
      if (self.props.disabled != null) {
        disabled = self.props.disabled;
      }
      return obj;
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "_dispatchPressedStateChange",
    value: function _dispatchPressedStateChange(arg0) {
      const result = renderElement.findHostInstance_DEPRECATED(this);
      if (result == null) {
        const _console = console;
        console.warn("Touchable: Unable to find HostComponent instance. Has your Touchable component been unmounted?");
      } else {
        const Commands = RCTView.Commands;
        Commands.setPressed(result, arg0);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "_dispatchHotspotUpdate",
    value: function _dispatchHotspotUpdate(nativeEvent) {
      let locationX;
      let locationY;
      ({ locationX, locationY } = nativeEvent.nativeEvent);
      const result = renderElement.findHostInstance_DEPRECATED(this);
      if (result == null) {
        const _console = console;
        console.warn("Touchable: Unable to find HostComponent instance. Has your Touchable component been unmounted?");
      } else {
        const Commands = RCTView.Commands;
        const hotspotUpdate = Commands.hotspotUpdate;
        if (locationX == null) {
          locationX = 0;
        }
        if (locationY == null) {
          locationY = 0;
        }
        hotspotUpdate(result, locationX, locationY);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "render",
    value: function render() {
      let background;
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
      const self = this;
      const Children = React.Children;
      const onlyResult = Children.only(this.props.children);
      const items = [onlyResult.props.children];
      const pressability = this.state.pressability;
      const eventHandlers = pressability.getEventHandlers();
      ({ onBlur, onFocus } = eventHandlers);
      const obj = { busy: prop, checked: prop1, disabled: prop2, expanded: prop3, selected: prop4 };
      prop = this.props["aria-busy"];
      const defaultResult = _objectWithoutProperties.default(eventHandlers, TouchableNativeFeedback);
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
      let tmp15 = obj;
      if (self.props.disabled != null) {
        const obj2 = {};
        const merged = Object.assign(obj);
        obj2["disabled"] = self.props.disabled;
        tmp15 = obj2;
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
      cloneElement = cloneElement.cloneElement;
      const items1 = [onlyResult, ];
      const obj4 = {};
      const merged1 = Object.assign(defaultResult);
      const tmp28 = getBackgroundProp;
      if (self.props.background === undefined) {
        background = TouchableNativeFeedback.SelectableBackground();
      } else {
        background = self.props.background;
      }
      const merged2 = Object.assign(tmp28(background, self.props.useForeground === true));
      obj4["accessible"] = self.props.accessible !== false;
      obj4["accessibilityHint"] = self.props.accessibilityHint;
      obj4["accessibilityLanguage"] = self.props.accessibilityLanguage;
      obj4["accessibilityLabel"] = accessibilityLabel;
      obj4["accessibilityRole"] = self.props.accessibilityRole;
      obj4["accessibilityState"] = tmp15;
      obj4["accessibilityActions"] = self.props.accessibilityActions;
      obj4["onAccessibilityAction"] = self.props.onAccessibilityAction;
      obj4["accessibilityValue"] = obj3;
      let str3 = "no-hide-descendants";
      if (self.props["aria-hidden"] !== true) {
        str3 = self.props.importantForAccessibility;
      }
      obj4["importantForAccessibility"] = str3;
      let accessibilityViewIsModal = self.props["aria-modal"];
      if (accessibilityViewIsModal == null) {
        accessibilityViewIsModal = self.props.accessibilityViewIsModal;
      }
      obj4["accessibilityViewIsModal"] = accessibilityViewIsModal;
      obj4["accessibilityLiveRegion"] = str2;
      let accessibilityElementsHidden = self.props["aria-hidden"];
      if (accessibilityElementsHidden == null) {
        accessibilityElementsHidden = self.props.accessibilityElementsHidden;
      }
      obj4["accessibilityElementsHidden"] = accessibilityElementsHidden;
      obj4["hasTVPreferredFocus"] = self.props.hasTVPreferredFocus;
      obj4["hitSlop"] = self.props.hitSlop;
      const tmp31 = self.props.focusable !== false && self.props.onPress !== undefined && !self.props.disabled;
      obj4["focusable"] = tmp31;
      let nativeID = self.props.id;
      if (nativeID == null) {
        nativeID = self.props.nativeID;
      }
      obj4["nativeID"] = nativeID;
      obj4["nextFocusDown"] = self.props.nextFocusDown;
      obj4["nextFocusForward"] = self.props.nextFocusForward;
      obj4["nextFocusLeft"] = self.props.nextFocusLeft;
      obj4["nextFocusRight"] = self.props.nextFocusRight;
      obj4["nextFocusUp"] = self.props.nextFocusUp;
      obj4["onLayout"] = self.props.onLayout;
      obj4["testID"] = self.props.testID;
      items1[1] = obj4;
      HermesBuiltin.arraySpread(items1, items, 2);
      return cloneElement();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(arg0, arg1) {
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const pressability = this.state.pressability;
      pressability.configure(this._createPressabilityConfig());
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      const pressability = this.state.pressability;
      pressability.reset();
    }
  };
  items[6] = entry6;
  return _createClass.default(TouchableNativeFeedback, items);
})(react.Component);
let closure_13 = tmp9;
tmp9.SelectableBackground = (rippleRadius) => ({ type: "ThemeAttrAndroid", attribute: "selectableItemBackground", rippleRadius });
tmp9.SelectableBackgroundBorderless = (rippleRadius) => ({ type: "ThemeAttrAndroid", attribute: "selectableItemBackgroundBorderless", rippleRadius });
tmp9.Ripple = (arg0, borderless, rippleRadius) => {
  const defaultResult = module_88.default(arg0);
  let tmp2 = defaultResult == null;
  const _default = invariant.default;
  if (!tmp2) {
    tmp2 = typeof defaultResult === "number";
  }
  _default(tmp2, "Unexpected color given for Ripple color");
  return { type: "RippleAndroid", color: defaultResult, borderless, rippleRadius };
};
tmp9.canUseNativeForeground = () => true;
function getBackgroundProp(nativeBackgroundAndroid, arg1) {
  const tmp = arg1;
  if (tmp) {
    let obj;
    if (closure_13.canUseNativeForeground()) {
      obj = { nativeForegroundAndroid: nativeBackgroundAndroid };
      const obj2 = { nativeForegroundAndroid: nativeBackgroundAndroid };
    }
    return obj;
  }
  obj = { nativeBackgroundAndroid };
}
tmp9.displayName = "TouchableNativeFeedback";
let closure_15 = tmp9;

export default closure_15;
