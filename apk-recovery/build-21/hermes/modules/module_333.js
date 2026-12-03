// Module ID: 333
// Function ID: 4811
// Dependencies: [8, 9, 14, 104, 19, 323, 334, 92, 88, 336, 338, 51]

// Module 333
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import invariant2 from "invariant" /* 51 */;
import _mod88 from "module_88" /* 88 */;
import _mod92 from "module_92" /* 92 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import get_nativeEventEmitter from "get nativeEventEmitter" /* 323 */;
import _mod336 from "module_336" /* 336 */;
import _mod338 from "module_338" /* 338 */;
import validateInterpolation from "validateInterpolation" /* 334 */;

let outputType;

function createNumericInterpolation(extrapolateLeft) {
  let easing;
  ({ outputRange: _classCallCheck, inputRange: _createClass, easing } = extrapolateLeft);
  if (!easing) {
    easing = module_336.default.linear;
  }
  let extend = "extend";
  if (extrapolateLeft.extrapolateLeft !== undefined) {
    extend = extrapolateLeft.extrapolateLeft;
  } else if (extrapolateLeft.extrapolate !== undefined) {
    extend = extrapolateLeft.extrapolate;
  }
  extend = "extend";
  if (extrapolateLeft.extrapolateRight !== undefined) {
    extend = extrapolateLeft.extrapolateRight;
  } else if (extrapolateLeft.extrapolate !== undefined) {
    extend = extrapolateLeft.extrapolate;
  }
  return (num) => {
    invariant.default(typeof num === "number", "Cannot interpolation an input which is not a number");
    const tmp2 = findRange(num, closure_1);
    const sum = tmp2 + 1;
    return interpolate(num, closure_1[tmp2], closure_1[sum], closure_0[tmp2], closure_0[sum], easing, extend, extend);
  };
}
function interpolate(arg0, arg1, arg2, arg3, arg4, fn, arg6, arg7) {
  let tmp = arg0;
  if (arg0 < arg1) {
    if (arg6 === "identity") {
      return arg0;
    } else {
      tmp = arg1;
      if (arg6 !== "clamp") {
        tmp = arg0;
      }
    }
  }
  let tmp2 = tmp;
  if (tmp > arg2) {
    if (arg7 === "identity") {
      return tmp;
    } else {
      tmp2 = arg2;
      if (arg7 !== "clamp") {
        tmp2 = tmp;
      }
    }
  }
  if (arg3 === arg4) {
    return arg3;
  } else if (arg1 === arg2) {
    return arg0 <= arg1 ? arg3 : arg4;
  } else {
    let diff;
    let sum;
    if (arg1 === -Infinity) {
      diff = -tmp2;
    } else {
      const _Infinity = Infinity;
      if (arg2 === Infinity) {
        diff = tmp2 - arg1;
      } else {
        diff = (tmp2 - arg1) / (arg2 - arg1);
      }
    }
    const tmp6 = fn(diff);
    if (arg3 === -Infinity) {
      sum = -tmp6;
    } else {
      const _Infinity2 = Infinity;
      if (arg4 === Infinity) {
        sum = tmp6 + arg3;
      } else {
        sum = tmp6 * (arg4 - arg3) + arg3;
      }
    }
    return sum;
  }
}
function mapStringToNumericComponents(str) {
  let items;
  let num = module_92.default(str);
  let tmp = num == null;
  const _default = invariant.default;
  if (!tmp) {
    tmp = typeof num !== "object";
  }
  _default(tmp, "PlatformColors are not supported");
  if (typeof num === "number") {
    if (!num) {
      num = 0;
    }
    const obj2 = { isColor: true, components: items };
    items = [(num & 4278190080) >>> 24, (num & 16711680) >>> 16, (num & 65280) >>> 8, (num & 255) / 255];
    return obj2;
  } else {
    const items1 = [];
    let match = regex.exec(str);
    let num2 = 0;
    let num3 = 0;
    while (match != null) {
      if (match.index > num2) {
        let arr = items1.push(str.substring(num2, match.index));
      }
      let _parseFloat = parseFloat;
      let arr2 = items1.push(parseFloat(match[0]));
      num2 = match.index + match[0].length;
      match = regex.exec(str);
      num3 = num2;
    }
    invariant.default(items1.length > 0, "outputRange must contain color or value with numeric component");
    if (num3 < str.length) {
      items1.push(str.substring(num3, str.length));
    }
    return { isColor: false, components: items1 };
  }
}
function createStringInterpolation(outputRange) {
  let closure_0 = outputRange;
  invariant.default(outputRange.outputRange.length >= 2, "Bad output range");
  outputRange = outputRange.outputRange;
  let mapped = outputRange.map(mapStringToNumericComponents);
  const isColor = mapped[0].isColor;
  const mapped1 = mapped.map((components) => {
    let found;
    components = components.components;
    if (isColor) {
      found = components;
    } else {
      found = components.filter((item) => typeof item === "number");
    }
    return found;
  });
  const first = mapped1[0];
  let closure_4 = first.map((item, index) => {
    let closure_0 = index;
    const obj = {};
    const merged = Object.assign(closure_0);
    obj["outputRange"] = mapped1.map((item) => item[closure_0]);
    return createNumericInterpolation(obj);
  });
  return isColor ? ((arg0) => {
    let closure_0 = arg0;
    mapped = closure_4.map((fn, index) => {
      let rounded;
      const tmp = fn(closure_0);
      if (index < 3) {
        const _Math2 = Math;
        rounded = Math.round(tmp);
      } else {
        const _Math = Math;
        rounded = Math.round(tmp * 1000) / 1000;
      }
      return rounded;
    });
    return "rgba(" + mapped[0] + ", " + mapped[1] + ", " + mapped[2] + ", " + mapped[3] + ")";
  }) : ((arg0) => {
    let closure_1;
    let closure_0 = arg0;
    mapped = closure_4.map((fn) => fn(closure_0));
    let c2 = 0;
    const components = mapped[0].components;
    mapped = components.map((item) => {
      let tmp = item;
      if (typeof item === "number") {
        let closure_2 = tmp4 + 1;
        tmp = closure_1[tmp4];
      }
      return tmp;
    });
    return mapped.join("");
  });
}
function findRange(arg0, arg1) {
  let num = 1;
  let num2 = 1;
  if (1 < arg1.length - 1) {
    num2 = num;
    while (arg1[num] < arg0) {
      num = num + 1;
      num2 = num;
      if (num >= arg1.length - 1) {
        break;
      }
    }
  }
  return num2 - 1;
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _superPropGet = _interopDefault(_superPropGet2);
const _inherits = _interopDefault(_inherits2);
const get_nativeEventEmitter2 = _interopDefault(get_nativeEventEmitter);
const module_92 = _interopDefault(_mod92);
const module_88 = _interopDefault(_mod88);
const module_336 = _interopDefault(_mod336);
const module_338 = _interopDefault(_mod338);
const invariant = _interopDefault(invariant2);
const re10 = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g;
let closure_11 = ((module_338) => {
  class AnimatedInterpolation {
    constructor(_parent, _config) {
      AnimatedInterpolation.default(this, AnimatedInterpolation);
      const items = [_config];
      const defaultResult1 = _callSuper.default(this, AnimatedInterpolation, items);
      defaultResult1._parent = _parent;
      defaultResult1._config = _config;
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(AnimatedInterpolation, module_338);
  const entry = {
    key: "_getInterpolation",
    value: function _getInterpolation() {
      const self = this;
      if (!this._interpolation) {
        const _config = self._config;
        if (_config.outputRange) {
          if (typeof _config.outputRange[0] === "string") {
            self._interpolation = createStringInterpolation(_config);
          }
        }
        self._interpolation = createNumericInterpolation(_config);
      }
      return self._interpolation;
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "__makeNative",
    value: function __makeNative(arg0) {
      const _parent = this._parent;
      _parent.__makeNative(arg0);
      const items = [arg0];
      _superPropGet.default(AnimatedInterpolation, "__makeNative", this, 3)(items);
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "__getValue",
    value: function __getValue() {
      const _parent = this._parent;
      const __getValueResult = _parent.__getValue();
      invariant.default(typeof __getValueResult === "number", "Cannot interpolate an input which is not a number.");
      return this._getInterpolation()(__getValueResult);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "interpolate",
    value: function interpolate(_config) {
      const tmp = new AnimatedInterpolation(this, _config);
      return tmp;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "__attach",
    value: function __attach() {
      const _parent = this._parent;
      _parent.__addChild(this);
      _superPropGet.default(AnimatedInterpolation, "__attach", this, 3)([]);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "__detach",
    value: function __detach() {
      const _parent = this._parent;
      _parent.__removeChild(this);
      _superPropGet.default(AnimatedInterpolation, "__detach", this, 3)([]);
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "__getNativeConfig",
    value: function __getNativeConfig() {
      let c0;
      const self = this;
      const outputRange = this._config.outputRange;
      outputType = null;
      let mapped = outputRange;
      if (typeof outputRange[0] === "string") {
        mapped = outputRange.map((item) => {
          const defaultResult = module_88.default(item);
          if (typeof defaultResult === "number") {
            const color = "color";
            return defaultResult;
          } else {
            const _default = closure_2_5.default;
            return _default.transformDataType(item);
          }
        });
      }
      const obj = { inputRange: self._config.inputRange, outputRange: mapped, outputType, extrapolateLeft: self._config.extrapolateLeft || self._config.extrapolate || "extend", extrapolateRight: self._config.extrapolateRight || self._config.extrapolate || "extend", type: "interpolation", debugID: self.__getDebugID() };
      return obj;
    }
  };
  items[6] = entry6;
  return _createClass.default(AnimatedInterpolation, items);
})(module_338.default);

export default closure_11;
