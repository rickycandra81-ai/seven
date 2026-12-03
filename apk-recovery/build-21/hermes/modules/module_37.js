// Module ID: 37
// Function ID: 1030
// Dependencies: [38, 32, 36]

// Module 37
import Buffer2 from "Buffer" /* 32 */;
import _mod36 from "module_36" /* 36 */;
import _slicedToArray from "_slicedToArray" /* 38 */;

function strictlySplitByteSequence(arr, arg1) {
  const items = [];
  let index = arr.indexOf(38);
  let num = 0;
  let num2 = 0;
  while (index >= 0) {
    arr = items.push(arr.slice(num, index));
    let sum = index + 1;
    index = arr.indexOf(38, sum);
    num = sum;
    num2 = sum;
  }
  if (num2 !== arr.length) {
    items.push(arr.slice(num2));
  }
  return items;
}
function replaceByteInByteSequence(fromResult, arg1, arg2) {
  let index = fromResult.indexOf(arg1);
  if (index >= 0) {
    do {
      fromResult[index] = arg2;
      index = fromResult.indexOf(arg1, index + 1);
    } while (index >= 0);
  }
  return fromResult;
}
function percentEncode(arg0) {
  const str = arg0.toString(16);
  const formatted = str.toUpperCase();
  let text = formatted;
  if (formatted.length === 1) {
    text = `0${arr}`;
  }
  return "%" + text;
}
function percentDecode(fromResult) {
  const allocResult = Buffer.alloc(fromResult.byteLength);
  let num = 0;
  let num2 = 0;
  let num3 = 0;
  if (0 < fromResult.length) {
    while (true) {
      if (fromResult[num2] === 37) {
        if (isASCIIHex(fromResult[num2 + 1])) {
          let sum;
          let sum1;
          if (isASCIIHex(fromResult[num2 + 2])) {
            let tmp5 = +num;
            sum = tmp5 + 1;
            let _parseInt = parseInt;
            let str = fromResult.slice(num2 + 1, num2 + 3);
            allocResult[tmp5] = parseInt(str.toString(), 16);
            sum1 = num2 + 2;
          }
          num2 = sum1 + 1;
          num = sum;
          num3 = sum;
          if (num2 >= fromResult.length) {
            break;
          }
        }
      }
      let tmp8 = +num;
      sum = tmp8 + 1;
      allocResult[tmp8] = fromResult[num2];
      sum1 = num2;
    }
  }
  return allocResult.slice(0, num3);
}
function parseUrlencoded(arr) {
  const items = [];
  const tmp = strictlySplitByteSequence(arr, 38);
  const iter = tmp[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let arr3 = nextResult;
    if (nextResult.length === 0) {
      continue;
    } else {
      let substr;
      let substr1;
      let index = arr3.indexOf(61);
      let tmp23 = index;
      if (index >= 0) {
        substr = arr3.slice(0, tmp23);
        substr1 = arr3.slice(tmp23 + 1);
      } else {
        substr = nextResult;
        substr1 = Buffer.alloc(0);
      }
      let fromResult = Buffer.from(substr);
      let tmp11 = replaceByteInByteSequence(fromResult, 43, 32);
      let fromResult1 = Buffer.from(substr1);
      let tmp16 = replaceByteInByteSequence(fromResult1, 43, 32);
      let push = items.push;
      let str = percentDecode(fromResult);
      let items1 = [str.toString(), ];
      let str2 = percentDecode(fromResult1);
      items1[1] = str2.toString();
      arr = push(items1);
      continue;
    }
    continue;
  }
  return items;
}
function serializeUrlencodedByte(Buffer) {
  let str = "";
  const iter = Buffer[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (nextResult === 32) {
      str = `+`;
    } else {
      if (tmp2 !== 42) {
        if (tmp2 !== 45) {
          if (tmp2 !== 46) {
            if (tmp2 < 48) {
              if (tmp2 < 65) {
                if (tmp2 !== 95) {
                  if (tmp2 < 97) {
                    str = `+${percentEncode(tmp2)}`;
                  }
                }
              }
            }
          }
        }
      }
      let _String = String;
      str = str + String.fromCodePoint(tmp2);
    }
    continue;
  }
  return str;
}
let closure_0 = _slicedToArray.default;
const Buffer = Buffer2.Buffer;
const isASCIIHex = _mod36.isASCIIHex;
const obj = {
  percentEncode,
  percentDecode,
  parseUrlencoded(arg0) {
    return parseUrlencoded(Buffer.from(arg0));
  },
  serializeUrlencoded(_list) {
    let arr;
    let tmp7;
    let tmp;
    if (arguments.length > 1) {
      if (arguments[1] !== undefined) {
        tmp = arguments[1];
      }
    }
    let str = "utf-8";
    if (tmp !== undefined) {
      str = tmp;
    }
    let str2 = "";
    const entries = _list.entries();
    const tmp3 = entries[Symbol.iterator]();
    while (tmp3 !== undefined) {
      let tmp6 = closure_0(tmp4, 2);
      [tmp7, arr] = tmp6;
      let tmp8 = arr;
      let tmp11 = serializeUrlencodedByte(Buffer.from(arr[0]));
      let name = arr[1];
      if (arr.length > 2) {
        if (tmp8[2] !== undefined) {
          if (tmp8[2] === "hidden") {
            if (tmp11 === "_charset_") {
              name = str;
            }
          }
          if (tmp8[2] === "file") {
            name = name.name;
          }
        }
      }
      let tmp20 = serializeUrlencodedByte(Buffer.from(name));
      if (tmp7 !== 0) {
        str2 = `${str2}&`;
      }
      let _HermesInternal = HermesInternal;
      str2 = str2 + "" + tmp11 + "=" + tmp20;
      continue;
    }
    return str2;
  }
};

export default obj;
