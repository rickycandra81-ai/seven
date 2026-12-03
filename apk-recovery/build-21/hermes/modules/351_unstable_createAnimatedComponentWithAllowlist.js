// Module ID: 351
// Function ID: 5117
// Name: unstable_createAnimatedComponentWithAllowlist
// Dependencies: [38, 76, 352, 80, 356, 114, 288]

// Module 351 (unstable_createAnimatedComponentWithAllowlist)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod80 from "module_80" /* 80 */;
import _mod352 from "module_352" /* 352 */;
import _mod356 from "module_356" /* 356 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let defaultResult, defaultResult1, first, items, jsx, memo, merged, merged1, obj, ref, style, style1;

function createAnimatedComponent(displayName) {
  return unstable_createAnimatedComponentWithAllowlist(displayName, null);
}
function unstable_createAnimatedComponentWithAllowlist(displayName, arg1) {
  let closure_1;
  closure_0 = displayName;
  _slicedToArray = module_352.default(arg1);
  class AnimatedComponent {
    constructor(arg0) {
      ref = displayName.ref;
      defaultResult = closure_1.default(style(closure_1_2.default(displayName, closure_0)), 2);
      first = defaultResult[0];
      ({ passthroughAnimatedPropExplicitValues, style } = first);
      style1 = undefined;
      defaultResult1 = closure_1_5.default(defaultResult[1], ref);
      if (passthroughAnimatedPropExplicitValues != null) {
        style1 = passthroughAnimatedPropExplicitValues.style;
      }
      style = style1;
      items = [, ];
      items[0] = style1;
      items[1] = style;
      obj = {};
      memo = closure_1_6.useMemo(function() { /* body not rendered: F5122 */ }, items);
      jsx = closure_1_7.jsx;
      merged = Object.assign(first);
      merged1 = Object.assign(passthroughAnimatedPropExplicitValues);
      obj["style"] = memo;
      obj["ref"] = defaultResult1;
      return jsx(style, obj);
    }
  }
  const tmp = displayName.displayName || "Anonymous";
  AnimatedComponent.displayName = "Animated(" + tmp + ")";
  return AnimatedComponent;
}
let closure_0 = ["ref"];
let _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_352 = _interopDefault(_mod352);
const module_80 = _interopDefault(_mod80);
const module_356 = _interopDefault(_mod356);

export default createAnimatedComponent;
export { unstable_createAnimatedComponentWithAllowlist };
