// Module ID: 80
// Function ID: 1353
// Dependencies: []

// Module 80
function composeStyles(arg0, arg1) {
  if (arg0 == null) {
    return arg1;
  } else if (arg1 == null) {
    return arg0;
  } else {
    const items = [arg0, arg1];
    return items;
  }
}

export default composeStyles;
