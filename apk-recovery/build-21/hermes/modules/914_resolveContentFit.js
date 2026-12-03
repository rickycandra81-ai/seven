// Module ID: 914
// Function ID: 10011
// Name: resolveContentFit
// Dependencies: [1]
// Exports: isImageRef, resolveContentFit, resolveContentPosition, resolveTransition

// Module 914 (resolveContentFit)
import module_1 from "module_1" /* 1 */;

let c1 = false;
let c2 = false;
let c3 = false;

export function resolveContentFit(contentFit, resizeMode) {
  if (contentFit) {
    return contentFit;
  } else if (resizeMode) {
    const tmp = c1;
    if (!tmp) {
      const _console = console;
      console.log("[expo-image]: Prop \"resizeMode\" is deprecated, use \"contentFit\" instead");
      c1 = true;
    }
    if ("contain" !== resizeMode) {
      if ("cover" !== resizeMode) {
        if ("none" !== resizeMode) {
          if ("stretch" === resizeMode) {
            return "fill";
          } else if ("center" === resizeMode) {
            return "scale-down";
          } else if ("repeat" === resizeMode) {
            const tmp7 = c2;
            if (!tmp7) {
              const _console2 = console;
              console.log("[expo-image]: Resize mode \"repeat\" is no longer supported");
              c2 = true;
            }
            return "cover";
          } else {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const self = this;
            const self2 = this;
            const error = new Error("Unhandled resizeMode case: " + resizeMode);
            throw error;
          }
        }
      }
    }
    return resizeMode;
  } else {
    return "cover";
  }
}
export function resolveContentPosition(contentPosition) {
  if (typeof contentPosition === "string") {
    const obj = { center: { top: "50%", left: "50%" }, top: { top: 0, left: "50%" }, right: { top: "50%", right: 0 }, bottom: { bottom: 0, left: "50%" }, left: { top: "50%", left: 0 }, "top center": { top: 0, left: "50%" }, "top right": { top: 0, right: 0 }, "top left": { top: 0, left: 0 }, "right center": { top: "50%", right: 0 }, "right top": { top: 0, right: 0 }, "right bottom": { bottom: 0, right: 0 }, "bottom center": { bottom: 0, left: "50%" }, "bottom right": { bottom: 0, right: 0 }, "bottom left": { bottom: 0, left: 0 }, "left center": { top: "50%", left: 0 }, "left top": { top: 0, left: 0 }, "left bottom": { bottom: 0, left: 0 } };
    if (obj[contentPosition]) {
      return obj[contentPosition];
    } else {
      const _console = console;
      const _HermesInternal = HermesInternal;
      console.warn("[expo-image]: Content position \"" + contentPosition + "\" is invalid");
      return obj.center;
    }
  } else {
    let rect = contentPosition;
    if (contentPosition == null) {
      rect = { top: "50%", left: "50%" };
    }
    return rect;
  }
}
export function resolveTransition(transition, fadeDuration) {
  if (typeof transition === "number") {
    return { duration: transition };
  } else {
    if (!transition) {
      if (typeof fadeDuration === "number") {
        const tmp = c3;
        if (!tmp) {
          const _console = console;
          console.warn("[expo-image]: Prop \"fadeDuration\" is deprecated, use \"transition\" instead");
          c3 = true;
        }
        return { duration: fadeDuration };
      }
    }
    let tmp5 = transition;
    if (transition == null) {
      tmp5 = null;
    }
    return tmp5;
  }
}
export function isImageRef(nativeRefType) {
  return nativeRefType instanceof module_1.SharedRef && nativeRefType.nativeRefType === "image";
}
