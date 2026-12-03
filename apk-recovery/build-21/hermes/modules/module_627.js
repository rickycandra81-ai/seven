// Module ID: 627
// Function ID: 7513
// Dependencies: [67, 628, 629]
// Exports: getDocumentAsync

// Module 627
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod628 from "module_628" /* 628 */;

async function _getDocumentAsync() {
  let defaultResult;
  if (arguments.length > 0) {
    let first;
    if (arguments[0] !== undefined) {
      first = arguments[0];
    }
    const type = first.type;
    let str = "*/*";
    if (type !== undefined) {
      str = type;
    }
    const copyToCacheDirectory = first.copyToCacheDirectory;
    let flag = true;
    if (copyToCacheDirectory !== undefined) {
      flag = copyToCacheDirectory;
    }
    const multiple = first.multiple;
    let flag2 = false;
    if (multiple !== undefined) {
      flag2 = multiple;
    }
    const base64 = first.base64;
    let flag3 = true;
    if (base64 !== undefined) {
      flag3 = base64;
    }
    let tmp = str;
    if (typeof str === "string") {
      const items = [str];
      tmp = items;
    }
    const obj = { type: tmp, copyToCacheDirectory: flag, multiple: flag2, base64: flag3 };
    const _default = module_628.default;
    return yield _default.getDocumentAsync(obj);
  }
  first = {};
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_628 = _interopDefault(_mod628);
let module_629 = module_629_mod;

export function getDocumentAsync() {
  return _getDocumentAsync(...arguments);
}
export * from "module_629";
