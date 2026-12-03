// Module ID: 264
// Function ID: 3723
// Dependencies: [8, 9, 89, 265, 266]

// Module 264
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import get_Version from "get Version" /* 89 */;
import alertWithArgs from "alertWithArgs" /* 265 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_4 = (() => {
  class Alert {
    constructor() {
      _classCallCheck.default(this, Alert);
    }
  }
  const entry = {
    key: "alert",
    value: function alert(Alert, arg1, items, cancelable) {
      let closure_1;
      let str = Alert;
      let str2 = arg1;
      const _default = Alert(dependencyMap[4]).default;
      if (_default) {
        let substr;
        const constants = _default.getConstants();
        const obj = { title: str, message: str2, cancelable: false };
        if (!str) {
          str = "";
        }
        if (!str2) {
          str2 = "";
        }
        if (cancelable) {
          if (cancelable.cancelable) {
            obj.cancelable = cancelable.cancelable;
          }
        }
        if (items) {
          substr = items.slice(0, 3);
        } else {
          substr = [{ text: "OK" }];
          const obj2 = { text: "OK" };
        }
        const arr = substr.pop();
        const arr4 = substr.pop();
        const arr5 = substr.pop();
        if (arr5) {
          obj.buttonNeutral = arr5.text || "";
        }
        if (arr4) {
          obj.buttonNegative = arr4.text || "";
        }
        if (arr) {
          obj.buttonPositive = arr.text || "OK";
        }
        _default.showAlert(obj, function onError(arg0) {
          return console.warn(arg0);
        }, function onAction(arg0, arg1) {
          if (arg0 === closure_1.buttonClicked) {
            if (arg1 === closure_1.buttonNeutral) {
              if (arr5.onPress) {
                arr5.onPress();
              }
            } else if (arg1 === closure_1.buttonNegative) {
              if (arr4.onPress) {
                arr4.onPress();
              }
            } else if (arg1 === closure_1.buttonPositive) {
              if (arr.onPress) {
                arr.onPress();
              }
            }
          } else if (arg0 === closure_1.dismissed) {
            const onDismiss = cancelable && cancelable.onDismiss;
            if (onDismiss) {
              cancelable.onDismiss();
            }
          }
        });
      }
    }
  };
  const items = [entry, ];
  const entry1 = {
    key: "prompt",
    value: function prompt(arg0, arg1, arg2) {

    }
  };
  items[1] = entry1;
  return _createClass.default(Alert, null, items);
})();

export default closure_4;
