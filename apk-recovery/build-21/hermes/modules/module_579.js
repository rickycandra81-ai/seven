// Module ID: 579
// Function ID: 6993
// Dependencies: [38, 114, 571]

// Module 579
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react_mod from "react" /* 114 */;
import module_571 from "module_571" /* 571 */;

let tmp4;
function isMapLoaded(item) {
  let loaded;
  if (typeof item === "string") {
    return module_571.isLoaded(item);
  } else {
    const _Object = Object;
    const keys = Object.keys(item);
    return keys.every((item) => loaded.isLoaded(item));
  }
}
function useRuntimeFonts(item) {
  let closure_1;
  _slicedToArray = item;
  const defaultResult = _slicedToArray.default(react.useState(isMapLoaded(item)), 2);
  react = defaultResult[1];
  const first = defaultResult[0];
  const defaultResult1 = _slicedToArray.default(react.useState(null), 2);
  let closure_2 = defaultResult1[1];
  const first1 = defaultResult1[0];
  const effect = react.useEffect(() => {
    let c0 = true;
    const async = closure_2.loadAsync(c0);
    const nextPromise = async.then(() => {
      const tmp = c0;
      if (tmp) {
        closure_1_1(true);
      }
    });
    nextPromise.catch((error) => {
      const tmp = c0;
      if (tmp) {
        closure_1_2(error);
      }
    });
    return () => {
      c0 = false;
    };
  }, []);
  const items = [first, first1];
  return items;
}
function useStaticFonts(arg0) {
  const async = module_571.loadAsync(arg0);
  return [true, null];
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  tmp4 = { default: _slicedToArray };
  const obj2 = { default: _slicedToArray };
} else {
  tmp4 = _slicedToArray;
}
_slicedToArray = tmp4;
let react = react_mod;
if (typeof window === "undefined") {
  useRuntimeFonts = useStaticFonts;
}

export const useFonts = useRuntimeFonts;
