// Module ID: 855
// Function ID: 9379
// Name: TextPath
// Dependencies: [76, 8, 9, 14, 19, 114, 800, 795, 816, 805, 784, 851, 856, 288]

// Module 855 (TextPath)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import extractFont2 from "extractFont" /* 816 */;
import TSpan2 from "TSpan" /* 851 */;
import RNSVGTextPath2 from "RNSVGTextPath" /* 856 */;
import react from "react" /* 114 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import warnOnce from "warnOnce" /* 805 */;
import Fragment from "Fragment" /* 288 */;

let array, defaultResult1, length;

let closure_0 = ["children", "xlinkHref", "href", "startOffset", "method", "spacing", "side", "alignmentBaseline", "midLine"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const extractFont = _interopDefault(extractFont2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const TSpan = _interopDefault(TSpan2);
const RNSVGTextPath = _interopDefault(RNSVGTextPath2);
const tmp5 = ((multiplyMatrices) => {
  class TextPath {
    constructor() {
      defaultResult = closure_1_2.default(this, closure_0);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_4.default(this, closure_0, items);
      closure_0 = defaultResult1;
      defaultResult1.setNativeProps = (matrix) => {
        const defaultResult = !matrix.matrix && transformsArrayToProps.default(matrix);
        if (defaultResult) {
          matrix.matrix = defaultResult;
        }
        const merged = Object.assign(matrix, warnOnce.pickNotNil(extractFont.default(matrix, true)));
        if (defaultResult1.root) {
          const root = defaultResult1.root;
          root.setNativeProps(matrix);
        }
      };
      return defaultResult1;
    }
  }
  let defaultResult = _inherits.default(TextPath, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let alignmentBaseline;
      let children;
      let href;
      let method;
      let midLine;
      let side;
      let spacing;
      const self = this;
      const props = this.props;
      ({ children, href } = props);
      if (href === undefined) {
        href = props.xlinkHref;
      }
      const startOffset = props.startOffset;
      let num = 0;
      if (startOffset !== undefined) {
        num = startOffset;
      }
      ({ method, spacing, side, alignmentBaseline, midLine } = props);
      let match = href;
      const defaultResult = _objectWithoutProperties.default(props, TextPath);
      if (href) {
        match = href.match(warnOnce.idPattern);
      }
      if (match && match[1]) {
        const withoutXYResult = propsAndStyles.withoutXY(self, defaultResult);
        const _Object = Object;
        const obj2 = { children };
        const obj3 = { href: match && match[1], startOffset: num, method, spacing, side, alignmentBaseline, midLine };
        const merged = Object.assign(withoutXYResult, extractFont.default(obj2, true), obj3);
        withoutXYResult.ref = self.refMethod;
        const jsx = React.jsx;
        const merged1 = Object.assign(withoutXYResult);
        return <_default />;
      } else {
        const _console = console;
        console.warn(`Invalid \`href\` prop for \`TextPath\` element, expected a href like "#id", but got: "${href}"`);
        return <TSpan.default ref={self.refMethod}>{children}</TSpan.default>;
      }
    }
  };
  let items = [entry];
  return _createClass.default(TextPath, items);
})(multiplyMatrices.default);
let closure_13 = tmp5;
tmp5.displayName = "TextPath";

export default closure_13;
