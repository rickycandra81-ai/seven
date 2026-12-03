// Module ID: 873
// Function ID: 9511
// Name: FeDropShadow
// Dependencies: [8, 9, 14, 19, 114, 874, 876, 878, 880, 881, 862, 867, 288]

// Module 873 (FeDropShadow)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import react2 from "react" /* 114 */;
import _mod862 from "module_862" /* 862 */;
import FeComposite2 from "FeComposite" /* 867 */;
import FeFlood2 from "FeFlood" /* 874 */;
import FeGaussianBlur2 from "FeGaussianBlur" /* 876 */;
import FeMerge2 from "FeMerge" /* 878 */;
import FeMergeNode2 from "FeMergeNode" /* 880 */;
import FeOffset2 from "FeOffset" /* 881 */;
import Fragment_mod from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const react = _interopDefault(react2);
const FeFlood = _interopDefault(FeFlood2);
const FeGaussianBlur = _interopDefault(FeGaussianBlur2);
const FeMerge = _interopDefault(FeMerge2);
const FeMergeNode = _interopDefault(FeMergeNode2);
const FeOffset = _interopDefault(FeOffset2);
const module_862 = _interopDefault(_mod862);
const FeComposite = _interopDefault(FeComposite2);
let Fragment = Fragment_mod;
const tmp4 = ((module_862) => {
  class FeDropShadow {
    constructor() {
      FeDropShadow.default(this, FeDropShadow);
      return _callSuper.default(this, FeDropShadow, arguments);
    }
  }
  _inherits.default(FeDropShadow, module_862);
  const entry = {
    key: "render",
    value: function render() {
      let dx;
      let dy;
      let items1;
      let result;
      const self = this;
      const props = this.props;
      const _in = props.in;
      let str = "SourceGraphic";
      const stdDeviation = props.stdDeviation;
      if (_in !== undefined) {
        str = _in;
      }
      ({ dx, dy, result } = props);
      const jsxs = React.jsxs;
      Fragment = react.default.Fragment;
      const items = [<FeGaussianBlur.default in={str} stdDeviation={stdDeviation} />, <FeOffset.default dx={dx} dy={dy} result="offsetblur" />, , , ];
      items[2] = <FeFlood.default floodColor={self.props.floodColor} floodOpacity={self.props.floodOpacity} />;
      items[3] = <FeComposite.default in2="offsetblur" operator="in" />;
      const jsxs2 = React.jsxs;
      const obj4 = { result, children: items1 };
      items1 = [, ];
      const _default = FeMerge.default;
      items1[0] = <FeMergeNode.default />;
      items1[1] = <FeMergeNode.default in={str} />;
      items[4] = jsxs2(_default, obj4);
      return <>{items}</>;
    }
  };
  let items = [entry];
  return _createClass.default(FeDropShadow, items);
})(module_862.default);
let closure_12 = tmp4;
tmp4.displayName = "FeDropShadow";
const obj2 = {};
const merged = Object.assign(tmp4.defaultPrimitiveProps);
tmp4.defaultProps = obj2;

export default closure_12;
