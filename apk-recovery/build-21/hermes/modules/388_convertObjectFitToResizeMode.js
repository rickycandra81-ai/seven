// Module ID: 388
// Function ID: 5668
// Name: convertObjectFitToResizeMode
// Dependencies: []
// Exports: convertObjectFitToResizeMode

// Module 388 (convertObjectFitToResizeMode)
let closure_0 = { contain: "contain", cover: "cover", fill: "stretch", "scale-down": "contain", none: "none" };

export function convertObjectFitToResizeMode(objectFit) {
  let tmp;
  if (objectFit != null) {
    tmp = closure_0[objectFit];
  }
  return tmp;
}
