// Module ID: 67
// Function ID: 1214
// Name: _asyncToGenerator
// Dependencies: []

// Module 67 (_asyncToGenerator)
function asyncGeneratorStep(arg0, fn, fn2, arg3, arg4, arg5, arg6) {
  try {
    const iter = arg0[arg5](arg6);
    const value = iter.value;
    if (iter.done) {
      fn(value);
    } else {
      const resolved = Promise.resolve(value);
      resolved.then(arg3, arg4);
    }
  } catch (tmp6) {
    fn2(tmp6);
  }
}

export default function _asyncToGenerator(arg0) {
  let closure_0 = arg0;
  return function() {
    const self = this;
    let closure_1 = arguments;
    const promise = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      function _next(arg0) {
        closure_0(closure_2, closure_0, closure_1, _next, _throw, "next", arg0);
      }
      function _throw(arg0) {
        closure_0(closure_2, closure_0, closure_1, _next, _throw, "throw", arg0);
      }
      let closure_2 = self.apply(closure_0, closure_1);
      _next(undefined);
    });
    return promise;
  };
};
