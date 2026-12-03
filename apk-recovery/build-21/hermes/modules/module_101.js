// Module ID: 101
// Function ID: 1552
// Dependencies: [8, 9, 102]

// Module 101
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _mod102 from "module_102" /* 102 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_2 = _mod102.default;
let closure_3 = (() => {
  class PixelRatio {
    constructor() {
      PixelRatio.default(this, PixelRatio);
    }
  }
  const entry = {
    key: "get",
    value: function get() {
      return closure_1_2.get("window").scale;
    }
  };
  const items = [entry, , , , ];
  const entry1 = {
    key: "getFontScale",
    value: function getFontScale() {
      const fontScale = closure_1_2.get("window").fontScale || PixelRatio.get();
      return fontScale;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "getPixelSizeForLayoutSize",
    value: function getPixelSizeForLayoutSize(arg0) {
      return Math.round(arg0 * PixelRatio.get());
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "roundToNearestPixel",
    value: function roundToNearestPixel(arg0) {
      const value = PixelRatio.get();
      return Math.round(arg0 * value) / value;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "startDetecting",
    value: function startDetecting() {

    }
  };
  items[4] = entry4;
  return _createClass.default(PixelRatio, null, items);
})();

export default closure_3;
