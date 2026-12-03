// Module ID: 96
// Function ID: 1530
// Dependencies: [38, 88]

// Module 96
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod88 from "module_88" /* 88 */;

function processFilter(str) {
  let tmp29;
  let tmp30;
  let tmp31;
  const items = [];
  if (str == null) {
    return items;
  } else {
    if (typeof str === "string") {
      const replaced = str.replace(/\n/g, " ");
      const obj4 = /([\w-]+)\(([^()]*|\([^()]*\)|[^()]*\([^()]*\)[^()]*)\)/g;
      let match = obj4.exec(replaced);
      if (match) {
        while (true) {
          let str10;
          let tmp39;
          let str9 = match[1];
          let formatted = str9.toLowerCase();
          let tmp33 = formatted === "drop-shadow";
          let tmp35 = tmp29;
          if (tmp33) {
            let tmp43 = parseDropShadow(match[2]);
            if (tmp43 != null) {
              let obj2 = { dropShadow: tmp43 };
              let arr = items.push(obj2);
              tmp35 = tmp43;
              str10 = tmp30;
              tmp39 = tmp31;
            } else {
              return [];
            }
          } else {
            str10 = "dropShadow";
            if (!tmp33) {
              let str11 = "hueRotate";
              if (formatted !== "hue-rotate") {
                str11 = formatted;
              }
              str10 = str11;
            }
            tmp39 = _getFilterAmount(str10, match[2]);
            if (tmp39 == null) {
              break;
            } else {
              let obj3 = {};
              obj3[str10] = tmp39;
              let arr5 = items.push(obj3);
            }
          }
          match = obj4.exec(replaced);
          tmp29 = tmp35;
          tmp30 = str10;
          tmp31 = tmp39;
        }
        return [];
      }
    } else {
      const _Array = Array;
      if (Array.isArray(str)) {
        const obj = str[Symbol.iterator]();
        while (obj !== undefined) {
          let _Object = Object;
          let defaultResult = _slicedToArray.default(Object.entries(tmp4)[0], 2);
          let first = defaultResult[0];
          let tmp9 = first;
          let tmp10 = defaultResult[1];
          if (first === "dropShadow") {
            let tmp22 = parseDropShadow(tmp10);
            if (tmp22 == null) {
              obj.return();
              return [];
            } else {
              let obj5 = { dropShadow: tmp23 };
              let arr6 = items.push(obj5);
            }
          } else {
            let tmp14 = _getFilterAmount(tmp9, tmp10);
            if (tmp14 != null) {
              let obj6 = {};
              obj6[tmp9] = tmp15;
              let arr7 = items.push(obj6);
            } else {
              obj.return();
              return [];
            }
          }
          continue;
        }
      } else {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("" + tmp47 + " filter is not a string or array");
        throw typeError;
      }
    }
    return items;
  }
}
function _getFilterAmount(arg0, match) {
  let NumberResult;
  if (typeof match === "string") {
    const _RegExp = RegExp;
    const self = this;
    const self2 = this;
    const regExp = new RegExp(/([+-]?\d*(\.\d+)?)([a-zA-Z%]+)?/g);
    match = regExp.exec(match);
    if (match) {
      const _isNaN = isNaN;
      const _Number = Number;
      if (!isNaN(Number(match[1]))) {
        const _Number2 = Number;
        NumberResult = Number(match[1]);
      }
    }
  } else {
    NumberResult = match;
  }
  if ("hueRotate" === arg0) {
    if (NumberResult === 0) {
      return 0;
    } else {
      let result = NumberResult;
      if (tmp3 === "rad") {
        const _Math = Math;
        result = 180 * NumberResult / Math.PI;
      }
      return result;
    }
  } else if ("blur" === arg0) {
    if (!tmp3) {
      if (NumberResult >= 0) {
        return NumberResult;
      }
    }
  } else if (NumberResult >= 0) {
    let result1 = NumberResult;
    if (tmp3 === "%") {
      result1 = NumberResult / 100;
    }
    return result1;
  }
}
function parseDropShadow(match) {
  let tmp4;
  let tmp2 = match;
  if (typeof match === "string") {
    tmp2 = parseDropShadowString(match);
  }
  const obj = { offsetX: 0, offsetY: 0 };
  let tmp6;
  const keys = Object.keys();
  if (keys !== undefined) {
    tmp6 = tmp4;
    while (keys[tmp] !== undefined) {
      if ("offsetX" === tmp11) {
        let offsetX;
        if (typeof tmp2.offsetX === "string") {
          offsetX = parseLength(tmp2.offsetX);
        } else {
          offsetX = tmp2.offsetX;
        }
        tmp4 = offsetX;
        if (offsetX != null) {
          continue;
        } else {
          return null;
        }
      } else {
        if ("offsetY" === tmp11) {
          let offsetY;
          if (typeof tmp2.offsetY === "string") {
            offsetY = parseLength(tmp2.offsetY);
          } else {
            offsetY = tmp2.offsetY;
          }
          if (offsetY != null) {
            continue;
          } else {
            return null;
          }
        } else {
          if ("standardDeviation" === tmp11) {
            let standardDeviation;
            if (typeof tmp2.standardDeviation === "string") {
              standardDeviation = parseLength(tmp2.standardDeviation);
            } else {
              standardDeviation = tmp2.standardDeviation;
            }
            if (standardDeviation != null) {
              if (standardDeviation >= 0) {
                obj.standardDeviation = standardDeviation;
                continue;
              }
            }
            return null;
          } else if ("color" === tmp11) {
            let defaultResult = module_88.default(tmp2.color);
            if (defaultResult == null) {
              return null;
            } else {
              obj.color = defaultResult;
              continue;
            }
          } else {
            return null;
          }
          continue;
        }
        continue;
      }
      continue;
    }
  }
  if (tmp6 != null) {
    if (tmp7 != null) {
      obj.offsetX = tmp6;
      obj.offsetY = tmp7;
      return obj;
    }
  }
  return null;
}
function parseDropShadowString(match) {
  let tmp2;
  let tmp;
  const obj = { offsetX: 0, offsetY: 0 };
  let num = 0;
  let flag = false;
  const parts = match.split(/\s+(?![^(]*\))/);
  const iter = parts[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp5 = nextResult;
    if (module_88.default(nextResult) != null) {
      if (obj.color != null) {
        iter.return();
        return null;
      } else {
        if (tmp != null) {
          flag = true;
        }
        obj.color = tmp5;
        continue;
      }
    } else {
      if (0 === num) {
        tmp = nextResult;
        num = num + 1;
      } else if (1 === num) {
        let tmp12 = flag;
        if (tmp12) {
          iter.return();
          return null;
        } else {
          tmp2 = nextResult;
          num = num + 1;
        }
      } else if (2 === num) {
        let tmp8 = flag;
        if (tmp8) {
          iter.return();
          return null;
        } else {
          obj.standardDeviation = tmp5;
          num = num + 1;
        }
      } else {
        iter.return();
        return null;
      }
      continue;
    }
    continue;
  }
  if (tmp != null) {
    if (tmp2 != null) {
      obj.offsetX = tmp;
      obj.offsetY = tmp2;
      return obj;
    }
  }
  return null;
}
function parseLength(arg0) {
  const obj = /([+-]?\d*(\.\d+)?)([\w\W]+)?/g;
  const match = obj.exec(arg0);
  if (match) {
    const _Number = Number;
    if (!Number.isNaN(match[1])) {
      if (match[3] != null) {
        if (match[3] !== "px") {
          return null;
        }
      }
      if (match[3] == null) {
        if (match[1] !== "0") {
          return null;
        }
      }
      const _Number2 = Number;
      return Number(match[1]);
    }
  }
  return null;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
const module_88 = _interopDefault(_mod88);

export default processFilter;
