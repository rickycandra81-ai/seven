// Module ID: 20
// Function ID: 704
// Name: _setPrototypeOf
// Dependencies: []

// Module 20 (_setPrototypeOf)
function _setPrototypeOf(arg0, arg1) {
  let exports;
  const tmp = module;
  if (Object.setPrototypeOf) {
    const _Object = Object;
    exports = setPrototypeOf.bind();
  } else {
    exports = (arg0, arg1) => {
      arg0.__proto__ = arg1;
      return arg0;
    };
  }
  tmp.exports = exports;
  return exports(arg0, arg1);
}

export default _setPrototypeOf;
