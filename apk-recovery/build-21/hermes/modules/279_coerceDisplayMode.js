// Module ID: 279
// Function ID: 3824
// Name: coerceDisplayMode
// Dependencies: []
// Exports: coerceDisplayMode

// Module 279 (coerceDisplayMode)
const frozen = Object.freeze({ VISIBLE: 1, SUSPENDED: 2, HIDDEN: 3 });

export default frozen;
export function coerceDisplayMode(arg0) {
  if (frozen.SUSPENDED === arg0) {
    return frozen.SUSPENDED;
  } else if (frozen.HIDDEN === arg0) {
    return frozen.HIDDEN;
  } else {
    return frozen.VISIBLE;
  }
}
