// Module ID: 382
// Function ID: 5624
// Name: memoizeOne
// Dependencies: []

// Module 382 (memoizeOne)
function isEqual(arg0, arg1) {
  if (arg0 === arg1) {
    return true;
  } else {
    if (closure_0(arg0)) {
      if (closure_0(arg1)) {
        return true;
      }
    }
    return false;
  }
}
function areInputsEqual(arg0, arg1) {
  if (arg0.length !== arg1.length) {
    return false;
  } else {
    let num = 0;
    if (0 < arg0.length) {
      while (isEqual(arg0[num], arg1[num])) {
        num = num + 1;
      }
      return false;
    }
    return true;
  }
}
let closure_0 = Number.isNaN || (function ponyfill(num) {
  return typeof num === "number" && num !== num;
});

export default function memoizeOne(arg0, arg1) {
  closure_0 = arg0;
  let closure_1 = arg1;
  if (arg1 === undefined) {
    let tmp = areInputsEqual;
    closure_1 = areInputsEqual;
  }
  let closure_3 = [];
  let c5 = false;
  return function memoized() {
    let applyResult;
    let length;
    const self = this;
    const items = [];
    let num = 0;
    if (0 < arguments.length) {
      do {
        items[num] = arguments[num];
        num = num + 1;
        length = arguments.length;
      } while (num < length);
    }
    const tmp = c5;
    if (tmp) {
      if (self === self) {
        if (closure_1(items, items)) {
          return applyResult;
        }
      }
    }
    applyResult = closure_0.apply(self, items);
    c5 = true;
    return applyResult;
  };
};
