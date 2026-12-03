// Module ID: 435
// Function ID: 6049
// Dependencies: [38, 102, 114]

// Module 435
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod102 from "module_102" /* 102 */;
import react from "react" /* 114 */;

function useWindowDimensions() {
  let first;
  const defaultResult = first.default(react.useState(() => {
    const _default = closure_1.default;
    return _default.get("window");
  }), 2);
  first = defaultResult[0];
  let closure_1 = defaultResult[1];
  const items = [first];
  const effect = react.useEffect(() => {
    let _default2;
    function handleChange(event) {
      const _window = event.window;
      closure_1_1(_window);
    }
    const _default = closure_1.default;
    let closure_0 = _default.addEventListener("change", handleChange);
    const obj = { window: _default2.get("window") };
    _default2 = closure_1.default;
    handleChange(obj);
    return () => {
      closure_0.remove();
    };
  }, items);
  return first;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const module_102 = _interopDefault(_mod102);

export default useWindowDimensions;
