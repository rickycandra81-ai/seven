// Module ID: 866
// Function ID: 9458
// Name: FeFuncR
// Dependencies: [8, 9, 14, 19, 805, 862]

// Module 866 (FeFuncR)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod862 from "module_862" /* 862 */;
import warnOnce from "warnOnce" /* 805 */;

let defaultResult;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const tmp7 = ((arg0) => {
  class FeComponentTransferFunction {
    constructor() {
      let num;
      FeComponentTransferFunction.default(this, FeComponentTransferFunction);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, FeComponentTransferFunction, items);
      defaultResult1.channel = "UNKNOWN";
      return defaultResult1;
    }
  }
  _inherits.default(FeComponentTransferFunction, arg0);
  const entry = {
    key: "render",
    value: function render() {
      const result = warnOnce.warnUnimplementedFilter();
      return null;
    }
  };
  let items = [entry];
  return _createClass.default(FeComponentTransferFunction, items);
})(_mod862);
let closure_5 = tmp7;
tmp7.defaultProps = { type: "identity", tableValues: [], slope: 1, intercept: 0, amplitude: 1, exponent: 1, offset: 0 };
const tmp8 = ((arg0) => {
  class FeFuncR {
    constructor() {
      defaultResult = FeFuncR.default(this, FeFuncR);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, FeFuncR, items);
      defaultResult1.channel = "R";
      return defaultResult1;
    }
  }
  _inherits.default(FeFuncR, arg0);
  return _createClass.default(FeFuncR);
})(tmp7);
let closure_6 = tmp8;
tmp8.displayName = "FeFuncR";
const tmp9 = ((arg0) => {
  class FeFuncG {
    constructor() {
      defaultResult = FeFuncG.default(this, FeFuncG);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, FeFuncG, items);
      defaultResult1.channel = "G";
      return defaultResult1;
    }
  }
  _inherits.default(FeFuncG, arg0);
  return _createClass.default(FeFuncG);
})(tmp7);
let closure_7 = tmp9;
tmp9.displayName = "FeFuncG";
const tmp10 = ((arg0) => {
  class FeFuncB {
    constructor() {
      defaultResult = FeFuncB.default(this, FeFuncB);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, FeFuncB, items);
      defaultResult1.channel = "B";
      return defaultResult1;
    }
  }
  _inherits.default(FeFuncB, arg0);
  return _createClass.default(FeFuncB);
})(tmp7);
let closure_8 = tmp10;
tmp10.displayName = "FeFuncB";
const tmp11 = ((arg0) => {
  class FeFuncA {
    constructor() {
      defaultResult = FeFuncA.default(this, FeFuncA);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, FeFuncA, items);
      defaultResult1.channel = "A";
      return defaultResult1;
    }
  }
  _inherits.default(FeFuncA, arg0);
  return _createClass.default(FeFuncA);
})(tmp7);
let closure_9 = tmp11;
tmp11.displayName = "FeFuncA";
const FeFuncR_export = closure_6;
const FeFuncG_export = closure_7;
const FeFuncB_export = closure_8;
const FeFuncA_export = closure_9;

export default closure_5;
export { FeFuncR_export as FeFuncR };
export { FeFuncG_export as FeFuncG };
export { FeFuncB_export as FeFuncB };
export { FeFuncA_export as FeFuncA };
