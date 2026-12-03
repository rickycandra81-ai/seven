// Module ID: 58
// Function ID: 1179
// Dependencies: []

// Module 58
let closure_0 = {};
function warnOnce(arg0, arg1) {
  if (!closure_0[arg0]) {
    const _console = console;
    console.warn(arg1);
    closure_0[arg0] = true;
  }
}

export default warnOnce;
