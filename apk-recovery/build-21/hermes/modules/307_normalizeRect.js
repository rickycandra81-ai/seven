// Module ID: 307
// Function ID: 4425
// Name: normalizeRect
// Dependencies: []
// Exports: normalizeRect

// Module 307 (normalizeRect)
function createSquare(bottom) {
  const rect = { bottom, left: bottom, right: bottom, top: bottom };
  return rect;
}

export { createSquare };
export function normalizeRect(hitSlop) {
  let tmp = hitSlop;
  if (typeof hitSlop === "number") {
    tmp = createSquare(hitSlop);
  }
  return tmp;
}
