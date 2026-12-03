// Module ID: 11
// Function ID: 667
// Name: _typeof
// Dependencies: []

// Module 11 (_typeof)
function _typeof(arg0) {
  let tmp;
  if ("function" === typeof Symbol) {
    let exports;
    let _Symbol = Symbol;
    if ("symbol" === typeof Symbol.iterator) {
      exports = (arg0) => typeof arg0;
    }
    tmp.exports = exports;
    return exports(arg0);
  }
  exports = (arg0) => {
    const tmp = arg0;
    if (tmp) {
      const _Symbol = Symbol;
      if ("function" === typeof Symbol) {
        let str2;
        const _Symbol2 = Symbol;
        if (arg0.constructor === Symbol) {
          const _Symbol3 = Symbol;
          str2 = "symbol";
        }
        return str2;
      }
    }
    str2 = typeof arg0;
  };
}

export default _typeof;
