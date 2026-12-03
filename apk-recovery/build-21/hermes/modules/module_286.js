// Module ID: 286
// Function ID: 3853
// Dependencies: [112, 78, 287, 114, 288]

// Module 286
import _mod78 from "module_78" /* 78 */;
import View2 from "View" /* 112 */;
import "react";
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

const View = _interopDefault(View2);
const module_78 = _interopDefault(_mod78);
let _default = module_78.default;
const root = _default.create({ root: { flex: 1 } });
function AppContainer(rootTag) {
  let WrapperComponent;
  let children;
  let rootViewStyle;
  ({ children, WrapperComponent, rootViewStyle } = rootTag);
  let jsxResult = children;
  rootTag = rootTag.rootTag;
  if (WrapperComponent != null) {
    jsxResult = <WrapperComponent initialProps={tmp2} fabric={tmp === true}>{children}</WrapperComponent>;
  }
  const jsx = Fragment.jsx;
  const Provider = react.RootTagContext.Provider;
  const jsx2 = Fragment.jsx;
  const _default = View.default;
  const obj3 = { style: rootViewStyle, pointerEvents: "box-none", children: jsxResult };
  if (!rootViewStyle) {
    rootViewStyle = root.root;
  }
  return <Provider value={react.createRootTag(rootTag)}>{jsx2(_default, obj3)}</Provider>;
}

export default AppContainer;
