// Module ID: 354
// Function ID: 5160
// Name: react
// Dependencies: [114]

// Module 354 (react)
import react_mod from "react" /* 114 */;

function useRefEffect(arg0) {
  let closure_0;
  react = arg0;
  const ref = react.useRef(undefined);
  const items = [arg0];
  return react.useCallback((arg0) => {
    if (ref.current) {
      ref.current();
      ref.current = undefined;
    }
    if (arg0 != null) {
      ref.current = closure_0(arg0);
    }
  }, items);
}
let react = react_mod;

export default useRefEffect;
