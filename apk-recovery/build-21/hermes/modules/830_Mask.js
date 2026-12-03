// Module ID: 830
// Function ID: 9243
// Name: Mask
// Dependencies: [8, 9, 14, 19, 114, 795, 826, 784, 831, 832, 288]

// Module 830 (Mask)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod826 from "module_826" /* 826 */;
import RNSVGMask2 from "RNSVGMask" /* 831 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import module_832 from "module_832" /* 832 */;
import Fragment from "Fragment" /* 288 */;

let maskType;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_826 = _interopDefault(_mod826);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGMask = _interopDefault(RNSVGMask2);
const tmp5 = ((multiplyMatrices) => {
  class Mask {
    constructor() {
      Mask.default(this, Mask);
      return _callSuper.default(this, Mask, arguments);
    }
  }
  _inherits.default(Mask, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let maskContentUnits;
      let maskUnits;
      let num;
      let num2;
      let str;
      let style;
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      ({ maskUnits, maskContentUnits, style } = props);
      const size = { x: props.x, y: props.y, width: props.width, height: props.height, maskUnits: num, maskContentUnits: num2, maskType: maskType[str] };
      num = 0;
      const children = props.children;
      if (maskUnits !== undefined) {
        num = module_826.default[maskUnits];
      }
      num2 = 1;
      if (maskContentUnits !== undefined) {
        num2 = module_826.default[maskContentUnits];
      }
      str = undefined;
      maskType = maskType.maskType;
      if (props != null) {
        str = props.maskType;
      }
      if (!str) {
        let maskType1;
        if (style != null) {
          maskType1 = style.maskType;
        }
        str = maskType1;
      }
      if (!str) {
        str = "luminance";
      }
      const jsx = React.jsx;
      const obj = { ref };
      const merged = Object.assign(propsAndStyles.withoutXY(this, props));
      const merged1 = Object.assign(size);
      obj["children"] = children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Mask, items);
})(multiplyMatrices.default);
let closure_9 = tmp5;
tmp5.displayName = "Mask";
tmp5.defaultProps = { x: "0%", y: "0%", width: "100%", height: "100%" };

export default closure_9;
