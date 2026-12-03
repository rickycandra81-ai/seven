// Module ID: 696
// Function ID: 8202
// Name: bind
// Dependencies: []

// Module 696 (bind)
let toString;

function concatty(arg0, arg1) {
  let length;
  let length2;
  const items = [];
  let num = 0;
  if (0 < arg0.length) {
    do {
      items[num] = arg0[num];
      num = num + 1;
      length = arg0.length;
    } while (num < length);
  }
  let num2 = 0;
  if (0 < arg1.length) {
    do {
      items[num2 + arg0.length] = arg1[num2];
      num2 = num2 + 1;
      length2 = arg1.length;
    } while (num2 < length2);
  }
  return items;
}
function slicy(arg0, arg1) {
  let length;
  const items = [];
  let num = 1;
  let num2 = 0;
  if (1 < arg0.length) {
    do {
      items[num2] = arg0[num];
      num = num + 1;
      num2 = num2 + 1;
      length = arg0.length;
    } while (num < length);
  }
  return items;
}
function joiny(arr2, arg1) {
  let sum;
  let num = 0;
  let str = "";
  if (0 < arr2.length) {
    do {
      let text = `${arr2[num]}`;
      sum = num + 1;
      let text1 = text;
      if (sum < arr2.length) {
        text1 = `${arr2[num]},`;
      }
      str = text1;
      num = sum;
    } while (sum < arr2.length);
  }
  return str;
}

export default function bind(self) {
  let closure_3;
  self = this;
  toString = self;
  self = this;
  if (typeof this === "function") {
    if (toString.apply(self) === "[object Function]") {
      const arr = slicy(arguments, 1);
      let num = 0;
      const tmp13 = self(0, self.length - arr.length);
      const items = [];
      if (0 < tmp13) {
        do {
          items[num] = "$" + num;
          num = num + 1;
        } while (num < tmp13);
      }
      const _Function = Function;
      const tmp3 = Function("binder", `return function (${joiny(arr2, ",")}){ return binder.apply(this,arguments); }`)(function binder() {
        self = this;
        const apply = self.apply;
        if (this instanceof closure_3) {
          const applyResult = apply(self, arr(arr, arguments));
          const _Object = Object;
          if (Object(applyResult) === applyResult) {
            return applyResult;
          } else {
            return self;
          }
        } else {
          return apply(closure_0, arr(arr, arguments));
        }
      });
      slicy = tmp3;
      if (self.prototype) {
        class Empty {
          constructor() {

          }
        }
        Empty.prototype = self.prototype;
        const prototype = Empty.prototype;
        const self2 = this;
        const self3 = this;
        const empty = new Empty();
        tmp3.prototype = empty;
        Empty.prototype = null;
      }
      return tmp3;
    }
  }
  const typeError = new TypeError("Function.prototype.bind called on incompatible " + self);
  throw typeError;
};
