// Module ID: 99
// Function ID: 1545
// Dependencies: [38, 51]

// Module 99
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import invariant2 from "invariant" /* 51 */;

function processTransformOrigin(str) {
  let tmp27;
  let tmp = str;
  if (typeof str === "string") {
    const obj = /(top|bottom|left|right|center|\d+(?:%|px)|0)/gi;
    const items = ["50%", "50%", 0];
    let tmp26 = c1;
    let match = obj.exec(str);
    tmp = items;
    if (match) {
      while (true) {
        let sum = tmp26 + 1;
        str = match[0];
        let formatted = str.toLowerCase();
        if ("left" !== formatted) {
          let tmp6;
          let tmp7;
          if ("right" !== formatted) {
            if ("top" !== formatted) {
              if ("bottom" !== formatted) {
                if ("center" === formatted) {
                  let defaultResult = invariant.default(tmp26 !== c3, "Transform-origin value %s cannot be used for z-position", str);
                  items[tmp26] = "50%";
                  tmp6 = sum;
                  tmp7 = tmp27;
                } else if (str.endsWith("%")) {
                  items[tmp26] = str;
                  tmp6 = sum;
                  tmp7 = tmp27;
                } else {
                  let _parseFloat = parseFloat;
                  items[tmp26] = parseFloat(str);
                  tmp6 = sum;
                  tmp7 = tmp27;
                }
              }
            }
            let defaultResult1 = invariant.default(tmp26 !== c3, "Transform-origin %s can only be used for y-position", str);
            let num = "100%";
            let tmp14 = c2;
            if (formatted === "top") {
              num = 0;
            }
            items[tmp14] = num;
            tmp6 = sum;
            tmp7 = tmp27;
            if (tmp26 === c1) {
              let match1 = obj.exec(str);
              tmp = items;
              if (match1 == null) {
                break;
              } else {
                let str14 = match1[0];
                let formatted1 = str14.toLowerCase();
                if ("left" === formatted1) {
                  items[c1] = 0;
                } else if ("right" === formatted1) {
                  items[c1] = "100%";
                } else if ("center" === formatted1) {
                  items[c1] = "50%";
                } else {
                  let defaultResult2 = invariant.default(false, "Could not parse transform-origin: %s", str);
                }
                tmp6 = c3;
                tmp7 = match1;
              }
            }
            break;
          }
          match = obj.exec(str);
          tmp26 = tmp6;
          tmp27 = tmp7;
          tmp = items;
          if (!match) {
            break;
          }
        }
        let defaultResult3 = invariant.default(tmp26 === c1, "Transform-origin %s can only be used for x-position", str);
        let num2 = "100%";
        let tmp24 = c1;
        if (formatted === "left") {
          num2 = 0;
        }
        items[tmp24] = num2;
        tmp6 = sum;
        tmp7 = tmp27;
      }
    }
  }
  return tmp;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const invariant = _interopDefault(invariant2);
let c1 = 0;
let c2 = 1;
let c3 = 2;

export default processTransformOrigin;
