// Module ID: 35
// Function ID: 1010
// Dependencies: []

// Module 35
let obj2;
function error(arg0) {
  const rangeError = new RangeError(closure_3[arg0]);
  throw rangeError;
}
function map(arg0, fn) {
  let tmp3;
  const items = [];
  let diff = tmp - 1;
  if (+arg0.length) {
    do {
      items[diff] = fn(arg0[diff]);
      tmp3 = +diff;
      diff = tmp3 - 1;
    } while (tmp3);
  }
  return items;
}
function mapDomain(str, arg1) {
  const parts = str.split("@");
  let str2 = "";
  if (parts.length > 1) {
    str2 = `${arr[0]}@`;
    str = parts[1];
  }
  const str3 = str.replace(closure_2, ".");
  const obj = map(str3.split("."), arg1);
  return str2 + obj.join(".");
}
function ucs2decode(c1) {
  let tmp;
  const items = [];
  let num = 0;
  if (0 < c1.length) {
    while (true) {
      let tmp2 = +num;
      let sum = tmp2 + 1;
      let charCodeAtResult = c1.charCodeAt(tmp2);
      let tmp5 = tmp;
      if (charCodeAtResult >= 55296) {
        if (charCodeAtResult <= 56319) {
          if (sum < length) {
            let diff;
            let tmp8 = +sum;
            let sum1 = tmp8 + 1;
            let charCodeAtResult1 = c1.charCodeAt(tmp8);
            if ((charCodeAtResult1 & 64512) === 56320) {
              let arr = items.push(((charCodeAtResult & 1023) << 10) + (charCodeAtResult1 & 1023) + 65536);
              diff = sum1;
              tmp5 = charCodeAtResult1;
            } else {
              let arr4 = items.push(charCodeAtResult);
              diff = sum1 - 1;
              tmp5 = charCodeAtResult1;
            }
            num = diff;
            tmp = tmp5;
            if (diff >= length) {
              break;
            }
          }
        }
      }
      let arr5 = items.push(charCodeAtResult);
      diff = sum;
    }
  }
  return items;
}
const re0 = /^xn--/;
const re1 = /[^\0-\x7F]/;
const re2 = /[\x2E\u3002\uFF0E\uFF61]/g;
let closure_3 = { overflow: "Overflow: input needs wider integers to process", "not-basic": "Illegal input >= 0x80 (not a basic code point)", "invalid-input": "Invalid input" };
function basicToDigit(arg0) {
  if (arg0 >= 48) {
    if (arg0 < 58) {
      return 26 + (arg0 - 48);
    }
  }
  if (arg0 >= 65) {
    if (arg0 < 91) {
      return arg0 - 65;
    }
  }
  if (arg0 >= 97) {
    if (arg0 < 123) {
      return arg0 - 97;
    }
  }
  return 36;
}
function digitToBasic(arg0, arg1) {
  return arg0 + 22 + 75 * (arg0 < 26) - ((0 != 0) << 5);
}
function adapt(arg0, sum2, arg2) {
  let tmp2;
  const tmp = arg2;
  if (tmp) {
    tmp2 = floor(arg0 / 700);
  } else {
    tmp2 = arg0 >> 1;
  }
  let sum = tmp2 + floor(tmp2 / sum2);
  let num3 = 0;
  let num4 = 0;
  let tmp5 = sum;
  if (sum > 455) {
    do {
      sum = floor(sum / 35);
      num3 = num3 + 36;
      num4 = num3;
      tmp5 = sum;
    } while (sum > 455);
  }
  return floor(num4 + 36 * tmp5 / (tmp5 + 38));
}
function decode(arr) {
  let num3;
  let sum;
  let tmp5;
  const items = [];
  let num = arr.lastIndexOf("-");
  if (num < 0) {
    num = 0;
  }
  let num2 = 128;
  for (let num3 = 0; num3 < num; num3 = num3 + 1) {
    if (arr.charCodeAt(num3) >= num2) {
      let tmp3 = error("not-basic");
    }
    arr = items.push(arr.charCodeAt(num3));
  }
  let num4 = 0;
  if (num > 0) {
    num4 = num + 1;
  }
  let num6 = 72;
  let num7 = 0;
  if (num4 < arr.length) {
    let tmp9 = num4;
    let tmp10 = tmp5;
    let tmp11 = num7;
    let num8 = 1;
    let num9 = 36;
    do {
      let sum1;
      while (true) {
        if (tmp9 >= length) {
          let tmp18 = error("invalid-input");
        }
        let tmp20 = +tmp9;
        sum = tmp20 + 1;
        let tmp22 = basicToDigit(arr.charCodeAt(tmp20));
        if (tmp22 >= 36) {
          let tmp24 = error("invalid-input");
        }
        if (tmp22 > floor((2147483647 - tmp11) / num8)) {
          let tmp27 = error("overflow");
        }
        sum1 = tmp11 + tmp22 * num8;
        let num10 = 1;
        if (num9 > num6) {
          let num11 = 26;
          if (num9 < num6 + 26) {
            num11 = num9 - num6;
          }
          num10 = num11;
        }
        if (tmp22 < num10) {
          break;
        } else {
          let diff = 36 - num10;
          if (num8 > floor(2147483647 / diff)) {
            let tmp32 = error("overflow");
          }
          num8 = num8 * diff;
          num9 = num9 + 36;
          tmp11 = sum1;
          tmp9 = sum;
          tmp10 = diff;
          continue;
        }
      }
      let sum2 = items.length + 1;
      let result = sum1 / sum2;
      let tmp35 = adapt(sum1 - num7, sum2, num7 === 0);
      if (floor(result) > 2147483647 - num2) {
        let tmp39 = error("overflow");
      }
      let sum3 = num2 + floor(result);
      let result1 = sum1 % sum2;
      num7 = result1 + 1;
      let spliceResult = items.splice(result1, 0, sum3);
      num2 = sum3;
      num6 = tmp35;
      num4 = sum;
      tmp5 = tmp10;
    } while (sum < arr.length);
  }
  const items1 = [...items];
  return String.fromCodePoint.apply(items1);
}
function encode(c1) {
  const items = [];
  const arr2 = ucs2decode(c1);
  let num = 128;
  let num2 = 0;
  let num3 = 72;
  for (const item10026 of arr2) {
    if (item10026 < 128) {
      let arr = items.push(fromCharCode(tmp));
    }
    continue;
  }
  let sum2 = length2;
  if (items.length) {
    items.push("-");
  }
  if (sum2 < arr2.length) {
    let num4 = 2147483647;
    const iter = arr2[Symbol.iterator]();
    do {
      let nextResult = iter.next();
      while (iter !== undefined) {
        if (nextResult >= num) {
          if (tmp13 < num4) {
            num4 = nextResult;
          }
        }
        continue;
      }
      let sum = sum2 + 1;
      let tmp19 = sum;
      let diff = num4 - num;
      if (diff > floor((2147483647 - num2) / sum)) {
        let tmp26 = error("overflow");
      }
      let num5 = num2 + (num4 - num) * tmp19;
      let tmp31 = num4;
      for (const item10083 of arr2) {
        let tmp33 = item10083;
        if (item10083 < tmp31) {
          let sum1 = num5 + 1;
          num5 = sum1;
          if (sum1 > 2147483647) {
            let tmp38 = error("overflow");
          }
        }
        if (tmp33 === tmp31) {
          let tmp58 = num5;
          let num8 = 36;
          while (true) {
            let num6 = 1;
            if (num8 > num3) {
              let num7 = 26;
              if (num8 < num3 + 26) {
                num7 = num8 - num3;
              }
              num6 = num7;
            }
            let tmp47 = num6;
            if (tmp58 < num6) {
              break;
            } else {
              let diff1 = tmp58 - tmp47;
              let diff2 = 36 - tmp47;
              let arr7 = items.push(fromCharCode(digitToBasic(tmp47 + diff1 % diff2, 0)));
              tmp58 = floor(diff1 / diff2);
              num8 = num8 + 36;
              continue;
            }
          }
          let arr8 = items.push(fromCharCode(digitToBasic(tmp58, 0)));
          num3 = adapt(num5, tmp19, sum2 === tmp6);
          num5 = 0;
          sum2 = sum2 + 1;
        }
        continue;
      }
      num2 = num5 + 1;
      num = tmp31 + 1;
    } while (sum2 < arr2.length);
  }
  return items.join("");
}
let obj = {
  version: "2.3.1",
  ucs2: obj2,
  decode,
  encode,
  toASCII(arg0) {
    let regex;
    return mapDomain(arg0, (formatted) => {
      let text = formatted;
      if (regex.test(formatted)) {
        text = `xn--${closure_1_10(formatted)}`;
      }
      return text;
    });
  },
  toUnicode(arg0) {
    let regex;
    return mapDomain(arg0, (arr) => {
      let tmp = arr;
      if (regex.test(arr)) {
        const str = arr.slice(4);
        tmp = decode(str.toLowerCase());
      }
      return tmp;
    });
  }
};
obj2 = {
  decode: ucs2decode,
  encode: function ucs2encode(arg0) {
    const items = [...arg0];
    return String.fromCodePoint.apply(items);
  }
};

export default obj;
