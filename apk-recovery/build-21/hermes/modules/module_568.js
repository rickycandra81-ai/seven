// Module ID: 568
// Function ID: 6912
// Dependencies: [38, 114]
// Exports: useEvent

// Module 568
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react_mod from "react" /* 114 */;

let tmp3;
function useEventListener(arg0, arg1, current) {
  let closure_1;
  let closure_0 = arg0;
  react = arg1;
  const ref = react.useRef(current);
  ref.current = current;
  let items = [arg0, arg1, ref];
  const effect = react.useEffect(() => {
    closure_0 = closure_0.addListener(closure_1, function callback() {
      const items = [...arguments];
      return ref.current.apply(items);
    });
    return () => closure_0.remove();
  }, items);
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  tmp3 = { default: _slicedToArray };
  const obj = { default: _slicedToArray };
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let react = react_mod;

export function useEvent(arg0, arg1) {
  let closure_0;
  let tmp = null;
  if (arguments.length > 2) {
    tmp = null;
    if (arguments[2] !== undefined) {
      tmp = arguments[2];
    }
  }
  const defaultResult = _slicedToArray.default(react.useState(tmp), 2);
  _slicedToArray = defaultResult[1];
  const first = defaultResult[0];
  useEventListener(arg0, arg1, function listener(arg0) {
    return closure_0(arg0);
  });
  return first;
}
export { useEventListener };
