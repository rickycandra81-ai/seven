// Module ID: 814
// Function ID: 9148
// Name: ForeignObject
// Dependencies: [8, 9, 14, 19, 114, 795, 815, 818, 288]

// Module 814 (ForeignObject)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import G2 from "G" /* 815 */;
import RNSVGForeignObject2 from "RNSVGForeignObject" /* 818 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const G = _interopDefault(G2);
const RNSVGForeignObject = _interopDefault(RNSVGForeignObject2);
const tmp5 = ((G) => {
  class ForeignObject {
    constructor() {
      ForeignObject.default(this, ForeignObject);
      return _callSuper.default(this, ForeignObject, arguments);
    }
  }
  _inherits.default(ForeignObject, G);
  const entry = {
    key: "render",
    value: function render() {
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      const size = { x: props.x, y: props.y, width: props.width, height: props.height };
      const children = props.children;
      const jsx = React.jsx;
      const obj = { ref };
      const merged = Object.assign(propsAndStyles.withoutXY(this, props));
      const merged1 = Object.assign(size);
      obj["children"] = children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(ForeignObject, items);
})(G.default);
let closure_7 = tmp5;
tmp5.displayName = "ForeignObject";
tmp5.defaultProps = { x: "0%", y: "0%", width: "100%", height: "100%" };

export default closure_7;
