// Module ID: 238
// Function ID: 3343
// Dependencies: []

// Module 238
const map = new Map();
function register(arg0) {
  const value = map.get(arg0);
  if (value != null) {
    const result = map.set(arg0, value + 1);
  } else {
    const result1 = map.set(arg0, 1);
  }
}
function unregister(arg0) {
  const value = map.get(arg0);
  if (value != null) {
    if (value <= 1) {
      map.delete(arg0);
    } else {
      const result = map.set(arg0, value - 1);
    }
  }
}
function has(arg0) {
  const tmp = map.get(arg0) || false;
  return tmp;
}

export { register };
export { unregister };
export { has };
