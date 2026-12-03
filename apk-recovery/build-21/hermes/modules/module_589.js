// Module ID: 589
// Function ID: 7074
// Dependencies: [590]

// Module 589
import react_native from "react-native" /* 590 */;

let tmp5;
if (!react_native) {
  tmp5 = { default: react_native };
  const obj3 = { default: react_native };
} else {
  tmp5 = react_native;
}
let initialWindowMetrics;
if (tmp5.default != null) {
  const getConstants = _default.getConstants;
  if (getConstants != null) {
    const constants = getConstants();
    if (constants != null) {
      initialWindowMetrics = constants.initialWindowMetrics;
    }
  }
}
if (initialWindowMetrics == null) {
  initialWindowMetrics = null;
}
let insets;
if (initialWindowMetrics != null) {
  insets = initialWindowMetrics.insets;
}

export { initialWindowMetrics };
export const initialWindowSafeAreaInsets = insets;
