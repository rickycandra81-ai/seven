// Module ID: 36
// Function ID: 1025
// Dependencies: []

// Module 36
function isASCIIDigit(decodeResult) {
  return decodeResult >= 48 && decodeResult <= 57;
}
function isASCIIAlpha(decodeResult) {
  let tmp = decodeResult >= 65 && decodeResult <= 90;
  if (!tmp) {
    tmp = decodeResult >= 97 && decodeResult <= 122;
    const tmp2 = decodeResult >= 97 && decodeResult <= 122;
  }
  return tmp;
}
const obj = {
  isASCIIDigit,
  isASCIIAlpha,
  isASCIIAlphanumeric(decodeResult) {
    const tmp = isASCIIAlpha(decodeResult) || isASCIIDigit(decodeResult);
    return tmp;
  },
  isASCIIHex(decodeResult) {
    let tmp = isASCIIDigit(decodeResult);
    if (!tmp) {
      tmp = decodeResult >= 65 && decodeResult <= 70;
      const tmp2 = decodeResult >= 65 && decodeResult <= 70;
    }
    if (!tmp) {
      tmp = decodeResult >= 97 && decodeResult <= 102;
      const tmp3 = decodeResult >= 97 && decodeResult <= 102;
    }
    return tmp;
  }
};

export default obj;
