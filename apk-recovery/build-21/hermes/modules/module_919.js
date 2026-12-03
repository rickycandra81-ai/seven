// Module ID: 919
// Function ID: 10030
// Dependencies: [38, 114, 911, 915]
// Exports: useImage

// Module 919
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react from "react" /* 114 */;
import module_911 from "module_911" /* 911 */;
import module_915_mod from "resolveSources" /* 915 */;

let tmp3;
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let module_915 = module_915_mod;

export function useImage(uri) {
  let closure_3;
  if (arguments.length > 1) {
    let current;
    if (arguments[1] !== undefined) {
      current = arguments[1];
    }
    if (arguments.length > 2) {
      let items1;
      if (arguments[2] !== undefined) {
        items1 = arguments[2];
      }
      const source = module_915.resolveSource(uri);
      const defaultResult = current.default(source.useState(null), 2);
      const first = defaultResult[0];
      module_915 = defaultResult[1];
      const ref = source.useRef(current);
      ref.current = current;
      const items = [source.uri];
      const useEffect = source.useEffect;
      HermesBuiltin.arraySpread(items, items1, 1);
      const effect = useEffect(() => {
        function loadImage() {
          const Image = first.Image;
          const async = Image.loadAsync(loadImage, c0);
          const nextPromise = async.then((result) => {
            const tmp = closure_1_0;
            if (tmp) {
              closure_2_3(result);
            }
          });
          nextPromise.catch((error) => {
            const tmp = closure_1_0;
            if (tmp) {
              if (ref.current.onError) {
                current = ref.current;
                current.onError(error, closure_1_1);
              } else {
                const _console = console;
                const _HermesInternal = HermesInternal;
                console.error("Loading an image from '" + loadImage.uri + "' failed, use 'onError' option to handle errors and suppress this message");
                const _console2 = console;
                console.error(error);
              }
            }
          });
        }
        let c0 = true;
        const image = loadImage();
        return () => {
          c0 = false;
          const obj = first;
          if (first != null) {
            obj.release();
          }
        };
      }, items);
      return first;
    }
    items1 = [];
  }
  current = {};
}
