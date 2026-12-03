// Module ID: 587
// Function ID: 7061
// Dependencies: [76, 114, 588, 288]

// Module 587
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import RNCSafeAreaView2 from "RNCSafeAreaView" /* 588 */;
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let edges;

let closure_0 = ["edges"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
let react = react_mod;
react = _interopNamespace(react);
const RNCSafeAreaView = _interopDefault(RNCSafeAreaView2);
let closure_5 = { top: "additive", left: "additive", bottom: "additive", right: "additive" };
let closure_6 = react.forwardRef((edges, arg1) => {
  edges = edges.edges;
  const items = [edges];
  let obj = {};
  const defaultResult = _objectWithoutProperties.default(edges, edges);
  const memo = react.useMemo(() => {
    let str;
    let str2;
    let str3;
    let str4;
    if (edges == null) {
      return closure_1_5;
    } else {
      let rect;
      const _Array = Array;
      if (Array.isArray(edges)) {
        rect = arr.reduce((acc, item) => {
          acc[item] = "additive";
          return acc;
        }, {});
      } else {
        rect = arr;
      }
      const obj = { top: str, right: str2, bottom: str3, left: str4 };
      str = rect.top;
      if (str == null) {
        str = "off";
      }
      str2 = rect.right;
      if (str2 == null) {
        str2 = "off";
      }
      str3 = rect.bottom;
      if (str3 == null) {
        str3 = "off";
      }
      str4 = rect.left;
      if (str4 == null) {
        str4 = "off";
      }
      return obj;
    }
  }, items);
  const jsx = Fragment.jsx;
  const merged = Object.assign(defaultResult);
  obj["edges"] = memo;
  obj["ref"] = arg1;
  return <_default />;
});

export const SafeAreaView = closure_6;
