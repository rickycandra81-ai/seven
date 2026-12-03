// Module ID: 100
// Function ID: 1549
// Dependencies: []

// Module 100
let closure_0 = { width: undefined, height: undefined };
function sizesDiffer(arg0, arg1) {
  let size = arg0;
  let size2 = arg1;
  if (!arg0) {
    size = closure_0;
  }
  if (!size2) {
    size2 = closure_0;
  }
  let tmp = size !== size2;
  if (tmp) {
    tmp = size.width !== size2.width || size.height !== size2.height;
  }
  return tmp;
}

export default sizesDiffer;
