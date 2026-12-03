// Module ID: 492
// Function ID: 6456
// Dependencies: [8, 9, 14, 19, 242, 89, 493, 495, 51, 130]

// Module 492
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod242 from "module_242" /* 242 */;
import IntentAndroid2 from "IntentAndroid" /* 493 */;
import LinkingManager2 from "LinkingManager" /* 495 */;
import get_Version from "get Version" /* 89 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_242 = _interopDefault(_mod242);
const IntentAndroid = _interopDefault(IntentAndroid2);
const LinkingManager = _interopDefault(LinkingManager2);
const invariant = _interopDefault(invariant2);
const nullthrows = _interopDefault(nullthrows2);
const tmp6 = ((module_242) => {
  class LinkingImpl {
    constructor() {
      LinkingImpl.default(this, LinkingImpl);
      const items = [undefined];
      return _callSuper.default(this, LinkingImpl, items);
    }
  }
  let defaultResult = _inherits.default(LinkingImpl, module_242);
  const entry = {
    key: "addEventListener",
    value: function addEventListener(arg0, arg1) {
      return this.addListener(arg0, arg1);
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "openURL",
    value: function openURL(arg0) {
      this._validateURL(arg0);
      const defaultResult = nullthrows.default(IntentAndroid.default);
      return defaultResult.openURL(arg0);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "canOpenURL",
    value: function canOpenURL(arg0) {
      this._validateURL(arg0);
      const defaultResult = nullthrows.default(IntentAndroid.default);
      return defaultResult.canOpenURL(arg0);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "openSettings",
    value: function openSettings() {
      const defaultResult = nullthrows.default(IntentAndroid.default);
      return defaultResult.openSettings();
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "getInitialURL",
    value: function getInitialURL() {
      const defaultResult = nullthrows.default(IntentAndroid.default);
      return defaultResult.getInitialURL();
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "sendIntent",
    value: function sendIntent(arg0, arg1) {
      const defaultResult = nullthrows.default(IntentAndroid.default);
      return defaultResult.sendIntent(arg0, arg1);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "_validateURL",
    value: function _validateURL(str) {
      invariant.default(typeof str === "string", `Invalid URL: should be a string. Was: ${str}`);
      invariant.default(str, "Invalid URL: cannot be empty");
    }
  };
  items[6] = entry6;
  return _createClass.default(LinkingImpl, items);
})(module_242.default);
let closure_7 = new tmp6();
new tmp6();

export default closure_7;
