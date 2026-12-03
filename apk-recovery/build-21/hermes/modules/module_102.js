// Module ID: 102
// Function ID: 1562
// Dependencies: [8, 9, 103, 107, 110, 51]

// Module 102
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant2 from "invariant" /* 51 */;
import _mod103 from "module_103" /* 103 */;
import _mod107 from "module_107" /* 107 */;
import DeviceInfo2 from "DeviceInfo" /* 110 */;

let obj5;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_103 = _interopDefault(_mod103);
const module_107 = _interopDefault(_mod107);
const DeviceInfo = _interopDefault(DeviceInfo2);
const invariant = _interopDefault(invariant2);
const _default1 = new module_107.default();
let c4 = false;
const obj2 = (() => {
  class Dimensions {
    constructor() {
      Dimensions.default(this, Dimensions);
    }
  }
  const entry = {
    key: "get",
    value: function get(arg0) {
      invariant.default(obj5[arg0], `No dimension set for key ${arg0}`);
      return obj5[arg0];
    }
  };
  const items = [entry, , ];
  const entry1 = {
    key: "set",
    value: function set(screenPhysicalPixels) {
      let _window;
      let screen;
      let windowPhysicalPixels;
      ({ screen, window: _window, windowPhysicalPixels } = screenPhysicalPixels);
      if (windowPhysicalPixels) {
        const obj = { width: windowPhysicalPixels.width / windowPhysicalPixels.scale, height: windowPhysicalPixels.height / windowPhysicalPixels.scale };
        ({ scale: obj.scale, fontScale: obj.fontScale } = windowPhysicalPixels);
        _window = obj;
      }
      screenPhysicalPixels = screenPhysicalPixels.screenPhysicalPixels;
      if (screenPhysicalPixels) {
        const obj3 = { width: screenPhysicalPixels.width / screenPhysicalPixels.scale, height: screenPhysicalPixels.height / screenPhysicalPixels.scale };
        ({ scale: obj2.scale, fontScale: obj2.fontScale } = screenPhysicalPixels);
        screen = obj3;
      } else if (screen == null) {
        screen = _window;
      }
      obj5 = { window: _window, screen };
      const tmp2 = c4;
      if (tmp2) {
        _default1.emit("change", obj5);
      } else {
        c4 = true;
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "addEventListener",
    value: function addEventListener(arg0, arg1) {
      invariant.default(arg0 === "change", "Trying to subscribe to unknown event: \"%s\"", arg0);
      return _default1.addListener(arg0, arg1);
    }
  };
  items[2] = entry2;
  return _createClass.default(Dimensions, null, items);
})();
const _default = module_103.default;
_default.addListener("didUpdateDimensions", (arg0) => {
  const result = obj2.set(arg0);
});
const _default2 = DeviceInfo.default;
let result = obj2.set(_default2.getConstants().Dimensions);

export default obj2;
