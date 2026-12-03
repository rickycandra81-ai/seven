// Module ID: 475
// Function ID: 6378
// Dependencies: [242, 107, 51, 476]
// Exports: addChangeListener, getColorScheme, setColorScheme

// Module 475
import invariant2 from "invariant" /* 51 */;
import _mod107 from "module_107" /* 107 */;
import _mod242 from "module_242" /* 242 */;

function getState() {
  let obj;
  if (obj != null) {
    return obj;
  } else {
    const prototype2 = _default2.prototype;
    const self3 = this;
    const self4 = this;
    const _default21 = new _default2();
    const _default3 = _default21(obj[3]).default;
    if (_default3 == null) {
      obj = { NativeAppearance: null, appearance: null, eventEmitter: _default21 };
      const obj2 = { NativeAppearance: null, appearance: null, eventEmitter: _default21 };
    } else {
      obj = { NativeAppearance: _default3, appearance: null, eventEmitter: _default21 };
      const prototype = _default.prototype;
      const self = this;
      const self2 = this;
      const _default1 = new module_242.default(_default3);
      _default1.addListener("appearanceChanged", (colorScheme) => {
        obj = { colorScheme, appearance: obj };
        colorScheme = colorScheme.colorScheme;
        toColorScheme(colorScheme);
        _default21.emit("change", obj.appearance);
      });
    }
    return obj;
  }
}
function toColorScheme(colorScheme) {
  let tmp = colorScheme === "dark";
  const _default = invariant.default;
  if (!tmp) {
    tmp = colorScheme === "light";
  }
  if (!tmp) {
    tmp = colorScheme == null;
  }
  _default(tmp, "Unrecognized color scheme. Did you mean 'dark', 'light' or null?");
  return colorScheme;
}
const module_242 = _interopDefault(_mod242);
const module_107 = _interopDefault(_mod107);
const invariant = _interopDefault(invariant2);

export function getColorScheme() {
  let colorScheme;
  const tmp = getState();
  const NativeAppearance = tmp.NativeAppearance;
  let colorScheme1 = null;
  if (NativeAppearance != null) {
    if (tmp.appearance == null) {
      const obj = { colorScheme };
      colorScheme = NativeAppearance.getColorScheme();
      toColorScheme(colorScheme);
      tmp.appearance = obj;
    }
    colorScheme1 = tmp.appearance.colorScheme;
  }
  return colorScheme1;
}
export function setColorScheme(unspecified) {
  let colorScheme;
  let str = unspecified;
  const tmp = getState();
  const NativeAppearance = tmp.NativeAppearance;
  if (NativeAppearance != null) {
    const setColorScheme = NativeAppearance.setColorScheme;
    if (str == null) {
      str = "unspecified";
    }
    setColorScheme(str);
    const obj = { colorScheme };
    colorScheme = NativeAppearance.getColorScheme();
    toColorScheme(colorScheme);
    tmp.appearance = obj;
  }
}
export function addChangeListener(arg0) {
  const eventEmitter = getState().eventEmitter;
  return eventEmitter.addListener("change", arg0);
}
