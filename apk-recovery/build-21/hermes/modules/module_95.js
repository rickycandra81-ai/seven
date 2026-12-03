// Module ID: 95
// Function ID: 1523
// Dependencies: [88]

// Module 95
import module_88_mod from "module_88" /* 88 */;

let tmp4;
function processBoxShadow(str) {
  const items = [];
  if (str == null) {
    return items;
  } else {
    let tmp2 = str;
    if (typeof str === "string") {
      tmp2 = parseBoxShadowString(str.replace(/\n/g, " "));
    }
    const iter = tmp2[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      let obj = { offsetX: 0, offsetY: 0 };
      for (const key10030 in nextResult) {
        if ("offsetX" === key10030) {
          let offsetX;
          if (typeof tmp6.offsetX === "string") {
            offsetX = parseLength(tmp6.offsetX);
          } else {
            offsetX = tmp6.offsetX;
          }
          if (offsetX == null) {
            iter.return();
            return [];
          } else {
            obj.offsetX = tmp42;
            continue;
          }
        } else {
          if ("offsetY" === key10030) {
            let offsetY;
            if (typeof tmp6.offsetY === "string") {
              offsetY = parseLength(tmp6.offsetY);
            } else {
              offsetY = tmp6.offsetY;
            }
            if (offsetY == null) {
              iter.return();
              return [];
            } else {
              obj.offsetY = tmp35;
              continue;
            }
          } else {
            if ("spreadDistance" === key10030) {
              let spreadDistance;
              if (typeof tmp6.spreadDistance === "string") {
                spreadDistance = parseLength(tmp6.spreadDistance);
              } else {
                spreadDistance = tmp6.spreadDistance;
              }
              if (spreadDistance == null) {
                iter.return();
                return [];
              } else {
                obj.spreadDistance = tmp28;
                continue;
              }
            } else {
              if ("blurRadius" === key10030) {
                let blurRadius;
                if (typeof tmp6.blurRadius === "string") {
                  blurRadius = parseLength(tmp6.blurRadius);
                } else {
                  blurRadius = tmp6.blurRadius;
                }
                let tmp20 = blurRadius;
                if (blurRadius != null) {
                  if (tmp20 >= 0) {
                    obj.blurRadius = tmp20;
                    continue;
                  }
                }
                iter.return();
                return [];
              } else {
                if ("color" === key10030) {
                  let defaultResult = module_88.default(tmp6.color);
                  if (defaultResult == null) {
                    iter.return();
                    return [];
                  } else {
                    obj.color = tmp13;
                    continue;
                  }
                } else {
                  if ("inset" !== key10030) {
                    continue;
                  } else {
                    obj.inset = tmp6.inset;
                    continue;
                  }
                  continue;
                }
                continue;
              }
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      let arr = items.push(obj);
      continue;
    }
    return items;
  }
}
function parseBoxShadowString(str) {
  let tmp3;
  const items = [];
  const parts = str.split(/,(?![^()]*\))/);
  const mapped = parts.map((item) => item.trim());
  const found = mapped.filter((item) => item !== "");
  const iter = found[Symbol.iterator]();
  str = iter.next();
  while (iter !== undefined) {
    let obj = { offsetX: 0, offsetY: 0 };
    let tmp2;
    let flag = false;
    let num = 0;
    let parts1 = str.split(/\s+(?![^(]*\))/);
    for (const item10039 of parts1) {
      let tmp6 = item10039;
      if (module_88.default(item10039) != null) {
        if (obj.color != null) {
          obj2.return();
          iter.return();
          return [];
        } else {
          if (tmp2 != null) {
            flag = true;
          }
          obj.color = tmp6;
          continue;
        }
      } else {
        if (tmp6 === "inset") {
          if (obj.inset != null) {
            obj2.return();
            iter.return();
            return [];
          } else {
            if (tmp2 != null) {
              flag = true;
            }
            obj.inset = true;
            continue;
          }
        } else {
          if (0 === num) {
            tmp2 = item10039;
            num = num + 1;
          } else if (1 === num) {
            let tmp16 = flag;
            if (tmp16) {
              obj2.return();
              iter.return();
              return [];
            } else {
              tmp3 = item10039;
              num = num + 1;
            }
          } else if (2 === num) {
            let tmp12 = flag;
            if (tmp12) {
              obj2.return();
              iter.return();
              return [];
            } else {
              obj.blurRadius = tmp6;
              num = num + 1;
            }
          } else if (3 === num) {
            let tmp8 = flag;
            if (tmp8) {
              obj2.return();
              iter.return();
              return [];
            } else {
              obj.spreadDistance = tmp6;
              num = num + 1;
            }
          } else {
            obj2.return();
            iter.return();
            return [];
          }
          continue;
        }
        continue;
      }
      continue;
    }
    if (tmp2 != null) {
      if (tmp3 != null) {
        obj.offsetX = tmp2;
        obj.offsetY = tmp3;
        let arr = items.push(obj);
        continue;
      }
    }
    iter.return();
    return [];
  }
  return items;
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
let module_88 = module_88_mod;
if (!module_88) {
  const obj2 = { default: module_88 };
  tmp4 = obj2;
} else {
  tmp4 = module_88;
}
module_88 = tmp4;

export default processBoxShadow;
