// Module ID: 15
// Function ID: 691
// Name: _getPrototypeOf
// Dependencies: []

// Module 15 (_getPrototypeOf)
function _getPrototypeOf(arg0) {
  let exports;
  const tmp = module;
  if (Object.setPrototypeOf) {
    let _Object = Object;
    exports = getPrototypeOf.bind();
  } else {
    exports = (arg0) => {
      let __proto__ = arg0.__proto__;
      if (!__proto__) {
        const _Object = Object;
        __proto__ = Object.getPrototypeOf(arg0);
      }
      return __proto__;
    };
  }
  tmp.exports = exports;
  return exports(arg0);
}

export default _getPrototypeOf;
