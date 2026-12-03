// Module ID: 799
// Function ID: 8966
// Dependencies: []

// Module 799
function extractLengthList(str) {
  if (Array.isArray(str)) {
    return str;
  } else if (typeof str === "number") {
    const items = [str];
    return items;
  } else if (typeof str === "string") {
    const str3 = str.trim();
    const str5 = str3.replace(closure_1, " ");
    return str5.split(closure_0);
  } else {
    return [];
  }
}
const re0 = /\s+/;
const re1 = /,/g;

export default extractLengthList;
