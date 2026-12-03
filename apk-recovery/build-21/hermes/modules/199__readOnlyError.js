// Module ID: 199
// Function ID: 2877
// Name: _readOnlyError
// Dependencies: []

// Module 199 (_readOnlyError)

export default function _readOnlyError(arg0) {
  const typeError = new TypeError("\"" + arg0 + "\" is read-only");
  throw typeError;
};
