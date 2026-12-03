// Module ID: 94
// Function ID: 1516
// Dependencies: []

// Module 94
function PlatformColor() {
  let num;
  const length = arguments.length;
  const resource_paths = new Array(length);
  for (let num = 0; num < length; num = num + 1) {
    resource_paths[num] = arguments[num];
  }
  return { resource_paths };
}
function normalizeColorObject(arg0) {
  if ("resource_paths" in arg0) {
    return arg0;
  } else {
    return null;
  }
}
function processColorObject(defaultResult) {
  return defaultResult;
}

export { PlatformColor };
export { normalizeColorObject };
export { processColorObject };
