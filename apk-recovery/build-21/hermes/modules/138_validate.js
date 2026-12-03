// Module ID: 138
// Function ID: 1853
// Name: validate
// Dependencies: [83]
// Exports: stringifyValidationResult, validate

// Module 138 (validate)
import _mod83 from "module_83" /* 83 */;

function accumulateDifferences(items, arr, arg2, arg3) {
  let items1;
  let tmp2;
  const keys = Object.keys();
  if (keys !== undefined) {
    let tmp4 = tmp2;
    while (keys[tmp] !== undefined) {
      let tmp36 = arg2[tmp5];
      if (arg3.hasOwnProperty(tmp5)) {
        let tmp11 = arg3[tmp5];
        let tmp13 = ifObject(tmp36);
        if (tmp13 != null) {
          let tmp15 = ifObject(tmp11);
          tmp4 = tmp15;
          if (tmp15 != null) {
            arr = arr.push(tmp5);
            let tmp31 = accumulateDifferences(items, arr, tmp13, tmp15);
            let arr2 = arr.pop();
            tmp2 = tmp15;
            continue;
          }
        }
        tmp2 = tmp4;
        if (tmp36 === tmp11) {
          continue;
        } else {
          tmp2 = tmp4;
          if (module_83.enableNativeCSSParsing()) {
            continue;
          } else {
            let obj2 = { path: items, type: "unequal", nativeValue: tmp36, staticValue: tmp11 };
            items = [];
            let push2 = items.push;
            let arraySpreadResult = HermesBuiltin.arraySpread(items, arr, 0);
            items[arraySpreadResult] = tmp5;
            let sum = arraySpreadResult + 1;
            let push2Result = push2(obj2);
            tmp2 = tmp4;
            continue;
          }
          continue;
        }
        continue;
      } else {
        let obj = { path: items1, type: "missing", nativeValue: tmp36 };
        items1 = [];
        let push = items.push;
        let arraySpreadResult2 = HermesBuiltin.arraySpread(items1, arr, 0);
        items1[arraySpreadResult2] = tmp5;
        let sum1 = arraySpreadResult2 + 1;
        let arr5 = push(obj);
        tmp2 = tmp4;
        continue;
      }
      continue;
    }
  }
}
function ifObject(obj) {
  let tmp = null;
  if (typeof obj === "object") {
    const _Array = Array;
    tmp = null;
    if (!Array.isArray(obj)) {
      tmp = obj;
    }
  }
  return tmp;
}
const module_83 = _interopNamespace(_mod83);

export function validate(arg0, defaultResult2, viewConfig1) {
  const items = [];
  const obj = { bubblingEventTypes: defaultResult2.bubblingEventTypes, directEventTypes: defaultResult2.directEventTypes, uiViewClassName: defaultResult2.uiViewClassName, validAttributes: defaultResult2.validAttributes };
  const obj2 = { bubblingEventTypes: viewConfig1.bubblingEventTypes, directEventTypes: viewConfig1.directEventTypes, uiViewClassName: viewConfig1.uiViewClassName, validAttributes: viewConfig1.validAttributes };
  accumulateDifferences(items, [], obj, obj2);
  if (items.length === 0) {
    return { type: "valid" };
  } else {
    return { type: "invalid", differences: items };
  }
}
export function stringifyValidationResult(c5, validateResult) {
  const differences = validateResult.differences;
  const items = [
    "StaticViewConfigValidator: Invalid static view config for '" + c5 + "'.",
    "",
    ...differences.map((item) => {
      let path;
      let type;
      ({ type, path } = item);
      if ("missing" === type) {
        const _HermesInternal2 = HermesInternal;
        return "- '" + path.join(".") + "' is missing.";
      } else if ("unequal" === type) {
        const _HermesInternal = HermesInternal;
        return "- '" + path.join(".") + "' is the wrong value.";
      }
    }),
    ""
  ];
  return items.join("\n");
}
