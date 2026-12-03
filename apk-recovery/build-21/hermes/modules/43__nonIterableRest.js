// Module ID: 43
// Function ID: 1049
// Name: _nonIterableRest
// Dependencies: []

// Module 43 (_nonIterableRest)

export default function _nonIterableRest() {
  const typeError = new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  throw typeError;
};
