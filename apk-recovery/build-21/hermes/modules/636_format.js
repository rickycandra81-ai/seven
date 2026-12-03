// Module ID: 636
// Function ID: 7599
// Name: format
// Dependencies: []
// Exports: basename, dirname, extname, format, isAbsolute, join, parse, relative, toNamespacedPath

// Module 636 (format)
function isPathSeparator(arg0) {
  return arg0 === "/";
}
function normalizeString(str, arg1, arg2) {
  let tmp;
  str = "";
  let num = 0;
  let num2 = -1;
  let num3 = 0;
  let str2 = "";
  let num4 = 0;
  let str3 = "";
  if (0 <= str.length) {
    while (true) {
      let str4;
      if (num4 < str.length) {
        let str5;
        let num5;
        let tmp12;
        let num6;
        let tmp13;
        str4 = str.charAt(num4);
        if (isPathSeparator(str4)) {
          let sum = str;
          let num7 = num;
          if (num2 !== num4 - 1) {
            sum = str;
            num7 = num;
            if (num3 !== 1) {
              if (num3 === 2) {
                if (``.length >= 2) {
                  if (num === 2) {
                    sum = str;
                    num7 = num;
                    if (arg1) {
                      let str6 = "..";
                      if (str.length > 0) {
                        let _HermesInternal2 = HermesInternal;
                        str6 = "" + "/" + "..";
                      }
                      sum = str + str6;
                      num7 = 2;
                    }
                  }
                }
                if (str.length > 2) {
                  let lastIndexOfResult = str.lastIndexOf("/");
                  let str7 = "";
                  let num8 = 0;
                  if (lastIndexOfResult !== -1) {
                    let substr = str.slice(0, lastIndexOfResult);
                    let diff = substr.length - 1;
                    num8 = diff - substr.lastIndexOf("/");
                    str7 = substr;
                  }
                  str5 = str7;
                  num5 = num8;
                  tmp12 = num4;
                  num6 = 0;
                  tmp13 = lastIndexOfResult;
                } else {
                  str5 = "";
                  num5 = 0;
                  tmp12 = num4;
                  tmp13 = tmp;
                  num6 = 0;
                }
              } else {
                let sum1;
                if (str.length > 0) {
                  let _HermesInternal = HermesInternal;
                  sum1 = str + "" + "/" + str.slice(num2 + 1, num4);
                } else {
                  sum1 = str.slice(num2 + 1, num4);
                }
                num7 = num4 - num2 - 1;
                sum = sum1;
              }
            }
          }
          str5 = sum;
          num5 = num7;
          tmp12 = num4;
          num6 = 0;
          tmp13 = tmp;
        } else {
          str5 = str;
          num5 = num;
          tmp12 = num2;
          num6 = -1;
          tmp13 = tmp;
          if (str4 === ".") {
            str5 = str;
            num5 = num;
            tmp12 = num2;
            tmp13 = tmp;
            num6 = -1;
            if (num3 !== -1) {
              num6 = num3 + 1;
              str5 = str;
              num5 = num;
              tmp12 = num2;
              tmp13 = tmp;
            }
          }
        }
        num4 = num4 + 1;
        str = str5;
        num = num5;
        num2 = tmp12;
        num3 = num6;
        tmp = tmp13;
        str2 = str4;
        str3 = str5;
        if (num4 > str.length) {
          break;
        }
      } else {
        str4 = "/";
        str3 = str;
        if (isPathSeparator(str2)) {
          break;
        }
      }
      break;
    }
  }
  return str3;
}
function formatExt(ext) {
  let str = "";
  if (ext) {
    let str2 = ".";
    if (ext[0] === ".") {
      str2 = "";
    }
    const _HermesInternal = HermesInternal;
    str = "" + str2 + ext;
  }
  return str;
}
function resolve() {
  let diff = arguments.length - 1;
  let flag = false;
  let str = "";
  let str2 = "";
  let flag2 = false;
  if (diff >= -1) {
    while (true) {
      let str3 = "";
      if (diff >= 0) {
        let tmp5;
        if (diff >= 0) {
          if (arguments.length > diff) {
            tmp5 = arguments[diff];
          }
        }
        str3 = tmp5;
      }
      let tmp6 = str;
      let tmp7 = flag;
      if (str3) {
        tmp6 = str;
        tmp7 = flag;
        if (str3.length !== 0) {
          let _HermesInternal = HermesInternal;
          let tmp9 = str3;
          let combined = "" + str3 + "/" + str;
          if (str3) {
            tmp9 = str3.charAt(0) === "/";
          }
          tmp7 = tmp9;
          tmp6 = combined;
        }
      }
      let diff1 = diff - 1;
      str2 = tmp6;
      flag2 = tmp7;
      if (diff1 < -1) {
        break;
      } else {
        str = tmp6;
        flag = tmp7;
        diff = diff1;
        str2 = tmp6;
        flag2 = tmp7;
        if (flag2) {
          break;
        }
      }
    }
  }
  const arr = normalizeString(str2, !flag2, "/");
  if (flag2) {
    const _HermesInternal2 = HermesInternal;
    return "/" + arr;
  } else {
    let str4 = ".";
    if (arr.length > 0) {
      str4 = arr;
    }
    return str4;
  }
}
function normalize(str) {
  if (str.length === 0) {
    return ".";
  } else {
    const tmp4 = str.charAt(0) === "/";
    const tmp5 = str.charAt(str.length - 1) === "/";
    const arr = normalizeString(str, !tmp4, "/");
    if (arr.length === 0) {
      if (tmp4) {
        return "/";
      } else {
        str = ".";
        if (tmp5) {
          str = "./";
        }
        return str;
      }
    } else {
      let text = arr;
      if (tmp5) {
        text = `${arr}/`;
      }
      let combined = text;
      if (tmp4) {
        const _HermesInternal = HermesInternal;
        combined = "/" + text;
      }
      return combined;
    }
  }
}
let c0 = "/";
let c1 = ":";

export function format(deg, dir) {
  let base = dir.base;
  if (!base) {
    const _HermesInternal = HermesInternal;
    const tmp2 = dir.name || "";
    base = "" + tmp2 + formatExt(dir.ext);
  }
  if (dir.dir || dir.root) {
    let combined;
    if ((dir.dir || dir.root) === dir.root) {
      const _HermesInternal3 = HermesInternal;
      combined = "" + tmp + base;
    } else {
      const _HermesInternal2 = HermesInternal;
      combined = "" + tmp + deg + base;
    }
    return combined;
  } else {
    return base;
  }
}
export { resolve };
export { normalize };
export function isAbsolute(str) {
  const tmp = str.length > 0 && str.charAt(0) === "/";
  return tmp;
}
export function join() {
  if (arguments.length === 0) {
    return ".";
  } else {
    let num;
    const items = [];
    for (let num = 0; num < arguments.length; num = num + 1) {
      let tmp2;
      if (num >= 0) {
        if (arguments.length > num) {
          tmp2 = arguments[num];
        }
      }
      if (tmp2) {
        if (tmp2.length > 0) {
          let arr = items.push(tmp2);
        }
      }
    }
    if (items.length === 0) {
      return ".";
    } else {
      return normalize(items.join("/"));
    }
  }
}
export function relative(arg0, arg1) {
  if (arg0 === arg1) {
    return "";
  } else {
    const arr = resolve(arg0);
    const arr2 = resolve(arg1);
    if (arr === arr2) {
      return "";
    } else {
      const diff = length - 1;
      const diff1 = arr2.length - 1;
      let tmp = diff1;
      if (diff < diff1) {
        tmp = diff;
      }
      let num = -1;
      let num3 = 0;
      let num4 = -1;
      let num5 = 0;
      if (0 < tmp) {
        const charAtResult = arr.charAt(1 + num3);
        let tmp3 = num;
        num4 = num;
        num5 = num3;
        while (charAtResult === arr2.charAt(1 + num3)) {
          if (charAtResult === "/") {
            tmp3 = num3;
          }
          num3 = num3 + 1;
          num = tmp3;
          num4 = tmp3;
          num5 = num3;
          if (num3 >= tmp) {
            break;
          }
        }
      }
      let num6 = num4;
      if (num5 === tmp) {
        if (diff1 > tmp) {
          if (arr2.charAt(1 + num5) === "/") {
            return arr2.slice(1 + num5 + 1);
          } else {
            num6 = num4;
            if (num5 === 0) {
              return arr2.slice(1 + num5);
            }
          }
        } else {
          num6 = num4;
          if (diff > tmp) {
            num6 = num5;
            if (arr.charAt(1 + num5) !== "/") {
              num6 = num4;
              if (num5 === 0) {
                num6 = 0;
              }
            }
          }
        }
      }
      let sum = 1 + num6 + 1;
      let str5 = "";
      let str6 = "";
      while (sum <= arr.length) {
        let sum1;
        if (sum === length) {
          let str7 = "/..";
          if (``.length === 0) {
            str7 = "..";
          }
          sum1 = str5 + str7;
        } else {
          sum1 = str5;
        }
        sum = sum + 1;
        str5 = sum1;
        str6 = sum1;
      }
      const _HermesInternal = HermesInternal;
      return "" + str6 + arr2.slice(1 + num6);
    }
  }
}
export function toNamespacedPath(arg0) {
  return arg0;
}
export function dirname(str) {
  if (str.length === 0) {
    return ".";
  } else {
    const tmp4 = str.charAt(0) === "/";
    let diff = str.length - 1;
    let flag2 = true;
    let num = -1;
    if (diff >= 1) {
      while (true) {
        let flag = false;
        if (str.charAt(diff) !== "/") {
          diff = diff - 1;
          flag2 = flag;
          num = -1;
          if (diff < 1) {
            break;
          }
        } else {
          num = diff;
          flag = flag2;
          if (!flag) {
            break;
          }
        }
        break;
      }
    }
    if (num === -1) {
      let str2 = ".";
      if (tmp4) {
        str2 = "/";
      }
      return str2;
    } else {
      if (tmp4) {
        if (num === 1) {
          return "//";
        }
      }
      return str.slice(0, num);
    }
  }
}
export function basename(str, str2) {
  if (str2 !== undefined) {
    if (str2.length > 0) {
      if (str2.length <= str.length) {
        if (str2 === str) {
          return "";
        } else {
          let diff = str2.length - 1;
          let diff1 = str.length - 1;
          let num9 = -1;
          let flag4 = true;
          let num10 = -1;
          let num6 = 0;
          let num7 = -1;
          let num8 = -1;
          if (diff1 >= 0) {
            while (true) {
              let tmp13;
              let num5;
              let tmp15;
              let tmp14;
              let charAtResult = str.charAt(diff1);
              if (charAtResult === "/") {
                tmp13 = num9;
                num5 = diff;
                tmp15 = num10;
                tmp14 = flag4;
                if (!tmp14) {
                  break;
                }
              } else {
                let flag3 = flag4;
                let sum = num10;
                if (num10 === -1) {
                  sum = diff1 + 1;
                  flag3 = false;
                }
                tmp13 = num9;
                tmp14 = flag3;
                tmp15 = sum;
                num5 = diff;
                if (diff >= 0) {
                  tmp13 = sum;
                  tmp14 = flag3;
                  num5 = -1;
                  tmp15 = sum;
                  if (charAtResult === str2.charAt(diff)) {
                    let diff2 = diff - 1;
                    tmp13 = num9;
                    tmp14 = flag3;
                    tmp15 = sum;
                    num5 = diff2;
                    if (diff2 === -1) {
                      tmp13 = diff1;
                      tmp14 = flag3;
                      num5 = diff2;
                      tmp15 = sum;
                    }
                  }
                }
              }
              diff1 = diff1 - 1;
              num9 = tmp13;
              flag4 = tmp14;
              diff = num5;
              num10 = tmp15;
              num7 = tmp13;
              num8 = tmp15;
              num6 = 0;
            }
            num6 = diff1 + 1;
            num7 = num9;
            num8 = num10;
          }
          if (num6 !== num7) {
            num8 = num7;
            if (num7 === -1) {
              num8 = str.length;
            }
          }
          return str.slice(num6, num8);
        }
      }
    }
  }
  let diff3 = str.length - 1;
  let num2 = -1;
  let flag = true;
  let num3 = 0;
  let num4 = -1;
  if (diff3 >= 0) {
    while (true) {
      let sum1;
      let flag2;
      if (str.charAt(diff3) === "/") {
        sum1 = num2;
        flag2 = flag;
        if (!flag2) {
          break;
        }
      } else {
        sum1 = num2;
        flag2 = flag;
        if (num2 === -1) {
          sum1 = diff3 + 1;
          flag2 = false;
        }
      }
      diff3 = diff3 - 1;
      num2 = sum1;
      flag = flag2;
      num4 = sum1;
      num3 = 0;
    }
    num3 = diff3 + 1;
    num4 = num2;
  }
  if (num4 === -1) {
    return "";
  } else {
    return str.slice(num3, num4);
  }
}
export function extname(str) {
  let diff = str.length - 1;
  let num = -1;
  let num2 = -1;
  let flag = true;
  let num3 = 0;
  let num4 = -1;
  let num6 = -1;
  let num7 = 0;
  if (diff >= 0) {
    while (true) {
      let tmp9;
      let tmp10;
      let num8;
      let tmp11;
      let charAtResult = str.charAt(diff);
      if (charAtResult === "/") {
        tmp9 = num;
        tmp10 = num2;
        num8 = num3;
        tmp11 = flag;
        if (!tmp11) {
          break;
        }
      } else {
        let sum = num2;
        let flag2 = flag;
        if (num2 === -1) {
          sum = diff + 1;
          flag2 = false;
        }
        if (charAtResult === ".") {
          tmp9 = diff;
          tmp10 = sum;
          tmp11 = flag2;
          num8 = num3;
          if (num !== -1) {
            tmp9 = num;
            tmp10 = sum;
            tmp11 = flag2;
            num8 = num3;
            if (num3 !== 1) {
              tmp9 = num;
              tmp10 = sum;
              tmp11 = flag2;
              num8 = 1;
            }
          }
        } else {
          tmp9 = num;
          tmp10 = sum;
          tmp11 = flag2;
          num8 = num3;
          if (num !== -1) {
            tmp9 = num;
            tmp10 = sum;
            tmp11 = flag2;
            num8 = -1;
          }
        }
      }
      diff = diff - 1;
      num = tmp9;
      num2 = tmp10;
      flag = tmp11;
      num3 = num8;
      num4 = tmp9;
      num6 = tmp10;
      num7 = num8;
    }
    num4 = num;
    num6 = num2;
    num7 = num3;
  }
  if (num4 !== -1) {
    if (num6 !== -1) {
      if (num7 !== 0) {
        return str.slice(num4, num6);
      }
    }
  }
  return "";
}
export function parse(str) {
  const obj = { root: "", dir: "", base: "", ext: "", name: "" };
  if (str.length === 0) {
    return obj;
  } else {
    const tmp13 = str.charAt(0) === "/";
    let num = 0;
    if (tmp13) {
      obj.root = "/";
      num = 1;
    }
    let diff = str.length - 1;
    let num4 = -1;
    let num5 = -1;
    let flag = true;
    let num6 = 0;
    let num7 = -1;
    let num8 = 0;
    let num9 = -1;
    let num10 = 0;
    if (diff >= num) {
      while (true) {
        let tmp9;
        let tmp10;
        let num11;
        let tmp11;
        let charAtResult = str.charAt(diff);
        if (charAtResult === "/") {
          tmp9 = num4;
          tmp10 = num5;
          num11 = num6;
          tmp11 = flag;
          if (!tmp11) {
            break;
          }
        } else {
          let sum = num5;
          let flag2 = flag;
          if (num5 === -1) {
            sum = diff + 1;
            flag2 = false;
          }
          if (charAtResult === ".") {
            tmp9 = diff;
            tmp10 = sum;
            tmp11 = flag2;
            num11 = num6;
            if (num4 !== -1) {
              tmp9 = num4;
              tmp10 = sum;
              tmp11 = flag2;
              num11 = num6;
              if (num6 !== 1) {
                tmp9 = num4;
                tmp10 = sum;
                tmp11 = flag2;
                num11 = 1;
              }
            }
          } else {
            tmp9 = num4;
            tmp10 = sum;
            tmp11 = flag2;
            num11 = num6;
            if (num4 !== -1) {
              tmp9 = num4;
              tmp10 = sum;
              tmp11 = flag2;
              num11 = -1;
            }
          }
        }
        diff = diff - 1;
        num4 = tmp9;
        num5 = tmp10;
        flag = tmp11;
        num6 = num11;
        num7 = tmp9;
        num8 = 0;
        num9 = tmp10;
        num10 = num11;
      }
      num8 = diff + 1;
      num7 = num4;
      num9 = num5;
      num10 = num6;
    }
    if (num9 !== -1) {
      let num12;
      if (num8 !== 0) {
        num12 = num8;
      } else {
        num12 = 1;
      }
      if (num7 !== -1) {
        if (num10 !== 0) {
          obj.name = str.slice(num12, num7);
          obj.base = str.slice(num12, num9);
          obj.ext = str.slice(num7, num9);
        }
      }
      const substr = str.slice(num12, num9);
      obj.name = substr;
      obj.base = substr;
    }
    if (num8 > 0) {
      obj.dir = str.slice(0, num8 - 1);
    } else if (tmp13) {
      obj.dir = "/";
    }
    return obj;
  }
}
export const sep = c0;
export const delimiter = c1;
