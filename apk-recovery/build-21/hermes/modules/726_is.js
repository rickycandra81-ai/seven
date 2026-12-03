// Module ID: 726
// Function ID: 8336
// Name: is
// Dependencies: []

// Module 726 (is)
function numberIsNaN(arg0) {
  return arg0 !== arg0;
}

export default function is(arg0, arg1) {
  if (arg0 === 0) {
    if (arg1 === 0) {
      return 1 / arg0 === 1 / arg1;
    }
  }
  if (arg0 === arg1) {
    return true;
  } else {
    if (numberIsNaN(arg0)) {
      if (numberIsNaN(arg1)) {
        return true;
      }
    }
    return false;
  }
};
