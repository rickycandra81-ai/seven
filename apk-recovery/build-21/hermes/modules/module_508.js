// Module ID: 508
// Function ID: 6611
// Dependencies: [8, 9, 473, 509, 88, 89, 51]

// Module 508
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod88 from "module_88" /* 88 */;
import get_Version from "get Version" /* 89 */;
import ActionSheetManager2 from "ActionSheetManager" /* 473 */;
import ShareModule2 from "ShareModule" /* 509 */;
import invariant from "invariant" /* 51 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const ActionSheetManager = _interopDefault(ActionSheetManager2);
const ShareModule = _interopDefault(ShareModule2);
let _default = _mod88.default;
get_Version.default;
const tmp4 = (() => {
  class Share {
    constructor() {
      Share.default(this, Share);
    }
  }
  const entry = {
    key: "share",
    value: function share(url) {
      let message;
      if (arguments.length > 1) {
        let obj;
        if (arguments[1] !== undefined) {
          obj = arguments[1];
        }
        let tmp2 = typeof url === "object";
        const tmp = invariant;
        if (tmp2) {
          tmp2 = url !== null;
        }
        tmp(tmp2, "Content to share must be a valid object");
        let tmp6 = typeof url.url === "string";
        const tmp5 = invariant;
        if (!tmp6) {
          tmp6 = typeof url.message === "string";
        }
        tmp5(tmp6, "At least one of URL or message is required");
        let tmp9 = typeof obj === "object";
        const tmp8 = invariant;
        if (tmp9) {
          tmp9 = obj !== null;
        }
        tmp8(tmp9, "Options must be a valid object");
        invariant(ShareModule.default, "ShareModule should be registered on Android.");
        const tmp16 = url.title == null || typeof url.title === "string";
        invariant(tmp16, "Invalid title: title should be a string.");
        const obj2 = { title: url.title, message };
        message = undefined;
        if (typeof url.message === "string") {
          message = url.message;
        }
        const _default = ShareModule.default;
        const shareResult = _default.share(obj2, obj.dialogTitle);
        return shareResult.then((result) => {
          const obj = { activityType: null };
          const merged = Object.assign(result);
          return obj;
        });
      }
      obj = {};
    }
  };
  const items = [entry];
  return _createClass.default(Share, null, items);
})();
tmp4.sharedAction = "sharedAction";
tmp4.dismissedAction = "dismissedAction";
let closure_4 = tmp4;

export default closure_4;
