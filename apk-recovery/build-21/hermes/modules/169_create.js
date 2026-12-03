// Module ID: 169
// Function ID: 2080
// Name: create
// Dependencies: [81, 161]
// Exports: create, diff

// Module 169 (create)
import _mod81 from "module_81" /* 81 */;
import _mod161 from "module_161" /* 161 */;

let _null;

function defaultDiffer(arg0, obj) {
  if (typeof obj === "object") {
    if (obj !== null) {
      return module_161.default(arg0, obj, closure_5);
    }
  }
  return true;
}
function restoreDeletedValuesInNestedArray(arg0, arg1, arg2) {
  let closure_4;
  if (Array.isArray(arg1)) {
    let diff = tmp11 - 1;
    if (+arg1.length) {
      if (closure_4 > 0) {
        restoreDeletedValuesInNestedArray(arg0, arg1[diff], arg2);
        const tmp16 = +diff;
        while (tmp16) {
          diff = tmp17;
          if (closure_4 <= 0) {
            break;
          }
        }
      }
    }
  } else if (arg1) {
    if (closure_4 > 0) {
      for (const key10009 in _null) {
        if (!_null[key10009]) {
          continue;
        } else {
          let tmp2 = arg1[key10009];
          if (tmp2 === undefined) {
            continue;
          } else {
            let obj = arg2[key10009];
            let tmp5 = obj;
            if (!tmp5) {
              continue;
            } else {
              if (typeof tmp2 === "function") {
                tmp2 = true;
              }
              if (typeof tmp2 === "undefined") {
                tmp2 = null;
              }
              if (typeof obj !== "object") {
                arg0[key10009] = tmp2;
              } else if (typeof obj.diff === "function") {
                let processResult = tmp2;
                if (typeof obj.process === "function") {
                  processResult = obj.process(tmp2);
                }
                arg0[key10009] = processResult;
              }
              _null[key10009] = false;
              closure_4 = closure_4 - 1;
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
    }
  }
}
function diffNestedArrayProperty(arg0, error, error2, arg3) {
  let length;
  const tmp = error.length < error.length ? error.length : error.length;
  let num = 0;
  let tmp2 = arg0;
  let num2 = 0;
  let tmp3 = arg0;
  if (0 < tmp) {
    do {
      tmp2 = diffNestedProperty(tmp2, error[num2], error[num2], arg3);
      num2 = num2 + 1;
      tmp3 = tmp2;
      num = num2;
    } while (num2 < tmp);
  }
  let tmp7 = tmp3;
  let sum = num;
  let tmp9 = tmp3;
  let sum1 = num;
  if (num < error.length) {
    do {
      tmp7 = clearNestedProperty(tmp7, error[sum], arg3);
      sum = sum + 1;
      tmp9 = tmp7;
      sum1 = sum;
      length = error.length;
    } while (sum < length);
  }
  let tmp12 = tmp9;
  let tmp13 = tmp9;
  if (sum1 < error.length) {
    do {
      let tmp14 = error[sum1];
      let tmp17 = tmp12;
      if (tmp14) {
        tmp17 = addNestedProperty(tmp12, tmp14, arg3);
      }
      sum1 = sum1 + 1;
      tmp12 = tmp17;
      tmp13 = tmp17;
    } while (sum1 < error.length);
  }
  return tmp13;
}
function diffNestedProperty(arg0, error, error2, arg3) {
  if (!arg0) {
    if (error === error) {
      return arg0;
    }
  }
  if (error) {
    if (error) {
      const _Array = Array;
      if (!Array.isArray(error)) {
        const _Array2 = Array;
        if (!Array.isArray(error)) {
          return diffProperties(arg0, error, error, arg3);
        }
      }
      const _Array3 = Array;
      if (Array.isArray(error)) {
        const _Array4 = Array;
        if (Array.isArray(error)) {
          return diffNestedArrayProperty(arg0, error, error, arg3);
        }
      }
      const _Array5 = Array;
      if (Array.isArray(error)) {
        return diffProperties(arg0, module_81.default(error), error, arg3);
      } else {
        return diffProperties(arg0, error, module_81.default(error), arg3);
      }
    }
  }
  if (error) {
    return addNestedProperty(arg0, error, arg3);
  } else if (error) {
    return clearNestedProperty(arg0, error, arg3);
  } else {
    return arg0;
  }
}
function clearNestedProperty(arg0, arg1, arg2) {
  let length;
  if (arg1) {
    const _Array = Array;
    if (Array.isArray(arg1)) {
      let num = 0;
      let tmp3 = arg0;
      let tmp4 = arg0;
      if (0 < arg1.length) {
        do {
          tmp3 = clearNestedProperty(tmp3, arg1[num], arg2);
          num = num + 1;
          tmp4 = tmp3;
          length = arg1.length;
        } while (num < length);
      }
      return tmp4;
    } else {
      return clearProperties(arg0, arg1, arg2);
    }
  } else {
    return arg0;
  }
}
function diffProperties(arg0, arg1, arg2, arg3) {
  let closure_3;
  let closure_4;
  let tmp3;
  let tmp2 = arg0;
  let tmp5 = arg0;
  const keys = Object.keys();
  if (keys !== undefined) {
    tmp5 = tmp2;
    while (keys[tmp] !== undefined) {
      let obj4 = arg3[tmp11];
      tmp3 = obj4;
      if (!tmp3) {
        continue;
      } else {
        let tmp12 = arg1[tmp11];
        let tmp13 = arg2[tmp11];
        let tmp14 = tmp13;
        let flag = tmp12;
        if (typeof tmp13 === "function") {
          let tmp15 = typeof obj4 === "object" && typeof obj4.process === "function";
          tmp14 = tmp13;
          flag = tmp12;
          if (!tmp15) {
            tmp14 = true;
            flag = tmp12;
            if (typeof tmp12 === "function") {
              tmp14 = true;
              flag = true;
            }
          }
        }
        let tmp16 = flag;
        if (typeof tmp14 === "undefined") {
          tmp14 = null;
          tmp16 = flag;
          if (typeof flag === "undefined") {
            tmp14 = null;
            tmp16 = null;
          }
        }
        let tmp17 = _null;
        if (tmp17) {
          _null[tmp11] = false;
        }
        if (tmp7) {
          if (tmp7[tmp11] !== undefined) {
            if (typeof obj4 !== "object") {
              tmp7[tmp11] = tmp14;
              tmp2 = tmp7;
              tmp3 = obj4;
              continue;
            } else {
              if (typeof obj4.diff === "function") {
                let processResult = tmp14;
                if (typeof obj4.process === "function") {
                  processResult = obj4.process(tmp14);
                }
                tmp7[tmp11] = processResult;
                tmp2 = tmp7;
                tmp3 = obj4;
                continue;
              } else {
                tmp2 = tmp7;
                tmp3 = obj4;
              }
              continue;
            }
            continue;
          }
        }
        tmp2 = tmp7;
        tmp3 = obj4;
        if (tmp16 === tmp14) {
          continue;
        } else {
          if (typeof obj4 !== "object") {
            tmp2 = tmp7;
            tmp3 = obj4;
            if (!defaultDiffer(tmp16, tmp14)) {
              continue;
            } else {
              let obj2 = tmp7;
              let tmp41 = tmp7;
              if (!tmp41) {
                obj2 = {};
                tmp41 = obj2;
              }
              obj2[tmp11] = tmp14;
              tmp2 = tmp41;
              tmp3 = obj4;
              continue;
            }
            continue;
          } else {
            if (typeof obj4.diff !== "function") {
              if (typeof obj4.process !== "function") {
                _null = null;
                closure_4 = 0;
                let tmp25 = diffNestedProperty(tmp7, tmp16, tmp14, obj4);
                tmp2 = tmp25;
                tmp3 = obj4;
                if (closure_4 <= 0) {
                  continue;
                } else {
                  tmp3 = obj4;
                  tmp2 = tmp25;
                  if (!tmp2) {
                    continue;
                  } else {
                    let tmp29 = restoreDeletedValuesInNestedArray(tmp25, tmp14, obj4);
                    _null = null;
                    tmp2 = tmp25;
                    tmp3 = obj4;
                    continue;
                  }
                  continue;
                }
                continue;
              }
              continue;
            }
            let tmp31 = tmp16 === undefined;
            if (!tmp31) {
              let diffResult;
              if (typeof obj4.diff === "function") {
                diffResult = obj4.diff(tmp16, tmp14);
              } else {
                diffResult = defaultDiffer(tmp16, tmp14);
              }
              tmp31 = diffResult;
            }
            tmp2 = tmp7;
            tmp3 = obj4;
            if (!tmp31) {
              continue;
            } else {
              let processResult1 = tmp14;
              if (typeof obj4.process === "function") {
                processResult1 = obj4.process(tmp14);
              }
              let obj = tmp7;
              let tmp36 = tmp7;
              if (!tmp36) {
                obj = {};
                tmp36 = obj;
              }
              obj[tmp11] = processResult1;
              tmp2 = tmp36;
              tmp3 = obj4;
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
  }
  let tmp47 = tmp5;
  let tmp48 = tmp5;
  const keys1 = Object.keys();
  if (keys1 !== undefined) {
    tmp48 = tmp47;
    while (keys1[tmp3] !== undefined) {
      if (arg2[tmp51] !== undefined) {
        continue;
      } else {
        let tmp52 = arg3[tmp51];
        tmp47 = tmp50;
        let tmp53 = tmp52;
        if (!tmp53) {
          continue;
        } else {
          if (!tmp50) {
            let tmp55 = arg1[tmp51];
            tmp47 = tmp50;
            if (tmp55 === undefined) {
              continue;
            } else {
              if (typeof tmp52 === "object") {
                if (typeof tmp52.diff !== "function") {
                  if (typeof tmp52.process !== "function") {
                    tmp47 = clearNestedProperty(tmp50, tmp55, tmp52);
                    continue;
                  }
                  continue;
                }
              }
              let obj3 = tmp50;
              let tmp61 = tmp50;
              if (!tmp61) {
                obj3 = {};
                tmp61 = obj3;
              }
              obj3[tmp51] = null;
              let tmp62 = _null;
              if (!tmp62) {
                _null = {};
              }
              tmp47 = tmp61;
              if (_null[tmp51]) {
                continue;
              } else {
                _null[tmp51] = true;
                closure_4 = closure_4 + 1;
                tmp47 = tmp61;
                continue;
              }
              continue;
            }
            continue;
          } else {
            tmp47 = tmp50;
          }
          continue;
        }
        continue;
      }
      continue;
    }
  }
  return tmp48;
}
function addNestedProperty(arg0, arg1, arg2) {
  let length;
  if (Array.isArray(arg1)) {
    let num = 0;
    let tmp13 = arg0;
    let tmp14 = arg0;
    if (0 < arg1.length) {
      do {
        tmp13 = addNestedProperty(tmp13, arg1[num], arg2);
        num = num + 1;
        tmp14 = tmp13;
        length = arg1.length;
      } while (num < length);
    }
    return tmp14;
  } else {
    let tmp4 = arg0;
    let tmp5 = arg0;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp5 = tmp4;
      while (keys[tmp] !== undefined) {
        let tmp17 = arg1[tmp8];
        let obj = arg2[tmp8];
        if (obj == null) {
          continue;
        } else {
          let flag;
          if (tmp17 === undefined) {
            tmp4 = tmp7;
            if (!tmp4) {
              continue;
            } else {
              tmp4 = tmp7;
              flag = null;
            }
            continue;
          } else if (typeof obj === "object") {
            if (typeof obj.process === "function") {
              flag = obj.process(tmp17);
            } else if (typeof obj.diff === "function") {
              flag = tmp17;
            }
          } else {
            flag = true;
            if (typeof tmp17 !== "function") {
              flag = tmp17;
            }
          }
          if (flag !== undefined) {
            let tmp11 = tmp7 || {};
            tmp11[tmp8] = flag;
            tmp4 = tmp11;
            continue;
          } else {
            tmp4 = addNestedProperty(tmp7, tmp17, obj);
            continue;
          }
          continue;
        }
        continue;
      }
    }
    return tmp5;
  }
}
function clearProperties(arg0, arg1, arg2) {
  return diffProperties(arg0, arg1, closure_2, arg2);
}
const module_81 = _interopDefault(_mod81);
const module_161 = _interopDefault(_mod161);
let closure_2 = {};
let c3 = null;
let c4 = 0;
let closure_5 = { unsafelyIgnoreFunctions: true };

export function create(arg0, arg1) {
  return addNestedProperty(null, arg0, arg1);
}
export function diff(arg0, arg1, arg2) {
  return diffProperties(null, arg0, arg1, arg2);
}
