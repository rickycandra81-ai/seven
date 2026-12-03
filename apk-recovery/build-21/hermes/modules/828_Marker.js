// Module ID: 828
// Function ID: 9232
// Name: Marker
// Dependencies: [8, 9, 14, 19, 114, 820, 784, 829, 288]

// Module 828 (Marker)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod820 from "module_820" /* 820 */;
import RNSVGMarker2 from "RNSVGMarker" /* 829 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_820 = _interopDefault(_mod820);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGMarker = _interopDefault(RNSVGMarker2);
const tmp5 = ((multiplyMatrices) => {
  class Marker {
    constructor() {
      Marker.default(this, Marker);
      return _callSuper.default(this, Marker, arguments);
    }
  }
  _inherits.default(Marker, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let children;
      let markerHeight;
      let markerWidth;
      let preserveAspectRatio;
      let viewBox;
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      const obj = { name: props.id, refX: props.refX, refY: props.refY, markerUnits: props.markerUnits, orient: String(props.orient), markerWidth, markerHeight };
      ({ viewBox, preserveAspectRatio, markerWidth, markerHeight, children } = props);
      const jsx = React.jsx;
      const obj2 = { ref };
      const merged = Object.assign(obj);
      const merged1 = Object.assign(module_820.default({ viewBox, preserveAspectRatio }));
      obj2["children"] = children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Marker, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Marker";
tmp5.defaultProps = { refX: 0, refY: 0, orient: "0", markerWidth: 3, markerHeight: 3, markerUnits: "strokeWidth" };

export default closure_7;
