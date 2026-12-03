// Module ID: 127
// Function ID: 1763
// Dependencies: []

// Module 127
let closure_0 = { x: undefined, y: undefined };
function pointsDiffer(arg0, arg1) {
  let point = arg0;
  let point2 = arg1;
  if (!arg0) {
    point = closure_0;
  }
  if (!point2) {
    point2 = closure_0;
  }
  let tmp = point !== point2;
  if (tmp) {
    tmp = point.x !== point2.x || point.y !== point2.y;
  }
  return tmp;
}

export default pointsDiffer;
