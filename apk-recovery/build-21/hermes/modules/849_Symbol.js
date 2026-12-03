// Module ID: 849
// Function ID: 9346
// Name: Symbol
// Dependencies: [8, 9, 14, 19, 114, 820, 784, 850, 288]

// Module 849 (Symbol)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import _mod820 from "module_820" /* 820 */;
import RNSVGSymbol2 from "RNSVGSymbol" /* 850 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_820 = _interopDefault(_mod820);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGSymbol = _interopDefault(RNSVGSymbol2);
const tmp5 = ((multiplyMatrices) => {
  class Symbol {
    constructor() {
      Symbol.default(this, Symbol);
      return _callSuper.default(this, Symbol, arguments);
    }
  }
  _inherits.default(Symbol, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      function ref(arg0) {
        return self.refMethod(arg0);
      }
      const self = this;
      const props = this.props;
      const children = props.children;
      const jsx = React.jsx;
      const obj = { name: props.id };
      const obj2 = { ref };
      const merged = Object.assign(obj);
      const merged1 = Object.assign(module_820.default(props));
      obj2["children"] = children;
      return <_default ref={ref} />;
    }
  };
  const items = [entry];
  return _createClass.default(Symbol, items);
})(multiplyMatrices.default);
let closure_7 = tmp5;
tmp5.displayName = "Symbol";

export default closure_7;
