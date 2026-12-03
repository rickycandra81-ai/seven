// Module ID: 334
// Function ID: 4839
// Name: validateInterpolation
// Dependencies: [335]
// Exports: validateInterpolation, validateStyles, validateTransform

// Module 334 (validateInterpolation)
import allowInterpolationParam from "allowInterpolationParam" /* 335 */;


export function validateInterpolation(obj) {
  for (const key10007 in obj) {
    if (key10007 === "debugID") {
      continue;
    } else {
      if (allowInterpolationParam.isSupportedInterpolationParam(key10007)) {
        continue;
      } else {
        let _console = console;
        let _HermesInternal = HermesInternal;
        let errorResult = console.error("Interpolation property '" + key10007 + "' is not supported by native animated module");
        continue;
      }
      continue;
    }
    continue;
  }
}
export function validateStyles(obj) {
  for (const key10006 in obj) {
    if (allowInterpolationParam.isSupportedStyleProp(key10006)) {
      continue;
    } else {
      let _console = console;
      let _HermesInternal = HermesInternal;
      let errorResult = console.error("Style property '" + key10006 + "' is not supported by native animated module");
      continue;
    }
    continue;
  }
}
export function validateTransform(arr) {
  let supportedTransformProp;
  const item = arr.forEach((property) => {
    if (!supportedTransformProp.isSupportedTransformProp(property.property)) {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.error("Property '" + property.property + "' is not supported by native animated module");
    }
  });
}
