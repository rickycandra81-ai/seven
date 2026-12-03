// Module ID: 837
// Function ID: 9278
// Name: Polygon
// Dependencies: [8, 9, 14, 19, 114, 833, 784, 838, 288]

// Module 837 (Polygon)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import Path2 from "Path" /* 833 */;
import _mod838 from "module_838" /* 838 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let array, closure_0, defaultResult, defaultResult1, length;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const Path = _interopDefault(Path2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const module_838 = _interopDefault(_mod838);
const tmp5 = ((multiplyMatrices) => {
  class Polygon {
    constructor() {
      defaultResult = Polygon.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.setNativeProps = (points) => {
        points = points.points;
        if (points) {
          const _HermesInternal = HermesInternal;
          points.d = "M" + module_838.default(points) + "z";
        }
        if (defaultResult1.root) {
          const root = defaultResult1.root;
          root.setNativeProps(points);
        }
      };
      return defaultResult1;
    }
  }
  _inherits.default(Polygon, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      const props = this.props;
      const points = props.points;
      let combined = points;
      const jsx = React.jsx;
      if (points) {
        const _HermesInternal = HermesInternal;
        combined = "M" + module_838.default(points) + "z";
      }
      const merged = Object.assign(props);
      return <_default ref={this.refMethod} d={combined} />;
    }
  };
  let items = [entry];
  return _createClass.default(Polygon, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Polygon";
tmp5.defaultProps = { points: "" };

export default closure_7;
