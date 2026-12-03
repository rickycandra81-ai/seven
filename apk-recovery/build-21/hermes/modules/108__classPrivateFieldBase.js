// Module ID: 108
// Function ID: 1597
// Name: _classPrivateFieldBase
// Dependencies: []

// Module 108 (_classPrivateFieldBase)

export default function _classPrivateFieldBase(arr, baseState) {
  const hasOwnProperty = {}.hasOwnProperty;
  if (hasOwnProperty.call(arr, baseState)) {
    return arr;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("attempted to use private field on non-instance");
    throw typeError;
  }
};
