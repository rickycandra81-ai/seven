// Module ID: 97
// Function ID: 1538
// Dependencies: []

// Module 97
function processFontVariant(str) {
  if (Array.isArray(str)) {
    return str;
  } else {
    const parts = str.split(" ");
    const _Boolean = Boolean;
    return parts.filter(Boolean);
  }
}

export default processFontVariant;
