// Module ID: 393
// Function ID: 5694
// Dependencies: [38, 76, 394, 399, 81, 409, 78, 89, 356, 351, 419, 114, 288]

// Module 393
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import _mod81 from "module_81" /* 81 */;
import unstable_createAnimatedComponentWithAllowlist2 from "unstable_createAnimatedComponentWithAllowlist" /* 351 */;
import _mod356 from "module_356" /* 356 */;
import ScrollView2 from "ScrollView" /* 399 */;
import _mod409 from "module_409" /* 409 */;
import _mod419 from "module_419" /* 419 */;
import module_394 from "module_394" /* 394 */;
import get_Version from "get Version" /* 89 */;
import react from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let closure_0 = ["ref"];
let closure_1 = ["ref"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const ScrollView = _interopDefault(ScrollView2);
const module_81 = _interopDefault(_mod81);
const module_409 = _interopDefault(_mod409);
const module_78 = _interopDefault(_mod78);
const module_356 = _interopDefault(_mod356);
const unstable_createAnimatedComponentWithAllowlist = _interopDefault(unstable_createAnimatedComponentWithAllowlist2);
const module_419 = _interopDefault(_mod419);
function AnimatedScrollViewWithInvertedRefreshControl(ref) {
  ref = ref.ref;
  let defaultResult = _objectWithoutProperties.default(ref, closure_1);
  const items = [defaultResult];
  const memo = react.useMemo(() => {
    let obj2;
    let obj3;
    defaultResult = module_409.default(module_81.default(defaultResult.style));
    const obj = { intermediatePropsForRefreshControl: obj2, intermediatePropsForScrollView: obj3 };
    obj3 = {};
    const inner = defaultResult.inner;
    obj2 = { style: defaultResult.outer };
    const merged = Object.assign(defaultResult);
    obj3["style"] = inner;
    return obj;
  }, items);
  const intermediatePropsForScrollView = memo.intermediatePropsForScrollView;
  const defaultResult1 = _slicedToArray.default(module_419.default(memo.intermediatePropsForRefreshControl), 2);
  const first = defaultResult1[0];
  let obj = {};
  const cloneElement = react.cloneElement;
  const refreshControl = defaultResult.refreshControl;
  const tmp5 = defaultResult1[1];
  let merged = Object.assign(first);
  obj["ref"] = tmp5;
  const cloneElementResult = cloneElement(refreshControl, obj);
  const defaultResult2 = _slicedToArray.default(module_419.default(intermediatePropsForScrollView), 2);
  const first1 = defaultResult2[0];
  let obj2 = {};
  const jsx = Fragment.jsx;
  const defaultResult3 = module_356.default(defaultResult2[1], ref);
  const merged1 = Object.assign(first1);
  obj2["ref"] = defaultResult3;
  obj2["refreshControl"] = cloneElementResult;
  const _default2 = module_78.default;
  obj2["style"] = _default2.compose(first1.style, first.style);
  return <_default />;
}
let closure_13 = unstable_createAnimatedComponentWithAllowlist.default(ScrollView.default);
function AnimatedScrollViewWithOrWithoutInvertedRefreshControl(ref) {
  const defaultResult = _objectWithoutProperties.default(ref, closure_0);
  if (defaultResult.refreshControl != null) {
    if (defaultResult.style != null) {
      const obj2 = { scrollEventThrottle: 0.0001 };
      const jsx2 = Fragment.jsx;
      const merged = Object.assign(defaultResult);
      obj2["ref"] = ref.ref;
      obj2["refreshControl"] = defaultResult.refreshControl;
      return jsx2(AnimatedScrollViewWithInvertedRefreshControl, obj2);
    }
  }
  const jsx = Fragment.jsx;
  const obj = { scrollEventThrottle: 0.0001 };
  const merged1 = Object.assign(defaultResult);
  obj["ref"] = ref.ref;
  return <closure_13 scrollEventThrottle={0.0001} />;
}

export default AnimatedScrollViewWithOrWithoutInvertedRefreshControl;
