// Module ID: 31
// Function ID: 825
// Dependencies: [32, 35, 36, 37]

// Module 31
import Buffer2 from "Buffer" /* 32 */;
import module_35 from "module_35" /* 35 */;
import module_36 from "module_36" /* 36 */;
import module_37 from "module_37" /* 37 */;

let closure_4;
let closure_5;
function countSymbols(buffer) {
  const ucs2 = module_35.ucs2;
  return ucs2.decode(buffer).length;
}
function at(arg0, arg1) {
  let fromCodePointResult;
  if (!isNaN(arg0[arg1])) {
    const _String = String;
    fromCodePointResult = String.fromCodePoint(tmp);
  }
  return fromCodePointResult;
}
function isSingleDot(buffer) {
  const tmp = buffer === "." || buffer.toLowerCase() === "%2e";
  return tmp;
}
function isDoubleDot(buffer) {
  const formatted = buffer.toLowerCase();
  return formatted === ".." || formatted === "%2e." || formatted === ".%2e" || formatted === "%2e%2e";
}
function isWindowsDriveLetterCodePoints(decodeResult, arg1) {
  let isASCIIAlphaResult = module_36.isASCIIAlpha(decodeResult);
  if (isASCIIAlphaResult) {
    isASCIIAlphaResult = arg1 === 58 || arg1 === 124;
    const tmp2 = arg1 === 58 || arg1 === 124;
  }
  return isASCIIAlphaResult;
}
function isWindowsDriveLetterString(buffer) {
  let isASCIIAlphaResult = buffer.length === 2 && module_36.isASCIIAlpha(buffer.codePointAt(0));
  if (isASCIIAlphaResult) {
    isASCIIAlphaResult = buffer[1] === ":" || buffer[1] === "|";
    const tmp3 = buffer[1] === ":" || buffer[1] === "|";
  }
  return isASCIIAlphaResult;
}
function isNormalizedWindowsDriveLetterString(str) {
  const isASCIIAlphaResult = str.length === 2 && module_36.isASCIIAlpha(str.codePointAt(0)) && str[1] === ":";
  return isASCIIAlphaResult;
}
function containsForbiddenHostCodePoint(str) {
  return str.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|%|\/|:|\?|@|\[|\\|\]/) !== -1;
}
function containsForbiddenHostCodePointExcludingPercent(buffer) {
  return buffer.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|\?|@|\[|\\|\]/) !== -1;
}
function isSpecialScheme(buffer) {
  return closure_6[buffer] !== undefined;
}
function isSpecial(url) {
  return isSpecialScheme(url.scheme);
}
function isNotSpecial(url) {
  return !isSpecialScheme(url.scheme);
}
function defaultPort(scheme) {
  return closure_6[scheme];
}
function utf8PercentEncode(fromCodePointResult) {
  let length;
  const fromResult = Buffer.from(fromCodePointResult);
  let num = 0;
  let str = "";
  let str2 = "";
  if (0 < fromResult.length) {
    do {
      str = `${closure_4(arr[num])}`;
      num = num + 1;
      str2 = str;
      length = fromResult.length;
    } while (num < length);
  }
  return str2;
}
function isC0ControlPercentEncode(arg0) {
  return arg0 <= 31 || arg0 > 126;
}
function isUserinfoPercentEncode(arg0) {
  const hasItem = isPathPercentEncode(arg0) || set.has(arg0);
  return hasItem;
}
function isFragmentPercentEncode(arg0) {
  const hasItem = isC0ControlPercentEncode(arg0) || set1.has(arg0);
  return hasItem;
}
function isPathPercentEncode(arg0) {
  const hasItem = isFragmentPercentEncode(arg0) || set2.has(arg0);
  return hasItem;
}
function percentEncodeChar(decodeResult, isUserinfoPercentEncode) {
  const fromCodePointResult = String.fromCodePoint(decodeResult);
  if (isUserinfoPercentEncode(decodeResult)) {
    return utf8PercentEncode(fromCodePointResult);
  } else {
    return fromCodePointResult;
  }
}
function parseIPv4Number(formatted) {
  let num3;
  let substr;
  if (formatted.length >= 2) {
    if (formatted.charAt(0) === "0") {
      const str2 = formatted.charAt(1);
      if (str2.toLowerCase() === "x") {
        substr = formatted.substring(2);
        num3 = 16;
      }
      if (substr === "") {
        return 0;
      } else {
        let obj = /[^0-7]/;
        if (num3 === 10) {
          obj = /[^0-9]/;
        }
        if (num3 === 16) {
          obj = /[^0-9A-Fa-f]/;
        }
        if (obj.test(substr)) {
          return closure_7;
        } else {
          const _parseInt = parseInt;
          return parseInt(substr, num3);
        }
      }
    }
  }
  substr = formatted;
  num3 = 10;
  if (formatted.length >= 2) {
    substr = formatted;
    num3 = 10;
    if (formatted.charAt(0) === "0") {
      substr = formatted.substring(1);
      num3 = 8;
    }
  }
}
function parseIPv4(str) {
  const parts = str.split(".");
  if (parts[parts.length - 1] === "") {
    if (parts.length > 1) {
      parts.pop();
    }
  }
  if (parts.length > 4) {
    return str;
  } else {
    const items = [];
    for (const item10021 of parts) {
      if (item10021 === "") {
        obj.return();
        return str;
      } else {
        let tmp5 = parseIPv4Number(tmp2);
        if (tmp5 === closure_7) {
          obj.return();
          return str;
        } else {
          let arr2 = items.push(tmp6);
          continue;
        }
      }
    }
    let num2 = 0;
    if (0 < items.length - 1) {
      while (items[num2] <= 255) {
        num2 = num2 + 1;
      }
      return closure_7;
    }
    const _Math = Math;
    if (items[items.length - 1] >= Math.pow(256, 5 - items.length)) {
      return closure_7;
    } else {
      let arr5 = items.pop();
      let num5 = 0;
      const tmp20 = items[Symbol.iterator]();
      while (tmp20 !== undefined) {
        let _Math2 = Math;
        arr5 = arr5 + tmp21 * Math.pow(256, 3 - num5);
        num5 = num5 + 1;
        continue;
      }
      return arr5;
    }
  }
}
function serializeIPv4(host) {
  let text1;
  let rounded = host;
  let num = 1;
  do {
    let _String = String;
    let text = `${String(tmp % 256)}${``}`;
    text1 = text;
    if (num !== 4) {
      text1 = `.${`${String(tmp % 256)}${``}`}`;
    }
    let _Math = Math;
    rounded = Math.floor(rounded / 256);
    num = num + 1;
  } while (num <= 4);
  return text1;
}
function parseIPv6(arg0) {
  let tmp3;
  let tmp4;
  let tmp51;
  const items = [0, 0, 0, 0, 0, 0, 0, 0];
  const ucs2 = module_35.ucs2;
  const decodeResult = ucs2.decode(arg0);
  let num = 0;
  let num2 = null;
  let num3 = 0;
  if (decodeResult[0] === 58) {
    num3 = 2;
    num = 1;
    num2 = 1;
    if (decodeResult[1] !== 58) {
      return closure_7;
    }
  }
  let tmp = num;
  let tmp2 = num2;
  let tmp5 = num;
  let tmp6 = num2;
  if (num3 < decodeResult.length) {
    while (tmp !== 8) {
      let sum;
      let sum1;
      let tmp23;
      let num5;
      let tmp24;
      if (decodeResult[num3] === 58) {
        if (tmp2 !== null) {
          return closure_7;
        } else {
          sum = num3 + 1;
          sum1 = tmp + 1;
          tmp23 = sum1;
          num5 = tmp3;
          tmp24 = tmp4;
        }
      } else {
        let tmp18 = num3;
        let num7 = 0;
        let num8 = 0;
        let tmp16 = num3;
        num5 = 0;
        let num6 = 0;
        if (module_36.isASCIIHex(decodeResult[num3])) {
          let _parseInt = parseInt;
          let sum2 = num7 * 16 + parseInt(at(decodeResult, tmp18), 16);
          let sum3 = tmp18 + 1;
          let sum4 = num8 + 1;
          tmp16 = sum3;
          num5 = sum2;
          num6 = sum4;
          while (sum4 < 4) {
            tmp18 = sum3;
            num7 = sum2;
            num8 = sum4;
            tmp16 = sum3;
            num5 = sum2;
            num6 = sum4;
            if (!module_36.isASCIIHex(decodeResult[sum3])) {
              break;
            }
          }
        }
        if (decodeResult[tmp16] === 46) {
          if (num6 === 0) {
            return closure_7;
          } else {
            let diff = tmp16 - num6;
            if (tmp > 6) {
              return closure_7;
            } else {
              let tmp49 = tmp;
              let num9 = 0;
              let tmp52 = tmp;
              let num10 = 0;
              if (decodeResult[diff] !== undefined) {
                while (true) {
                  let tmp29 = tmp51;
                  let sum5 = diff;
                  if (num9 > 0) {
                    if (decodeResult[diff] !== 46) {
                      break;
                    } else if (num9 >= 4) {
                      break;
                    } else {
                      sum5 = diff + 1;
                    }
                  }
                  if (module_36.isASCIIDigit(decodeResult[sum5])) {
                    let sum9;
                    let tmp35 = sum5;
                    let tmp36 = null;
                    let tmp37 = sum5;
                    let tmp38 = null;
                    if (module_36.isASCIIDigit(decodeResult[sum5])) {
                      while (true) {
                        let _parseInt2 = parseInt;
                        let parsed = parseInt(at(decodeResult, tmp35));
                        let sum6 = parsed;
                        if (tmp36 !== null) {
                          if (tmp36 === 0) {
                            break;
                          } else {
                            sum6 = tmp36 * 10 + parsed;
                          }
                        }
                        if (sum6 > 255) {
                          return closure_7;
                        } else {
                          let sum7 = tmp35 + 1;
                          tmp35 = sum7;
                          tmp36 = sum6;
                          tmp37 = sum7;
                          tmp38 = sum6;
                          tmp29 = parsed;
                          continue;
                        }
                      }
                      return closure_7;
                    }
                    items[tmp49] = items[tmp49] * 256 + tmp38;
                    let sum8 = num9 + 1;
                    if (sum8 === 2) {
                      sum9 = tmp49 + 1;
                    } else {
                      sum9 = tmp49;
                    }
                    tmp49 = sum9;
                    diff = tmp37;
                    num9 = sum8;
                    tmp51 = tmp29;
                    tmp52 = sum9;
                    num10 = sum8;
                  } else {
                    return closure_7;
                  }
                }
                return closure_7;
              }
              tmp5 = tmp52;
              tmp6 = tmp2;
              if (num10 !== 4) {
                return closure_7;
              }
            }
          }
        } else {
          if (decodeResult[tmp16] === 58) {
            let sum10 = tmp16 + 1;
            sum = sum10;
            if (decodeResult[sum10] === undefined) {
              return closure_7;
            }
          } else {
            sum = tmp16;
            if (decodeResult[tmp16] !== undefined) {
              return closure_7;
            }
          }
          items[tmp] = num5;
          sum1 = tmp + 1;
          tmp23 = tmp2;
          tmp24 = num6;
        }
      }
      tmp = sum1;
      tmp2 = tmp23;
      num3 = sum;
      tmp3 = num5;
      tmp4 = tmp24;
      tmp5 = sum1;
      tmp6 = tmp23;
    }
    return closure_7;
  }
  if (tmp6 !== null) {
    let diff1 = tmp5 - tmp6;
    let num11 = 7;
    if (diff1 > 0) {
      items[tmp6 + diff1 - 1] = items[num11];
      items[num11] = items[tmp6 + diff1 - 1];
      const diff2 = num11 - 1;
      const diff3 = diff1 - 1;
      while (diff2 !== 0) {
        num11 = diff2;
        diff1 = diff3;
        if (diff3 <= 0) {
          break;
        }
      }
    }
  } else if (tmp6 === null) {
    if (tmp5 !== 8) {
      return closure_7;
    }
  }
  return items;
}
function serializeIPv6(host) {
  let sum;
  let str = "";
  let flag = false;
  let num = 0;
  do {
    let flag2;
    if (!flag) {
      let tmp6 = flag && false;
      if (tmp === num) {
        let str3 = ":";
        if (num === 0) {
          str3 = "::";
        }
        sum = str + str3;
        flag2 = true;
      } else {
        let str2 = host[num];
        let sum1 = str + str2.toString(16);
        sum = sum1;
        flag2 = tmp6;
        if (num !== 7) {
          sum = `${tmp7}:`;
          flag2 = tmp6;
        }
      }
    } else {
      sum = str;
      flag2 = flag;
    }
    num = num + 1;
    flag = flag2;
    str = sum;
  } while (num <= 7);
  return sum;
}
function parseHost(buffer) {
  let flag = false;
  if (arguments.length > 1) {
    flag = false;
    if (arguments[1] !== undefined) {
      flag = arguments[1];
    }
  }
  if (buffer[0] === "[") {
    if (buffer[buffer.length - 1] !== "]") {
      return closure_7;
    } else {
      return parseIPv6(buffer.substring(1, buffer.length - 1));
    }
  } else if (flag) {
    return parseOpaqueHost(buffer);
  } else {
    const str = closure_5(Buffer.from(buffer));
    const tmp4 = domainToASCII(str.toString());
    if (tmp4 === closure_7) {
      return closure_7;
    } else if (containsForbiddenHostCodePoint(tmp4)) {
      return closure_7;
    } else {
      const tmp8 = parseIPv4(tmp4);
      if (typeof tmp8 !== "number") {
        if (tmp8 !== closure_7) {
          return tmp4;
        }
      }
      return tmp8;
    }
  }
}
function parseOpaqueHost(buffer) {
  let length;
  if (containsForbiddenHostCodePointExcludingPercent(buffer)) {
    return closure_7;
  } else {
    const ucs2 = module_35.ucs2;
    const decodeResult = ucs2.decode(buffer);
    let num = 0;
    let str = "";
    let str2 = "";
    if (0 < decodeResult.length) {
      do {
        str = `${percentEncodeChar(arr[num], isC0ControlPercentEncode)}`;
        num = num + 1;
        str2 = str;
        length = decodeResult.length;
      } while (num < length);
    }
    return str2;
  }
}
function findLongestZeroSequence(arg0) {
  let num = 1;
  let tmp = null;
  let tmp2 = null;
  let num2 = 0;
  let num3 = 0;
  let tmp3 = null;
  let num4 = 1;
  let tmp4 = null;
  let num5 = 0;
  if (0 < arg0.length) {
    do {
      let tmp11;
      let tmp12;
      let tmp10;
      let num6;
      let tmp5 = tmp;
      if (arg0[num3] !== 0) {
        let tmp13 = num;
        if (num2 > num) {
          tmp5 = tmp2;
          tmp13 = num2;
        }
        tmp11 = tmp5;
        tmp12 = tmp13;
        tmp10 = null;
        num6 = 0;
      } else {
        tmp10 = tmp2;
        if (tmp2 === null) {
          tmp10 = num3;
        }
        num6 = num2 + 1;
        tmp11 = tmp5;
        tmp12 = num;
      }
      num3 = num3 + 1;
      tmp = tmp11;
      num = tmp12;
      tmp2 = tmp10;
      num2 = num6;
      tmp3 = tmp11;
      num4 = tmp12;
      tmp4 = tmp10;
      num5 = num6;
    } while (num3 < arg0.length);
  }
  if (num5 > num4) {
    tmp3 = tmp4;
    num4 = num5;
  }
  return { idx: tmp3, len: num4 };
}
function serializeHost(host) {
  if (typeof host === "number") {
    return serializeIPv4(host);
  } else {
    const _Array = Array;
    if (host instanceof Array) {
      return "[" + serializeIPv6(host) + "]";
    } else {
      return host;
    }
  }
}
function domainToASCII(arg0) {
  if (arg0 === null) {
    return closure_7;
  } else {
    return arg0;
  }
}
function trimControlChars(input) {
  return input.replace(/^[\u0000-\u001F\u0020]+|[\u0000-\u001F\u0020]+$/g, "");
}
function trimTabAndNewline(input) {
  return input.replace(/\u0009|\u000A|\u000D/g, "");
}
function shortenPath(url) {
  const path = url.path;
  if (path.length !== 0) {
    path.pop();
  }
}
function includesCredentials(url) {
  return url.username !== "" || url.password !== "";
}
function isNormalizedWindowsDriveLetter(path) {
  const obj = /^[A-Za-z]:$/;
  return obj.test(path);
}
class URLStateMachine {
  constructor(input, baseURL, encodingOverride, url, stateOverride) {
    let tmp = baseURL;
    let str = encodingOverride;
    let str2 = stateOverride;
    const self = this;
    this.pointer = 0;
    this.input = input;
    if (!baseURL) {
      tmp = null;
    }
    self.base = tmp;
    if (!str) {
      str = "utf-8";
    }
    self.encodingOverride = str;
    self.stateOverride = str2;
    self.url = url;
    self.failure = false;
    self.parseError = false;
    if (!self.url) {
      const user = { scheme: "", username: "", password: "", host: null, port: null, path: [], query: null, fragment: null, cannotBeABaseURL: false };
      self.url = user;
      const tmp3 = trimControlChars(self.input);
      if (tmp3 !== self.input) {
        self.parseError = true;
      }
      self.input = tmp3;
    }
    const tmp4 = trimTabAndNewline(self.input);
    if (tmp4 !== self.input) {
      self.parseError = true;
    }
    self.input = tmp4;
    if (!str2) {
      str2 = "scheme start";
    }
    self.state = str2;
    self.buffer = "";
    self.atFlag = false;
    self.arrFlag = false;
    self.passwordTokenSeenFlag = false;
    const ucs2 = module_35.ucs2;
    self.input = ucs2.decode(self.input);
    if (self.pointer <= self.input.length) {
      while (true) {
        let tmp5 = self.input[self.pointer];
        let _isNaN = isNaN;
        let fromCodePointResult;
        if (!isNaN(tmp5)) {
          let _String = String;
          fromCodePointResult = String.fromCodePoint(tmp5);
        }
        let tmp7 = self["parse " + self.state](tmp5, fromCodePointResult);
        if (!tmp7) {
          break;
        } else {
          if (tmp7 === closure_7) {
            let flag3 = true;
            self.failure = true;
            break;
          } else {
            self.pointer = self.pointer + 1;
            if (self.pointer <= self.input.length) {
              continue;
            } else {
              break;
            }
            break;
          }
          break;
        }
      }
    }
  }
  "parse scheme start"(decodeResult, str) {
    const self = this;
    if (module_36.isASCIIAlpha(decodeResult)) {
      self.buffer = self.buffer + str.toLowerCase();
      self.state = "scheme";
    } else if (self.stateOverride) {
      self.parseError = true;
      return closure_7;
    } else {
      self.state = "no scheme";
      self.pointer = self.pointer - 1;
    }
    return true;
  }
  "parse scheme"(decodeResult, str) {
    const self = this;
    if (!module_36.isASCIIAlphanumeric(decodeResult)) {
      if (decodeResult !== 43) {
        if (decodeResult !== 45) {
          if (decodeResult !== 46) {
            if (decodeResult === 58) {
              if (self.stateOverride) {
                if (isSpecial(self.url)) {
                  if (!isSpecialScheme(self.buffer)) {
                    return false;
                  }
                }
                if (!isSpecial(self.url)) {
                  if (isSpecialScheme(self.buffer)) {
                    return false;
                  }
                }
                if (includesCredentials(self.url)) {
                  if (self.buffer === "file") {
                    return false;
                  }
                }
                if (self.url.scheme === "file") {
                  return false;
                }
              }
              self.url.scheme = self.buffer;
              if (self.stateOverride) {
                if (self.url.port === defaultPort(self.url.scheme)) {
                  self.url.port = null;
                }
                return false;
              } else {
                self.buffer = "";
                if (self.url.scheme === "file") {
                  if (self.input[self.pointer + 1] !== 47) {
                    self.parseError = true;
                  }
                  self.state = "file";
                } else {
                  if (isSpecial(self.url)) {
                    if (self.base !== null) {
                      if (self.base.scheme === self.url.scheme) {
                        self.state = "special relative or authority";
                      }
                    }
                  }
                  if (isSpecial(self.url)) {
                    self.state = "special authority slashes";
                  } else if (self.input[self.pointer + 1] === 47) {
                    self.state = "path or authority";
                    self.pointer = self.pointer + 1;
                  } else {
                    self.url.cannotBeABaseURL = true;
                    const path = self.url.path;
                    path.push("");
                    self.state = "cannot-be-a-base-URL path";
                  }
                }
              }
            } else if (self.stateOverride) {
              self.parseError = true;
              return closure_7;
            } else {
              self.buffer = "";
              self.state = "no scheme";
              self.pointer = -1;
            }
          }
          return true;
        }
      }
    }
    self.buffer = self.buffer + str.toLowerCase();
  }
  "parse no scheme"(arg0) {
    const self = this;
    if (this.base !== null) {
      if (self.base.cannotBeABaseURL) {
        if (arg0 === 35) {
          self.url.scheme = self.base.scheme;
          const path = self.base.path;
          self.url.path = path.slice();
          self.url.query = self.base.query;
          self.url.fragment = "";
          self.url.cannotBeABaseURL = true;
          self.state = "fragment";
        }
        return true;
      }
      if (self.base.scheme === "file") {
        self.state = "file";
        self.pointer = self.pointer - 1;
      } else {
        self.state = "relative";
        self.pointer = self.pointer - 1;
      }
    }
    return closure_7;
  }
  "parse special relative or authority"(arg0) {
    const self = this;
    if (arg0 === 47) {
      if (self.input[self.pointer + 1] === 47) {
        self.state = "special authority ignore slashes";
        self.pointer = self.pointer + 1;
      }
      return true;
    }
    self.parseError = true;
    self.state = "relative";
    self.pointer = self.pointer - 1;
  }
  "parse path or authority"(arg0) {
    const self = this;
    if (arg0 === 47) {
      self.state = "authority";
    } else {
      self.state = "path";
      self.pointer = self.pointer - 1;
    }
    return true;
  }
  "parse relative"(arg0) {
    const self = this;
    this.url.scheme = this.base.scheme;
    if (isNaN(arg0)) {
      self.url.username = self.base.username;
      self.url.password = self.base.password;
      self.url.host = self.base.host;
      self.url.port = self.base.port;
      const path = self.base.path;
      self.url.path = path.slice();
      self.url.query = self.base.query;
    } else if (arg0 === 47) {
      self.state = "relative slash";
    } else if (arg0 === 63) {
      self.url.username = self.base.username;
      self.url.password = self.base.password;
      self.url.host = self.base.host;
      self.url.port = self.base.port;
      const path1 = self.base.path;
      self.url.path = path1.slice();
      self.url.query = "";
      self.state = "query";
    } else if (arg0 === 35) {
      self.url.username = self.base.username;
      self.url.password = self.base.password;
      self.url.host = self.base.host;
      self.url.port = self.base.port;
      const path2 = self.base.path;
      self.url.path = path2.slice();
      self.url.query = self.base.query;
      self.url.fragment = "";
      self.state = "fragment";
    } else {
      if (isSpecial(self.url)) {
        if (arg0 === 92) {
          self.parseError = true;
          self.state = "relative slash";
        }
      }
      self.url.username = self.base.username;
      self.url.password = self.base.password;
      self.url.host = self.base.host;
      self.url.port = self.base.port;
      const path3 = self.base.path;
      self.url.path = path3.slice(0, self.base.path.length - 1);
      self.state = "path";
      self.pointer = self.pointer - 1;
    }
    return true;
  }
  "parse relative slash"(arg0) {
    const self = this;
    if (isSpecial(this.url)) {
      if (arg0 !== 47) {
        return true;
      }
      if (arg0 === 92) {
        self.parseError = true;
      }
      self.state = "special authority ignore slashes";
    }
    if (arg0 === 47) {
      self.state = "authority";
    } else {
      self.url.username = self.base.username;
      self.url.password = self.base.password;
      self.url.host = self.base.host;
      self.url.port = self.base.port;
      self.state = "path";
      self.pointer = self.pointer - 1;
    }
  }
  "parse special authority slashes"(arg0) {
    const self = this;
    if (arg0 === 47) {
      if (self.input[self.pointer + 1] === 47) {
        self.state = "special authority ignore slashes";
        self.pointer = self.pointer + 1;
      }
      return true;
    }
    self.parseError = true;
    self.state = "special authority ignore slashes";
    self.pointer = self.pointer - 1;
  }
  "parse special authority ignore slashes"(arg0) {
    const self = this;
    if (arg0 !== 47) {
      if (arg0 !== 92) {
        self.state = "authority";
        self.pointer = self.pointer - 1;
      }
      return true;
    }
    self.parseError = true;
  }
  "parse authority"(arg0, arg1) {
    let tmp7;
    const self = this;
    if (arg0 === 64) {
      self.parseError = true;
      if (self.atFlag) {
        self.buffer = `%40${self.buffer}`;
      }
      self.atFlag = true;
      const tmp6 = countSymbols(self.buffer);
      let num6 = 0;
      if (0 < tmp6) {
        while (true) {
          let buffer = self.buffer;
          let codePointAtResult = buffer.codePointAt(num6);
          let tmp10 = tmp7;
          if (codePointAtResult === 58) {
            if (!self.passwordTokenSeenFlag) {
              self.passwordTokenSeenFlag = true;
            }
            num6 = num6 + 1;
            tmp7 = tmp10;
            if (num6 >= tmp6) {
              break;
            }
          }
          let tmp13 = percentEncodeChar(codePointAtResult, isUserinfoPercentEncode);
          let url = self.url;
          if (self.passwordTokenSeenFlag) {
            url.password = url.password + tmp13;
            tmp10 = tmp13;
          } else {
            url.username = url.username + tmp13;
            tmp10 = tmp13;
          }
        }
      }
      self.buffer = "";
    } else {
      const _isNaN = isNaN;
      if (!isNaN(arg0)) {
        if (arg0 !== 47) {
          if (arg0 !== 63) {
            if (arg0 !== 35) {
              self.buffer = self.buffer + arg1;
            }
          }
        }
      }
      if (self.atFlag) {
        if (self.buffer === "") {
          self.parseError = true;
          return closure_7;
        }
      }
      self.pointer = self.pointer - (countSymbols(self.buffer) + 1);
      self.buffer = "";
      self.state = "host";
    }
    return true;
  }
  "parse port"(decodeResult, arg1) {
    const self = this;
    if (module_36.isASCIIDigit(decodeResult)) {
      self.buffer = self.buffer + arg1;
    } else {
      const _isNaN = isNaN;
      if (!isNaN(decodeResult)) {
        if (decodeResult !== 47) {
          if (decodeResult !== 63) {
            if (decodeResult !== 35) {
              if (!isSpecial(self.url)) {
                if (!self.stateOverride) {
                  self.parseError = true;
                  return closure_7;
                }
              }
            }
          }
        }
      }
      if (self.buffer !== "") {
        const _parseInt = parseInt;
        const parsed = parseInt(self.buffer);
        const _Math = Math;
        if (parsed > Math.pow(2, 16) - 1) {
          self.parseError = true;
          return closure_7;
        } else {
          const url = self.url;
          let tmp6 = null;
          if (parsed !== defaultPort(self.url.scheme)) {
            tmp6 = parsed;
          }
          url.port = tmp6;
          self.buffer = "";
        }
      }
      if (self.stateOverride) {
        return false;
      } else {
        self.state = "path start";
        self.pointer = self.pointer - 1;
      }
    }
    return true;
  }
  "parse file"(arg0) {
    const self = this;
    this.url.scheme = "file";
    if (arg0 !== 47) {
      if (arg0 !== 92) {
        if (self.base !== null) {
          if (self.base.scheme === "file") {
            const _isNaN = isNaN;
            if (isNaN(arg0)) {
              self.url.host = self.base.host;
              const path = self.base.path;
              self.url.path = path.slice();
              self.url.query = self.base.query;
            } else if (arg0 === 63) {
              self.url.host = self.base.host;
              const path1 = self.base.path;
              self.url.path = path1.slice();
              self.url.query = "";
              self.state = "query";
            } else if (arg0 === 35) {
              self.url.host = self.base.host;
              const path2 = self.base.path;
              self.url.path = path2.slice();
              self.url.query = self.base.query;
              self.url.fragment = "";
              self.state = "fragment";
            } else {
              if (startsWithWindowsDriveLetter(self.input, self.pointer)) {
                self.parseError = true;
              } else {
                self.url.host = self.base.host;
                const path3 = self.base.path;
                self.url.path = path3.slice();
                shortenPath(self.url);
              }
              self.state = "path";
              self.pointer = self.pointer - 1;
            }
          }
        }
        self.state = "path";
        self.pointer = self.pointer - 1;
      }
      return true;
    }
    if (arg0 === 92) {
      self.parseError = true;
    }
    self.state = "file slash";
  }
  "parse file slash"(arg0) {
    const self = this;
    if (arg0 !== 47) {
      if (arg0 !== 92) {
        if (self.base !== null) {
          if (self.base.scheme === "file") {
            if (!startsWithWindowsDriveLetter(self.input, self.pointer)) {
              const url = self.url;
              if (isNormalizedWindowsDriveLetterString(self.base.path[0])) {
                const path = url.path;
                path.push(self.base.path[0]);
              } else {
                url.host = self.base.host;
              }
            }
          }
        }
        self.state = "path";
        self.pointer = self.pointer - 1;
      }
      return true;
    }
    if (arg0 === 92) {
      self.parseError = true;
    }
    self.state = "file host";
  }
  "parse file host"(arg0, arg1) {
    const self = this;
    if (!isNaN(arg0)) {
      if (arg0 !== 47) {
        if (arg0 !== 92) {
          if (arg0 !== 63) {
            if (arg0 !== 35) {
              self.buffer = self.buffer + arg1;
            }
            return true;
          }
        }
      }
    }
    self.pointer = self.pointer - 1;
    if (!self.stateOverride) {
      if (isWindowsDriveLetterString(self.buffer)) {
        self.parseError = true;
        self.state = "path";
      }
    }
    if (self.buffer === "") {
      self.url.host = "";
      if (self.stateOverride) {
        return false;
      } else {
        self.state = "path start";
      }
    } else {
      let str2 = parseHost(self.buffer, isNotSpecial(self.url));
      if (str2 === closure_7) {
        return closure_7;
      } else {
        if (str2 === "localhost") {
          str2 = "";
        }
        self.url.host = str2;
        if (self.stateOverride) {
          return false;
        } else {
          self.buffer = "";
          self.state = "path start";
        }
      }
    }
  }
  "parse path start"(arg0) {
    const self = this;
    if (isSpecial(this.url)) {
      if (arg0 === 92) {
        self.parseError = true;
      }
      self.state = "path";
      if (arg0 !== 47) {
        if (arg0 !== 92) {
          self.pointer = self.pointer - 1;
        }
      }
    } else {
      if (!self.stateOverride) {
        if (arg0 === 63) {
          self.url.query = "";
          self.state = "query";
        }
      }
      if (!self.stateOverride) {
        if (arg0 === 35) {
          self.url.fragment = "";
          self.state = "fragment";
        }
      }
      if (arg0 !== undefined) {
        self.state = "path";
        if (arg0 !== 47) {
          self.pointer = self.pointer - 1;
        }
      }
    }
    return true;
  }
  "parse path"(decodeResult) {
    const self = this;
    if (!isNaN(decodeResult)) {
      if (decodeResult !== 47) {
        if (!isSpecial(self.url)) {
          if (!self.stateOverride) {
            if (decodeResult !== 63) {
              return true;
            }
          }
          if (decodeResult === 37) {
            if (!module_36.isASCIIHex(self.input[self.pointer + 1])) {
              self.parseError = true;
            }
          }
          self.buffer = self.buffer + percentEncodeChar(decodeResult, isPathPercentEncode);
        }
      }
    }
    if (isSpecial(self.url)) {
      if (decodeResult === 92) {
        self.parseError = true;
      }
    }
    if (isDoubleDot(self.buffer)) {
      shortenPath(self.url);
      if (decodeResult !== 47) {
        if (!isSpecial(self.url)) {
          const path = self.url.path;
          path.push("");
        }
      }
    } else {
      if (isSingleDot(self.buffer)) {
        if (decodeResult !== 47) {
          const path1 = self.url.path;
          path1.push("");
        }
      }
      if (!isSingleDot(self.buffer)) {
        if (self.url.scheme === "file") {
          if (self.url.path.length === 0) {
            if (isWindowsDriveLetterString(self.buffer)) {
              if (self.url.host !== "") {
                if (self.url.host !== null) {
                  self.parseError = true;
                  self.url.host = "";
                }
              }
              self.buffer = `${self.buffer[0]}:`;
            }
          }
        }
        const path2 = self.url.path;
        path2.push(self.buffer);
      }
    }
    self.buffer = "";
    if (self.url.scheme === "file") {
      if (self.url.path.length > 1) {
        if (self.url.path[0] === "") {
          self.parseError = true;
          const path3 = self.url.path;
          path3.shift();
          while (self.url.path.length > 1) {
            if (self.url.path[0] !== "") {
              break;
            }
          }
        }
      }
    }
    if (decodeResult === 63) {
      self.url.query = "";
      self.state = "query";
    }
    if (decodeResult === 35) {
      self.url.fragment = "";
      self.state = "fragment";
    }
  }
  "parse cannot-be-a-base-URL path"(decodeResult) {
    const self = this;
    if (decodeResult === 63) {
      self.url.query = "";
      self.state = "query";
    } else if (decodeResult === 35) {
      self.url.fragment = "";
      self.state = "fragment";
    } else {
      const _isNaN2 = isNaN;
      if (!isNaN(decodeResult)) {
        if (decodeResult !== 37) {
          self.parseError = true;
        }
      }
      if (decodeResult === 37) {
        if (!module_36.isASCIIHex(self.input[self.pointer + 1])) {
          self.parseError = true;
        }
      }
      const _isNaN = isNaN;
      if (!isNaN(decodeResult)) {
        const path = self.url.path;
        path[0] = path[0] + percentEncodeChar(decodeResult, isC0ControlPercentEncode);
      }
    }
    return true;
  }
  "parse query"(arg0, arg1) {
    const self = this;
    if (!isNaN(arg0)) {
      if (!self.stateOverride) {
        return true;
      }
      if (arg0 === 37) {
        if (!module_36.isASCIIHex(self.input[self.pointer + 1])) {
          self.parseError = true;
        }
      }
      self.buffer = self.buffer + arg1;
    }
    if (isSpecial(self.url)) {
      const fromResult = Buffer.from(self.buffer);
      let num5 = 0;
      if (0 < fromResult.length) {
        while (true) {
          if (fromResult[num5] >= 33) {
            if (fromResult[num5] <= 126) {
              if (fromResult[num5] !== 34) {
                if (fromResult[num5] !== 35) {
                  if (fromResult[num5] !== 60) {
                    if (fromResult[num5] !== 62) {
                      if (fromResult[num5] !== 39) {
                        let url = self.url;
                        let _String = String;
                        url.query = url.query + String.fromCodePoint(fromResult[num5]);
                      }
                    }
                    num5 = num5 + 1;
                    if (num5 >= fromResult.length) {
                      break;
                    }
                  }
                }
              }
            }
          }
          let url2 = self.url;
          url2.query = url2.query + closure_4(fromResult[num5]);
        }
      }
      self.buffer = "";
      if (arg0 === 35) {
        self.url.fragment = "";
        self.state = "fragment";
      }
    }
    self.encodingOverride = "utf-8";
  }
  "parse fragment"(decodeResult) {
    const self = this;
    if (!isNaN(decodeResult)) {
      if (decodeResult === 0) {
        self.parseError = true;
      } else {
        if (decodeResult === 37) {
          if (!module_36.isASCIIHex(self.input[self.pointer + 1])) {
            self.parseError = true;
          }
        }
        const url = self.url;
        url.fragment = url.fragment + percentEncodeChar(decodeResult, isFragmentPercentEncode);
      }
    }
    return true;
  }
}
function startsWithWindowsDriveLetter(input, pointer) {
  const diff = input.length - pointer;
  let tmp2 = diff >= 2 && isWindowsDriveLetterCodePoints(input[pointer], input[pointer + 1]);
  if (tmp2) {
    const hasItem = diff === 2 || set3.has(input[pointer + 2]);
    tmp2 = hasItem;
  }
  return tmp2;
}
function serializeOrigin(port) {
  const text = `${port.scheme}://${serializeHost(port.host)}`;
  let text1 = text;
  if (port.port !== null) {
    text1 = `${port.scheme}://${serializeHost(port.host)}${":" + port.port}`;
  }
  return text1;
}
const Buffer = Buffer2.Buffer;
({ percentEncode: closure_4, percentDecode: closure_5 } = module_37);
let closure_6 = { ftp: 21, file: null, http: 80, https: 443, ws: 80, wss: 443 };
let closure_7 = Symbol("failure");
const set = new Set([47, 58, 59, 61, 64, 91, 92, 93, 94, 124]);
const set1 = new Set([32, 34, 60, 62, 96]);
const set2 = new Set([35, 63, 123, 125]);
function parseHostName(arg0, arg1) {
  const self = this;
  if (this.stateOverride) {
    if (self.url.scheme === "file") {
      self.pointer = self.pointer - 1;
      self.state = "file host";
    }
    return true;
  }
  if (arg0 === 58) {
    if (!self.arrFlag) {
      if (self.buffer === "") {
        self.parseError = true;
        return closure_7;
      } else {
        const tmp3 = parseHost(self.buffer, isNotSpecial(self.url));
        if (tmp3 === closure_7) {
          return closure_7;
        } else {
          self.url.host = tmp3;
          self.buffer = "";
          self.state = "port";
          if (self.stateOverride === "hostname") {
            return false;
          }
        }
      }
    }
  }
  if (!isNaN(arg0)) {
    if (arg0 !== 47) {
      if (arg0 !== 63) {
        if (arg0 !== 35) {
          if (arg0 === 91) {
            self.arrFlag = true;
          } else if (arg0 === 93) {
            self.arrFlag = false;
          }
          self.buffer = self.buffer + arg1;
        }
      }
    }
  }
  self.pointer = self.pointer - 1;
  if (isSpecial(self.url)) {
    if (self.buffer === "") {
      self.parseError = true;
      return closure_7;
    }
  }
  if (self.stateOverride) {
    if (self.buffer === "") {
      self.parseError = true;
      return false;
    }
  }
  const tmp11 = parseHost(self.buffer, isNotSpecial(self.url));
  if (tmp11 === closure_7) {
    return closure_7;
  } else {
    self.url.host = tmp11;
    self.buffer = "";
    self.state = "path start";
    if (self.stateOverride) {
      return false;
    }
  }
}
URLStateMachine.prototype["parse host"] = parseHostName;
URLStateMachine.prototype["parse hostname"] = parseHostName;
const set3 = new Set([47, 92, 63, 35]);
module.exports.serializeURL = function serializeURL(_url, arg1) {
  let text = `${_url.scheme}:`;
  if (_url.host !== null) {
    let text1 = `${_url.scheme}://`;
    if (_url.username !== "") {
      let text2 = `${_url.scheme}://${_url.username}`;
      if (_url.password !== "") {
        text2 = `${_url.scheme}://${_url.username}${":" + _url.password}`;
      }
      text1 = `${tmp5}@`;
    }
    text = text1 + serializeHost(_url.host);
    if (_url.port !== null) {
      text = `${tmp}:${_url.port}`;
    }
  } else if (_url.host === null) {
    if (_url.scheme === "file") {
      text = `${tmp}//`;
    }
  }
  if (_url.cannotBeABaseURL) {
    text = text + _url.path[0];
  } else {
    const path = _url.path;
    const tmp12 = path[Symbol.iterator]();
    while (tmp12 !== undefined) {
      text = `${tmp}/${tmp13}`;
      continue;
    }
  }
  if (_url.query !== null) {
    text = `${tmp}?${_url.query}`;
  }
  const tmp18 = arg1;
  if (!tmp18) {
    if (_url.fragment !== null) {
      text = `${tmp}#${_url.fragment}`;
    }
  }
  return text;
};
module.exports.serializeURLOrigin = (scheme) => {
  let _exports;
  let _exports2;
  scheme = scheme.scheme;
  if ("blob" === scheme) {
    try {
      ({ exports: _exports, exports: _exports2 } = module);
      return _exports.serializeURLOrigin(_exports2.parseURL(scheme.path[0]));
    } catch (err) {
      return "null";
    }
  } else {
    if ("ftp" !== scheme) {
      if ("http" !== scheme) {
        if ("https" !== scheme) {
          if ("ws" !== scheme) {
            if ("wss" !== scheme) {
              if ("file" === scheme) {
                return "null";
              } else {
                return "null";
              }
            }
          }
        }
      }
    }
    const obj = {};
    ({ scheme: obj.scheme, host: obj.host, port: obj.port } = scheme);
    return serializeOrigin(obj);
  }
};
module.exports.basicURLParse = (input, arg1) => {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const tmp = new URLStateMachine(input, obj.baseURL, obj.encodingOverride, obj.url, obj.stateOverride);
  if (tmp.failure) {
    return null;
  } else {
    return tmp.url;
  }
};
module.exports.setTheUsername = (username, arg1) => {
  let length;
  username.username = "";
  const ucs2 = module_35.ucs2;
  const decodeResult = ucs2.decode(arg1);
  let num = 0;
  if (0 < decodeResult.length) {
    do {
      username.username = username.username + percentEncodeChar(decodeResult[num], isUserinfoPercentEncode);
      num = num + 1;
      length = decodeResult.length;
    } while (num < length);
  }
};
module.exports.setThePassword = (password, arg1) => {
  let length;
  password.password = "";
  const ucs2 = module_35.ucs2;
  const decodeResult = ucs2.decode(arg1);
  let num = 0;
  if (0 < decodeResult.length) {
    do {
      password.password = password.password + percentEncodeChar(decodeResult[num], isUserinfoPercentEncode);
      num = num + 1;
      length = decodeResult.length;
    } while (num < length);
  }
};
module.exports.serializeHost = serializeHost;
module.exports.cannotHaveAUsernamePasswordPort = function cannotHaveAUsernamePasswordPort(_url) {
  const cannotBeABaseURL = _url.host === null || _url.host === "" || _url.cannotBeABaseURL || _url.scheme === "file";
  return cannotBeABaseURL;
};
module.exports.serializeInteger = (arg0) => String(arg0);
module.exports.parseURL = (arg0, arg1) => {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const _exports = module.exports;
  const obj3 = {};
  ({ baseURL: obj2.baseURL, encodingOverride: obj2.encodingOverride } = obj);
  return _exports.basicURLParse(arg0, obj3);
};
