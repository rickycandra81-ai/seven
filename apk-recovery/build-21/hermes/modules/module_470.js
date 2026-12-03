// Module ID: 470
// Function ID: 6349
// Dependencies: [38, 78, 471, 130, 114, 288]
// Exports: createHiddenVirtualView

// Module 470
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod78 from "module_78" /* 78 */;
import nullthrows2 from "nullthrows" /* 130 */;
import VirtualView2 from "VirtualView" /* 471 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

function createVirtualView(arg0) {
  let closure_0 = arg0;
  let initialHidden = arg0 !== c6;
  return function VirtualView(arg0) {
    let children;
    let closure_1;
    let nativeID;
    let ref;
    let style;
    ({ style, onModeChange: closure_0 } = arg0);
    ({ children, nativeID, ref } = arg0);
    let defaultResult = closure_0.default(React.useState(closure_0), 2);
    const first = defaultResult[0];
    initialHidden = defaultResult[1];
    let composeResult = style;
    const jsx = React2.jsx;
    if (first !== closure_1_6) {
      const _Math = Math;
      const compose = initialHidden.default.compose;
      const obj2 = { height: Math.abs(nullthrows.default(first)) };
      composeResult = compose(style, obj2);
    }
    let tmp7 = null;
    if (first === closure_1_6) {
      tmp7 = children;
    }
    return <_default initialHidden={initialHidden} nativeID={nativeID} ref={ref} renderState={first !== closure_1_6 ? VirtualViewRenderState.None : VirtualViewRenderState.Rendered} style={composeResult} onModeChange={function handleModeChange(nativeEvent) {
      let height;
      const defaultResult = nullthrows.default(globalThis.VirtualViewMode.cast(nativeEvent.nativeEvent.mode));
      let bindResult = null;
      if (bindResult != null) {
        const obj = { mode: defaultResult, target: nativeEvent.currentTarget, targetRect: nativeEvent.nativeEvent.targetRect, thresholdRect: nativeEvent.nativeEvent.thresholdRect };
        bindResult = bindResult.bind(null, obj);
      }
      if (defaultResult === globalThis.VirtualViewMode.Visible) {
        height(closure_2_6);
        if (bindResult != null) {
          bindResult();
        }
      } else {
        if (defaultResult === globalThis.VirtualViewMode.Prerender) {
          React.startTransition(() => {
            height(closure_3_6);
            if (bindResult != null) {
              bindResult();
            }
          });
        } else {
          const VirtualViewMode2 = globalThis.VirtualViewMode;
          if (defaultResult === globalThis.VirtualViewMode.Hidden) {
            height = nativeEvent.nativeEvent.targetRect.height;
            React.startTransition(() => {
              height(height);
              if (bindResult != null) {
                bindResult();
              }
            });
          } else {
            const _Error = Error;
            throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + defaultResult);
          }
        }
      }
    }}>{tmp7}</_default>;
  };
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const module_78 = _interopDefault(_mod78);
const VirtualView = _interopDefault(VirtualView2);
const nullthrows = _interopDefault(nullthrows2);
let c6 = null;
let closure_7 = createVirtualView(null);
let closure_8 = {};

export default closure_7;
export function createHiddenVirtualView(arg0) {
  return createVirtualView(arg0);
}
export const _logs = closure_8;
