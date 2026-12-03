// Module ID: 335
// Function ID: 4844
// Name: allowInterpolationParam
// Dependencies: [83]
// Exports: allowInterpolationParam, allowStyleProp, allowTransformProp, isSupportedColorStyleProp, isSupportedInterpolationParam, isSupportedStyleProp, isSupportedTransformProp

// Module 335 (allowInterpolationParam)
import _mod83 from "module_83" /* 83 */;

let obj7;
const module_83 = _interopNamespace(_mod83);
const obj3 = { backgroundColor: true, borderBottomColor: true, borderColor: true, borderEndColor: true, borderLeftColor: true, borderRightColor: true, borderStartColor: true, borderTopColor: true, color: true, tintColor: true };
const obj4 = {};
const merged = Object.assign(obj3);
obj4["borderBottomEndRadius"] = true;
obj4["borderBottomLeftRadius"] = true;
obj4["borderBottomRightRadius"] = true;
obj4["borderBottomStartRadius"] = true;
obj4["borderEndEndRadius"] = true;
obj4["borderEndStartRadius"] = true;
obj4["borderRadius"] = true;
obj4["borderTopEndRadius"] = true;
obj4["borderTopLeftRadius"] = true;
obj4["borderTopRightRadius"] = true;
obj4["borderTopStartRadius"] = true;
obj4["borderStartEndRadius"] = true;
obj4["borderStartStartRadius"] = true;
obj4["elevation"] = true;
obj4["opacity"] = true;
obj4["transform"] = true;
obj4["zIndex"] = true;
obj4["shadowOpacity"] = true;
obj4["shadowRadius"] = true;
obj4["scaleX"] = true;
obj4["scaleY"] = true;
obj4["translateX"] = true;
obj4["translateY"] = true;
const obj5 = { translateX: true, translateY: true, scale: true, scaleX: true, scaleY: true, rotate: true, rotateX: true, rotateY: true, rotateZ: true, perspective: true, skewX: true, skewY: true };
if (module_83.shouldUseAnimatedObjectForTransform()) {
  obj7 = { matrix: true };
  const obj6 = { matrix: true };
} else {
  obj7 = {};
}
const merged1 = Object.assign(obj7);
let closure_3 = { inputRange: true, outputRange: true, extrapolate: true, extrapolateRight: true, extrapolateLeft: true };
let closure_4 = { style: obj4 };

export default closure_4;
export function allowInterpolationParam(arg0) {
  closure_3[arg0] = true;
}
export function allowStyleProp(arg0) {
  obj4[arg0] = true;
}
export function allowTransformProp(arg0) {
  obj5[arg0] = true;
}
export function isSupportedColorStyleProp(arg0) {
  return obj3.hasOwnProperty(arg0);
}
export function isSupportedInterpolationParam(key10007) {
  return closure_3.hasOwnProperty(key10007);
}
export function isSupportedStyleProp(key10006) {
  return obj4.hasOwnProperty(key10006);
}
export function isSupportedTransformProp(property) {
  return obj5.hasOwnProperty(property);
}
