// Module ID: 283
// Function ID: 3841
// Dependencies: [239, 284, 58, 285, 279, 290, 144, 51, 114, 291, 288]

// Module 283
import invariant2 from "invariant" /* 51 */;
import _mod58 from "module_58" /* 58 */;
import react2 from "react" /* 114 */;
import _mod144 from "module_144" /* 144 */;
import _mod239 from "module_239" /* 239 */;
import coerceDisplayMode2 from "coerceDisplayMode" /* 279 */;
import _mod284 from "module_284" /* 284 */;
import react3 from "react" /* 285 */;
import react4 from "react" /* 290 */;
import module_291 from "module_291" /* 291 */;
import Fragment from "Fragment" /* 288 */;

function renderApplication(arg0, defaultResult, rootTag, WrapperComponent, rootViewStyle, fabric, arg6, internal_excludeLogBox, arg8, arg9, arg10) {
  let frozen;
  let jsx3;
  let obj3;
  let str;
  let _default = arg6;
  invariant.default(rootTag, "Expect to have a valid rootTag, instead got ", rootTag);
  if (arg6 == null) {
    _default = module_239.default;
  }
  const obj2 = { rootTag, fabric, WrapperComponent, rootViewStyle, initialProps: frozen, internal_excludeLogBox, children: jsx3(arg0, obj3) };
  frozen = defaultResult;
  const jsx = Fragment.jsx;
  const Provider = module_284.default.Provider;
  const jsx2 = Fragment.jsx;
  const _default2 = react.default;
  if (defaultResult == null) {
    const _Object = Object;
    frozen = Object.freeze({});
  }
  obj3 = {};
  jsx3 = Fragment.jsx;
  const merged = Object.assign(defaultResult);
  obj3["rootTag"] = rootTag;
  const jsxResult = <Provider value={_default}>{jsx2(_default2, obj2)}</Provider>;
  let jsx4Result = jsxResult;
  if (arg10) {
    jsx4Result = jsxResult;
    if (arg9 != null) {
      const obj4 = { mode: str, children: jsxResult };
      str = "hidden";
      const unstable_Activity = react.unstable_Activity;
      const jsx4 = Fragment.jsx;
      if (arg9 === coerceDisplayMode.default.VISIBLE) {
        str = "visible";
      }
      jsx4Result = jsx4(unstable_Activity, obj4);
    }
  }
  const BooleanResult = Boolean(fabric);
  _default.startTimespan("renderApplication_React_render");
  let str2 = "0";
  let str3 = "0";
  const setExtra = _default.setExtra;
  if (BooleanResult) {
    str3 = "1";
  }
  setExtra("usedReactConcurrentRoot", str3);
  const setExtra2 = _default.setExtra;
  if (fabric) {
    str2 = "1";
  }
  setExtra2("usedReactFabric", str2);
  _default.setExtra("usedReactProfiler", renderElement.isProfilingRenderer());
  renderElement = renderElement.renderElement;
  const obj5 = { element: jsx4Result, rootTag, useFabric: Boolean(fabric), useConcurrentRoot: BooleanResult };
  renderElement(obj5);
  if (!fabric) {
    module_58.default("[OSS][OldArchDeprecatedWarning]", "The app is running using the Legacy Architecture. The Legacy Architecture is deprecated and will be removed in a future version of React Native. Please consider migrating to the New Architecture. For more information, please see https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here");
  }
  _default.stopTimespan("renderApplication_React_render");
}
const module_239 = _interopDefault(_mod239);
const module_284 = _interopDefault(_mod284);
const module_58 = _interopDefault(_mod58);
_interopDefault(react3);
const coerceDisplayMode = _interopDefault(coerceDisplayMode2);
_interopDefault(react4);
let renderElement = _interopNamespace(_mod144);
const invariant = _interopDefault(invariant2);
const react = _interopNamespace(react2);

export default renderApplication;
