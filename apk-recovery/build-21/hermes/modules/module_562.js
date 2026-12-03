// Module ID: 562
// Function ID: 6891
// Dependencies: [38, 114, 522]
// Exports: useAssets

// Module 562
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react_mod from "react" /* 114 */;
import module_522 from "module_522" /* 522 */;

let tmp3;
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  tmp3 = { default: _slicedToArray };
  const obj = { default: _slicedToArray };
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let react = react_mod;

export function useAssets(arg0) {
  let closure_0;
  let closure_1;
  _slicedToArray = arg0;
  const defaultResult = _slicedToArray.default(react.useState(), 2);
  react = defaultResult[1];
  const first = defaultResult[0];
  const defaultResult1 = _slicedToArray.default(react.useState(), 2);
  let Asset = defaultResult1[1];
  const first1 = defaultResult1[0];
  const effect = react.useEffect(() => {
    Asset = Asset.Asset;
    const async = Asset.loadAsync(closure_0);
    const nextPromise = async.then(closure_1);
    nextPromise.catch(Asset);
  }, []);
  const items = [first, first1];
  return items;
}
