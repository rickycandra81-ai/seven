// Module ID: 691
// Function ID: 8195
// Dependencies: []

// Module 691
let getPrototypeOf = typeof Reflect !== "undefined";
if (getPrototypeOf) {
  const _Reflect = Reflect;
  getPrototypeOf = Reflect.getPrototypeOf;
}
if (!getPrototypeOf) {
  getPrototypeOf = null;
}

export default getPrototypeOf;
