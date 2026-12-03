// Module ID: 33
// Function ID: 999
// Name: byteLength
// Dependencies: []
// Exports: byteLength, fromByteArray, toByteArray

// Module 33 (byteLength)
let num;
function getLens(arr) {
  if (arr.length % 4 > 0) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Invalid string. Length must be a multiple of 4");
    throw error;
  } else {
    let index = arr.indexOf("=");
    if (index === -1) {
      index = length;
    }
    let num2 = 0;
    if (index !== arr.length) {
      num2 = 4 - index % 4;
    }
    items = [index, num2];
    return items;
  }
}
function _byteLength(arg0, lens, lens2) {
  return (lens + lens2) * 3 / 4 - lens2;
}
function tripletToBase64(arg0) {
  return items[arg0 >> 18 & 63] + items[arg0 >> 12 & 63] + items[arg0 >> 6 & 63] + items[arg0 & 63];
}
function encodeChunk(arg0, arg1, arg2) {
  let sum = arg1;
  items = [];
  if (arg1 < arg2) {
    do {
      let arr = items.push(tripletToBase64((arg0[sum] << 16 & 16711680) + (arg0[sum + 1] << 8 & 65280) + (arg0[sum + 2] & 255)));
      sum = sum + 3;
    } while (sum < arg2);
  }
  return items.join("");
}
let items = [];
const items1 = [];
let closure_2 = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
for (let num = 0; num < "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".length; num = num + 1) {
  items[num] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[num];
  let charCodeAt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charCodeAt;
  items1["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charCodeAt(num)] = num;
}
items1["-".charCodeAt(0)] = 62;
items1["_".charCodeAt(0)] = 63;

export function byteLength(arr) {
  const tmp = getLens(arr);
  return (tmp[0] + tmp[1]) * 3 / 4 - tmp[1];
}
export function toByteArray(_response) {
  const tmp = getLens(_response);
  const first = tmp[0];
  const tmp4 = new closure_2(_byteLength(undefined, first, tmp[1]));
  let diff = first;
  if (tmp[1] > 0) {
    diff = first - 4;
  }
  let num2 = 0;
  let num3 = 0;
  let num4 = 0;
  let num5 = 0;
  if (0 < diff) {
    do {
      let tmp7 = items1[_response.charCodeAt(_response, num3)] << 18;
      let tmp9 = items1[_response.charCodeAt(_response, num3 + 1)] << 12;
      let tmp11 = items1[_response.charCodeAt(_response, num3 + 2)] << 6;
      let tmp13 = tmp7 | tmp9 | tmp11 | items1[_response.charCodeAt(_response, num3 + 3)];
      let tmp14 = +num2;
      tmp4[tmp14] = tmp13 >> 16 & 255;
      let tmp15 = +tmp14 + 1;
      tmp4[tmp15] = tmp13 >> 8 & 255;
      let tmp16 = +tmp15 + 1;
      num2 = tmp16 + 1;
      tmp4[tmp16] = tmp13 & 255;
      num3 = num3 + 4;
      num4 = num2;
      num5 = num3;
    } while (num3 < diff);
  }
  let sum = num4;
  if (tmp[1] === 2) {
    sum = tmp21 + 1;
    const tmp19 = items1[_response.charCodeAt(_response, num5)] << 2;
    tmp4[+num4] = (tmp19 | items1[_response.charCodeAt(_response, num5 + 1)] >> 4) & 255;
  }
  if (tmp[1] === 1) {
    const tmp23 = items1[_response.charCodeAt(_response, num5)] << 10;
    const tmp25 = items1[_response.charCodeAt(_response, num5 + 1)] << 4;
    const tmp27 = tmp23 | tmp25 | items1[_response.charCodeAt(_response, num5 + 2)] >> 2;
    tmp4[+sum] = tmp27 >> 8 & 255;
    tmp4[+(+sum + 1)] = tmp27 & 255;
  }
  return tmp4;
}
export function fromByteArray(uint8Array) {
  let sum;
  const result = length % 3;
  items = [];
  const diff = length - result;
  let num = 0;
  if (0 < diff) {
    do {
      sum = num + 16383;
      let tmp6 = sum;
      let push = items.push;
      let tmp3 = encodeChunk;
      if (sum > diff) {
        tmp6 = diff;
      }
      let arr = push(tmp3(uint8Array, num, tmp6));
      num = sum;
    } while (sum < diff);
  }
  if (result === 1) {
    items.push(`${items[uint8Array[uint8Array.length - 1] >> 2]}${items[uint8Array[uint8Array.length - 1] << 4 & 63]}==`);
  } else if (result === 2) {
    const sum1 = (uint8Array[length - 2] << 8) + uint8Array[length - 1];
    items.push(`${items[tmp12 >> 10]}${items[tmp12 >> 4 & 63]}${items[tmp12 << 2 & 63]}=`);
  }
  return items.join("");
}
