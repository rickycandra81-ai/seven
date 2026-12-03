// Module ID: 148
// Function ID: 1915
// Dependencies: [149, 150]

// Module 148
import _mod149 from "module_149" /* 149 */;
import parse from "parse" /* 150 */;

function convertHermesStack(arg0) {
  let virtualOffset0Based;
  const items = [];
  const iter = arg0.entries[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (nextResult.type !== "FRAME") {
      continue;
    } else {
      let _location = tmp2.location;
      let tmp11 = _location;
      let functionName = tmp2.functionName;
      if (_location.type !== "NATIVE") {
        if (tmp11.type !== "INTERNAL_BYTECODE") {
          let obj = { methodName: functionName, column: virtualOffset0Based };
          ({ sourceUrl: obj.file, line1Based: obj.lineNumber } = tmp11);
          let push = items.push;
          if (tmp11.type === "SOURCE") {
            virtualOffset0Based = tmp11.column1Based - 1;
          } else {
            virtualOffset0Based = tmp11.virtualOffset0Based;
          }
          let arr = push(obj);
          continue;
        }
        continue;
      }
      continue;
    }
    continue;
  }
  return items;
}
function parseErrorStack(arg0) {
  if (arg0 == null) {
    return [];
  } else {
    let obj = parse;
    const _Array = Array;
    let tmp4 = arg0;
    if (!Array.isArray(arg0)) {
      let mapped;
      if (global.HermesInternal) {
        mapped = convertHermesStack(closure_3(arg0));
      } else {
        const parsed = obj.parse(arg0);
        mapped = parsed.map((column) => {
          const obj = {};
          const merged = Object.assign(column);
          let diff = null;
          if (column.column != null) {
            diff = column.column - 1;
          }
          obj["column"] = diff;
          return obj;
        });
      }
      tmp4 = mapped;
    }
    return tmp4;
  }
}
let closure_3 = _mod149.default;

export default parseErrorStack;
