// Module ID: 547
// Function ID: 6805
// Name: react
// Dependencies: [114]
// Exports: useReleasingSharedObject

// Module 547 (react)
import react_mod from "react" /* 114 */;

let react = react_mod;

export function useReleasingSharedObject(fn, current) {
  react = fn;
  react.useRef(null);
  let closure_3 = react.useRef(false);
  const ref = react.useRef(current);
  if (ref.current == null) {
    ref.current = fn();
  }
  const memo = react.useMemo(() => {
    current = ref.current;
    const current1 = ref.current;
    let length;
    if (current1 != null) {
      length = current1.length;
    }
    length === current.length && current.every((item, index) => item === ref.current[index]);
    if (!current) {
      const current2 = ref.current;
      if (current2 != null) {
        current2.release();
      }
      const tmp7 = closure_0();
      ref.current = tmp7;
      ref.current = current;
      current = tmp7;
    }
    return current;
  }, current);
  const memo1 = react.useMemo(() => {
    closure_3.current = true;
  }, []);
  const effect = react.useEffect(() => {
    ref2.current = false;
    return () => {
      if (!ref2.current) {
        if (ref.current) {
          current = ref.current;
          current.release();
        }
      }
    };
  }, []);
  return memo;
}
