// Module ID: 98
// Function ID: 1541
// Name: invariant
// Dependencies: [57, 51]

// Module 98 (invariant)
import invariant2 from "invariant" /* 57 */;
import invariant from "invariant" /* 51 */;

invariant2.default;
function _getKeyAndValueFromCSSTransform(match, match2) {
  let NumberResult;
  let mapped;
  const regExp = new RegExp(/([+-]?\d+(\.\d+)?)([a-zA-Z]+|%)?/g);
  if ("matrix" === match) {
    const obj = { key: match, value: mapped };
    match = match2.match(/[+-]?\d+(\.\d+)?/g);
    mapped = undefined;
    if (match != null) {
      const _Number4 = Number;
      mapped = match.map(Number);
    }
    return obj;
  } else {
    if ("translate" !== match) {
      if ("translate3d" !== match) {
        if ("translateX" !== match) {
          if ("translateY" !== match) {
            if ("perspective" !== match) {
              const _isNaN = isNaN;
              const obj2 = { key: match, value: NumberResult };
              NumberResult = match2;
              if (!isNaN(match2)) {
                const _Number = Number;
                NumberResult = Number(match2);
              }
              return obj2;
            }
          }
        }
        const match1 = regExp.exec(match2);
        let length;
        if (match1 != null) {
          length = match1.length;
        }
        if (length) {
          const _Number2 = Number;
          const obj3 = { key: match, value: Number(match1[1]) };
          return obj3;
        } else {
          return { key: match, value: undefined };
        }
      }
    }
    const items = [];
    match2 = regExp.exec(match2);
    while (match2) {
      let _Number3 = Number;
      let NumberResult1 = Number(match2[1]);
      if (match2[3] === "%") {
        let _HermesInternal = HermesInternal;
        let arr = items.push("" + NumberResult1 + "%");
      } else {
        let arr2 = items.push(NumberResult1);
      }
      match2 = regExp.exec(match2);
    }
    let length1;
    if (items != null) {
      length1 = items.length;
    }
    if (length1 === 1) {
      items.push(0);
    }
    return { key: "translate", value: items };
  }
}
function processTransform(str) {
  let tmp = str;
  if (typeof str === "string") {
    const _RegExp = RegExp;
    const self = this;
    const self2 = this;
    const regExp = new RegExp(/(\w+)\(([^)]+)\)/g);
    const items = [];
    let match = regExp.exec(str);
    tmp = items;
    while (match) {
      let iter = _getKeyAndValueFromCSSTransform(match[1], match[2]);
      let value = iter.value;
      if (value !== undefined) {
        let obj = {};
        obj[tmp3] = value;
        let arr = items.push(obj);
      }
      match = regExp.exec(str);
      tmp = items;
    }
  }
  return tmp;
}

export default processTransform;
