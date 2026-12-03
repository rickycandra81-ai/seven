// Module ID: 112
// Function ID: 1611
// Name: View
// Dependencies: [76, 83, 113, 116, 114, 288]

// Module 112 (View)
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod83 from "module_83" /* 83 */;
import react2 from "react" /* 113 */;
import RCTView2 from "RCTView" /* 116 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

class View {
  constructor(ref) {
    let accessibilityElementsHidden;
    let accessibilityLabel;
    let accessibilityLabelledBy;
    let accessibilityLiveRegion;
    let accessibilityState;
    let accessibilityState2;
    let accessibilityValue;
    let accessibilityValue2;
    let focusable;
    let id;
    let id2;
    let importantForAccessibility;
    let jsxResult;
    let nativeID;
    let str;
    let str15;
    let tabIndex;
    let tabIndex2;
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp20;
    let tmp26;
    let tmp3;
    let tmp38;
    let tmp39;
    let tmp4;
    let tmp40;
    let tmp41;
    let tmp42;
    let tmp43;
    let tmp44;
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    const defaultResult = _objectWithoutProperties.default(ref, closure_0);
    const useResult = react.use(react.default);
    if (module_83.reduceDefaultPropsInView()) {
      ({ accessibilityState: accessibilityState2, accessibilityValue: accessibilityValue2, "aria-busy": tmp38, "aria-checked": tmp39, "aria-disabled": tmp40, "aria-expanded": tmp41, "aria-hidden": tmp42, "aria-label": tmp43, "aria-labelledby": str15, "aria-live": tmp44, "aria-selected": tmp45, "aria-valuemax": tmp46, "aria-valuemin": tmp47, "aria-valuenow": tmp48, "aria-valuetext": tmp49, id: id2, tabIndex: tabIndex2 } = defaultResult);
      const defaultResult1 = _objectWithoutProperties.default(defaultResult, closure_1);
      let parts;
      if (str15 != null) {
        parts = str15.split(/\s*,\s*/g);
      }
      if (parts !== undefined) {
        defaultResult1.accessibilityLabelledBy = parts;
      }
      if (tmp43 !== undefined) {
        defaultResult1.accessibilityLabel = tmp43;
      }
      if (tmp44 !== undefined) {
        let str16 = "none";
        if (tmp44 !== "off") {
          str16 = tmp44;
        }
        defaultResult1.accessibilityLiveRegion = str16;
      }
      if (tmp42 !== undefined) {
        defaultResult1.accessibilityElementsHidden = tmp42;
        if (tmp42 === true) {
          defaultResult1.importantForAccessibility = "no-hide-descendants";
        }
      }
      if (id2 !== undefined) {
        defaultResult1.nativeID = id2;
      }
      if (tabIndex2 !== undefined) {
        defaultResult1.focusable = !tabIndex2;
      }
      if (accessibilityState2 == null) {
        if (tmp38 == null) {
          if (tmp39 == null) {
            if (tmp40 == null) {
              if (accessibilityValue2 == null) {
                if (tmp46 == null) {
                  if (tmp47 == null) {
                    let jsx3Result;
                    if (ref.ref == null) {
                      const jsx3 = Fragment.jsx;
                      const _default3 = RCTView.default;
                      const obj2 = {};
                      const merged = Object.assign(defaultResult1);
                      jsx3Result = jsx3(_default3, obj2);
                    } else {
                      const obj3 = {};
                      const jsx2 = Fragment.jsx;
                      const _default2 = RCTView.default;
                      const merged1 = Object.assign(defaultResult1);
                      obj3["ref"] = ref.ref;
                      jsx3Result = jsx2(_default2, obj3);
                    }
                    jsxResult = jsx3Result;
                  }
                }
              }
              const obj4 = { max: tmp46, min: tmp47, now: tmp48, text: tmp49 };
              if (tmp46 == null) {
                let max;
                if (accessibilityValue2 != null) {
                  max = accessibilityValue2.max;
                }
              }
              if (tmp47 == null) {
                let min;
                if (accessibilityValue2 != null) {
                  min = accessibilityValue2.min;
                }
              }
              if (tmp48 == null) {
                let now;
                if (accessibilityValue2 != null) {
                  now = accessibilityValue2.now;
                }
              }
              if (tmp49 == null) {
                let text;
                if (accessibilityValue2 != null) {
                  text = accessibilityValue2.text;
                }
              }
              defaultResult1.accessibilityValue = obj4;
            }
          }
        }
      }
      const obj5 = { busy: tmp38, checked: tmp39, disabled: tmp40, expanded: tmp41, selected: tmp45 };
      if (tmp38 == null) {
        let busy;
        if (accessibilityState2 != null) {
          busy = accessibilityState2.busy;
        }
      }
      if (tmp39 == null) {
        let checked;
        if (accessibilityState2 != null) {
          checked = accessibilityState2.checked;
        }
      }
      if (tmp40 == null) {
        let disabled;
        if (accessibilityState2 != null) {
          disabled = accessibilityState2.disabled;
        }
      }
      if (tmp41 == null) {
        let expanded;
        if (accessibilityState2 != null) {
          expanded = accessibilityState2.expanded;
        }
      }
      if (tmp45 == null) {
        let selected;
        if (accessibilityState2 != null) {
          selected = accessibilityState2.selected;
        }
      }
      defaultResult1.accessibilityState = obj5;
    } else {
      ({ accessibilityState, accessibilityValue, "aria-busy": tmp3, "aria-checked": tmp4, "aria-disabled": tmp5, "aria-expanded": tmp6, "aria-hidden": tmp7, "aria-label": tmp8, "aria-labelledby": str, "aria-live": tmp9, "aria-selected": tmp10, "aria-valuemax": tmp11, "aria-valuemin": tmp12, "aria-valuenow": tmp13, "aria-valuetext": tmp14, focusable, id, tabIndex } = defaultResult);
      ({ accessibilityElementsHidden, accessibilityLabel, accessibilityLabelledBy, accessibilityLiveRegion, importantForAccessibility, nativeID } = defaultResult);
      let parts1;
      const defaultResult2 = _objectWithoutProperties.default(defaultResult, closure_2);
      if (str != null) {
        parts1 = str.split(/\s*,\s*/g);
      }
      if (parts1 == null) {
        parts1 = accessibilityLabelledBy;
      }
      if (accessibilityState == null) {
        if (tmp3 == null) {
          if (tmp4 == null) {
            if (tmp5 == null) {
              if (accessibilityValue == null) {
                if (tmp11 == null) {
                  if (tmp12 == null) {
                    const obj6 = {};
                    const jsx = Fragment.jsx;
                    const merged2 = Object.assign(defaultResult2);
                    let str2 = "none";
                    if (tmp9 !== "off") {
                      str2 = tmp9;
                    }
                    obj6["accessibilityLiveRegion"] = str2;
                    obj6["accessibilityLabel"] = tmp8;
                    if (tabIndex !== undefined) {
                      focusable = !tabIndex;
                    }
                    obj6["focusable"] = focusable;
                    obj6["accessibilityState"] = tmp20;
                    let tmp36 = tmp7;
                    if (tmp7 == null) {
                      tmp36 = accessibilityElementsHidden;
                    }
                    obj6["accessibilityElementsHidden"] = tmp36;
                    obj6["accessibilityLabelledBy"] = parts1;
                    obj6["accessibilityValue"] = tmp26;
                    let str11 = "no-hide-descendants";
                    if (tmp7 !== true) {
                      str11 = importantForAccessibility;
                    }
                    obj6["importantForAccessibility"] = str11;
                    if (id == null) {
                      id = nativeID;
                    }
                    obj6["nativeID"] = id;
                    obj6["ref"] = ref.ref;
                    jsxResult = <_default />;
                  }
                }
              }
              const obj7 = { max: tmp11, min: tmp12, now: tmp13, text: tmp14 };
              if (tmp11 == null) {
                let max1;
                if (accessibilityValue != null) {
                  max1 = accessibilityValue.max;
                }
              }
              if (tmp12 == null) {
                let min1;
                if (accessibilityValue != null) {
                  min1 = accessibilityValue.min;
                }
              }
              if (tmp13 == null) {
                let now1;
                if (accessibilityValue != null) {
                  now1 = accessibilityValue.now;
                }
              }
              if (tmp14 == null) {
                let text1;
                if (accessibilityValue != null) {
                  text1 = accessibilityValue.text;
                }
              }
              tmp26 = obj7;
            }
          }
        }
      }
      const obj = { busy: tmp3, checked: tmp4, disabled: tmp5, expanded: tmp6, selected: tmp10 };
      if (tmp3 == null) {
        let busy1;
        if (accessibilityState != null) {
          busy1 = accessibilityState.busy;
        }
      }
      if (tmp4 == null) {
        let checked1;
        if (accessibilityState != null) {
          checked1 = accessibilityState.checked;
        }
      }
      if (tmp5 == null) {
        let disabled1;
        if (accessibilityState != null) {
          disabled1 = accessibilityState.disabled;
        }
      }
      if (tmp6 == null) {
        let expanded1;
        if (accessibilityState != null) {
          expanded1 = accessibilityState.expanded;
        }
      }
      if (tmp10 == null) {
        let selected1;
        if (accessibilityState != null) {
          selected1 = accessibilityState.selected;
        }
      }
      tmp20 = obj;
    }
    if (useResult) {
      return <react.default value={false}>{jsxResult}</react.default>;
    } else {
      return jsxResult;
    }
  }
}
let closure_0 = ["ref"];
let closure_1 = ["accessibilityState", "accessibilityValue", "aria-busy", "aria-checked", "aria-disabled", "aria-expanded", "aria-hidden", "aria-label", "aria-labelledby", "aria-live", "aria-selected", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "id", "tabIndex"];
let closure_2 = ["accessibilityElementsHidden", "accessibilityLabel", "accessibilityLabelledBy", "accessibilityLiveRegion", "accessibilityState", "accessibilityValue", "aria-busy", "aria-checked", "aria-disabled", "aria-expanded", "aria-hidden", "aria-label", "aria-labelledby", "aria-live", "aria-selected", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "focusable", "id", "importantForAccessibility", "nativeID", "tabIndex"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_83 = _interopNamespace(_mod83);
_interopDefault(react2);
const RCTView = _interopDefault(RCTView2);
View.displayName = "View";

export default View;
