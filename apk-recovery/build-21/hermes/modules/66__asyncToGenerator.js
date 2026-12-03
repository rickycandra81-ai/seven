// Module ID: 66
// Function ID: 1207
// Name: _asyncToGenerator
// Dependencies: [67, 68]
// Exports: buildAsyncRequire

// Module 66 (_asyncToGenerator)
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;
import module_68 from "module_68" /* 68 */;

let tmp3;
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  const obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;

export function buildAsyncRequire() {
  const map = new Map();
  return (() => {
    let closure_0 = map.default(async (arg0) => {
      if (obj) {
        return obj.resume();
      } else {
        const set = arg0;
        if (set.has(arg0)) {
          return set.get(arg0);
        } else {
          const bundleAsync = module_68.loadBundleAsync(arg0);
          const catchPromise = bundleAsync.catch((error) => {
            set.delete(set);
            throw error;
          });
          const result = set.set(arg0, catchPromise);
          return catchPromise;
        }
      }
    });
    return function universal_loadBundleAsync(arg0) {
      return closure_0(...arguments);
    };
  })();
}
