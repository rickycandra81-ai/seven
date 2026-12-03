// Module ID: 784
// Function ID: 8749
// Name: multiplyMatrices
// Dependencies: [14, 19, 8, 9, 114, 785, 786, 74, 788, 789]

// Module 784 (multiplyMatrices)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod785 from "module_785" /* 785 */;
import _mod786 from "module_786" /* 786 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_788 from "module_788" /* 788 */;

let BrushProperties, closure_0, defaultResult, defaultResult1, defaultResult2;

function multiplyMatrices(arg0, arg1) {
  let a;
  let a2;
  let b;
  let b2;
  let c;
  let c2;
  let d;
  let d2;
  let e;
  let f;
  ({ a, b, c, d } = arg0);
  ({ a: a2, b: b2, c: c2, d: d2, e, f } = arg1);
  return { a: a * a2 + c * b2, c: a * c2 + c * d2, e: a * e + c * f + arg0.e, b: b * a2 + d * b2, d: b * c2 + d * d2, f: b * e + d * f + arg0.f };
}
function invert(arg0) {
  let a;
  let b;
  let c;
  let d;
  let e;
  let f;
  ({ a, b, c, d, e, f } = arg0);
  const diff = a * d - b * c;
  return { a: d / diff, b: -b / diff, c: -c / diff, d: a / diff, e: (c * f - d * e) / diff, f: -a * f - b * e / diff };
}
function _matrixTransform(arg0, arg1) {
  let x;
  let y;
  ({ x, y } = arg1);
  const point = { x: arg0.a * x + arg0.c * y + arg0.e, y: arg0.b * x + arg0.d * y + arg0.f };
  return point;
}
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_785 = _interopDefault(_mod785);
const module_786 = _interopDefault(_mod786);
let closure_10 = Math.PI / 180;
let closure_11 = (() => {
  class SVGMatrix {
    constructor(arg0) {
      const self = this;
      _classCallCheck.default(this, SVGMatrix);
      if (arg0) {
        ({ a: self.a, b: self.b, c: self.c, d: self.d, e: self.e, f: self.f } = arg0);
      } else {
        self.a = 1;
        self.b = 0;
        self.c = 0;
        self.d = 1;
        self.e = 0;
        self.f = 0;
      }
    }
  }
  const entry = {
    key: "multiply",
    value: function multiply(arg0) {
      const tmp = new SVGMatrix(multiplyMatrices(this, arg0));
      return tmp;
    }
  };
  const items = [entry, , , , , , , , , , ];
  const entry1 = {
    key: "inverse",
    value: function inverse() {
      const tmp = new SVGMatrix(invert(this));
      return tmp;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "translate",
    value: function translate(e, f) {
      const obj = { a: 1, b: 0, c: 0, d: 1, e, f };
      const tmp = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp;
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "scale",
    value: function scale(a) {
      const obj = { a, b: 0, c: 0, d: a, e: 0, f: 0 };
      const tmp = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "scaleNonUniform",
    value: function scaleNonUniform(a, d) {
      const obj = { a, b: 0, c: 0, d, e: 0, f: 0 };
      const tmp = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp;
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "rotate",
    value: function rotate(arg0) {
      const cosResult = Math.cos(closure_1_10 * arg0);
      const sinResult = Math.sin(closure_1_10 * arg0);
      const obj = { a: cosResult, b: sinResult, c: -sinResult, d: cosResult, e: 0, f: 0 };
      const tmp3 = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp3;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "rotateFromVector",
    value: function rotateFromVector(arg0, arg1) {
      const atan2Result = Math.atan2(arg1, arg0);
      const cosResult = Math.cos(closure_1_10 * atan2Result);
      const sinResult = Math.sin(closure_1_10 * atan2Result);
      const obj = { a: cosResult, b: sinResult, c: -sinResult, d: cosResult, e: 0, f: 0 };
      const tmp4 = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp4;
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "flipX",
    value: function flipX() {
      const tmp = new SVGMatrix(multiplyMatrices(this, { a: -1, b: 0, c: 0, d: 1, e: 0, f: 0 }));
      return tmp;
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "flipY",
    value: function flipY() {
      const tmp = new SVGMatrix(multiplyMatrices(this, { a: 1, b: 0, c: 0, d: -1, e: 0, f: 0 }));
      return tmp;
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "skewX",
    value: function skewX(arg0) {
      const obj = { a: 1, b: 0, c: Math.tan(closure_1_10 * arg0), d: 1, e: 0, f: 0 };
      const tmp = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp;
    }
  };
  items[9] = entry9;
  const entry10 = {
    key: "skewY",
    value: function skewY(arg0) {
      const obj = { a: 1, b: Math.tan(closure_1_10 * arg0), c: 0, d: 1, e: 0, f: 0 };
      const tmp = new SVGMatrix(multiplyMatrices(this, obj));
      return tmp;
    }
  };
  items[10] = entry10;
  return _createClass.default(SVGMatrix, items);
})();
let closure_12 = (() => {
  class SVGPoint {
    constructor(arg0) {
      const self = this;
      _classCallCheck.default(this, SVGPoint);
      if (arg0) {
        ({ x: self.x, y: self.y } = arg0);
      } else {
        self.x = 0;
        self.y = 0;
      }
    }
  }
  const entry = {
    key: "matrixTransform",
    value: function matrixTransform(arg0) {
      const tmp = new SVGPoint(_matrixTransform(arg0, this));
      return tmp;
    }
  };
  const items = [entry];
  return _createClass.default(SVGPoint, items);
})();
const obj6 = {
  createSVGPoint() {
    const tmp = new closure_12();
    return tmp;
  },
  createSVGMatrix() {
    const tmp = new closure_11();
    return tmp;
  }
};
const tmp8 = ((Component) => {
  class Shape {
    constructor(arg0) {
      defaultResult = closure_1_4.default(this, closure_0);
      items = [];
      items[0] = Component;
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.root = null;
      defaultResult1.refMethod = (root) => {
        defaultResult1.root = root;
      };
      defaultResult1.setNativeProps = (obj) => {
        for (const key10004 in obj) {
          BrushProperties = BrushProperties.BrushProperties;
          if (!BrushProperties.includes(key10004)) {
            continue;
          } else {
            obj[key10004] = module_786.default(obj[key10004]);
            continue;
          }
          continue;
        }
        const root = defaultResult1.root;
        if (root != null) {
          root.setNativeProps(obj);
        }
      };
      defaultResult1.getBBox = (arg0) => {
        const tmp = arg0 || {};
        const fill = tmp.fill;
        let flag = true;
        if (fill !== undefined) {
          flag = fill;
        }
        const stroke = tmp.stroke;
        let flag2 = true;
        if (stroke !== undefined) {
          flag2 = stroke;
        }
        const markers = tmp.markers;
        let flag3 = true;
        if (markers !== undefined) {
          flag3 = markers;
        }
        const clipped = tmp.clipped;
        let flag4 = true;
        if (clipped !== undefined) {
          flag4 = clipped;
        }
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const obj = { fill: flag, stroke: flag2, markers: flag3, clipped: flag4 };
        const _default = Shape(dependencyMap[9]).default;
        return _default.getBBox(findNodeHandleResult, obj);
      };
      defaultResult1.getCTM = () => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        const tmp2 = new closure_2_11(_default.getCTM(findNodeHandleResult));
        return tmp2;
      };
      defaultResult1.getScreenCTM = () => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        const tmp2 = new closure_2_11(_default.getScreenCTM(findNodeHandleResult));
        return tmp2;
      };
      defaultResult1.isPointInFill = (arg0) => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        return _default.isPointInFill(findNodeHandleResult, arg0);
      };
      defaultResult1.isPointInStroke = (arg0) => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        return _default.isPointInStroke(findNodeHandleResult, arg0);
      };
      defaultResult1.getTotalLength = () => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        return _default.getTotalLength(findNodeHandleResult);
      };
      defaultResult1.getPointAtLength = (length) => {
        const findNodeHandleResult = closure_2_8.findNodeHandle(defaultResult1.root);
        const _default = Shape(dependencyMap[9]).default;
        const obj = { length };
        const tmp2 = new closure_2_12(_default.getPointAtLength(findNodeHandleResult, obj));
        return tmp2;
      };
      defaultResult2 = closure_1_6.default(defaultResult1);
      return defaultResult1;
    }
  }
  _inherits.default(Shape, Component);
  const entry = {
    key: "getNativeScrollRef",
    value: function getNativeScrollRef() {
      return this.root;
    }
  };
  let items = [entry];
  return _createClass.default(Shape, items);
})(react.Component);
let closure_14 = tmp8;
tmp8.prototype.ownerSVGElement = obj6;
const SVGMatrix_export = closure_11;
const SVGPoint_export = closure_12;

export { multiplyMatrices };
export { invert };
export { SVGMatrix_export as SVGMatrix };
export const matrixTransform = _matrixTransform;
export { SVGPoint_export as SVGPoint };
export const ownerSVGElement = obj6;
export default closure_14;
