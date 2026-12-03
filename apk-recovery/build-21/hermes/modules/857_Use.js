// Module ID: 857
// Function ID: 9390
// Name: Use
// Dependencies: [8, 9, 14, 19, 114, 795, 805, 784, 858, 288]

// Module 857 (Use)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGUse2 from "RNSVGUse" /* 858 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import warnOnce from "warnOnce" /* 805 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGUse = _interopDefault(RNSVGUse2);
const tmp5 = ((multiplyMatrices) => {
  let idPattern;
  class Use {
    constructor() {
      Use.default(this, Use);
      return _callSuper.default(this, Use, arguments);
    }
  }
  _inherits.default(Use, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let children;
      let height;
      let width;
      let x;
      let y;
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      let str = props.href;
      ({ children, x, y, width, height } = props);
      if (str === undefined) {
        str = props.xlinkHref;
      }
      const match = str && str.match(idPattern.idPattern);
      if (!(match && match[1])) {
        const _console = console;
        console.warn(`Invalid \`href\` prop for \`Use\` element, expected a href like "#id", but got: "${str}"`);
      }
      const jsx = React.jsx;
      const obj = { href: match && match[1], x, y, width, height };
      const obj2 = { ref };
      const merged = Object.assign(propsAndStyles.withoutXY(this, props));
      const merged1 = Object.assign(obj);
      obj2["children"] = children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Use, items);
})(multiplyMatrices.default);
let closure_8 = tmp5;
tmp5.displayName = "Use";
tmp5.defaultProps = { x: 0, y: 0, width: 0, height: 0 };

export default closure_8;
