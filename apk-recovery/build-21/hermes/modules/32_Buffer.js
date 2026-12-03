// Module ID: 32
// Function ID: 891
// Name: Buffer
// Dependencies: [33, 34]
// Exports: SlowBuffer

// Module 32 (Buffer)
import byteLength2 from "byteLength" /* 33 */;
import read_mod from "read" /* 34 */;

function typedArraySupport() {
  try {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    const uint8Array = new Uint8Array(1);
    const obj = {
      foo() {
          return 42;
        }
    };
    const _Object = Object;
    const _Uint8Array2 = Uint8Array;
    Object.setPrototypeOf(obj, Uint8Array.prototype);
    const _Object2 = Object;
    Object.setPrototypeOf(uint8Array, obj);
    return uint8Array.foo() === 42;
  } catch (err) {
    return false;
  }
}
function createBuffer(byteLength) {
  if (byteLength > c3) {
    const _RangeError = RangeError;
    const prototype2 = RangeError.prototype;
    const self3 = this;
    const self4 = this;
    const rangeError = new RangeError("The value \"" + byteLength + "\" is invalid for option \"size\"");
    throw rangeError;
  } else {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    const uint8Array = new Uint8Array(byteLength);
    const _Object = Object;
    Object.setPrototypeOf(uint8Array, Buffer.prototype);
    return uint8Array;
  }
}
class Buffer {
  constructor(deg, str, arg2) {
    if (typeof deg === "number") {
      if (typeof str === "string") {
        const _TypeError = TypeError;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("The \"string\" argument must be of type string. Received type number");
        throw typeError;
      } else {
        return allocUnsafe(deg);
      }
    } else {
      return from(deg, str, arg2);
    }
  }
  static from(arg0, arg1, arg2) {
  return from(arg0, arg1, arg2);
}
  static alloc(byteLength, arg1, arg2) {
  return alloc(byteLength, arg1, arg2);
}
  static allocUnsafe(deg) {
  return allocUnsafe(deg);
}
  static allocUnsafeSlow(deg) {
  return allocUnsafe(deg);
}
  static isBuffer(_isBuffer) {
    return _isBuffer != null && _isBuffer._isBuffer === true && _isBuffer !== Buffer.prototype;
  }
  static compare(offset, offset2) {
    let fromResult = offset;
    if (isInstance(offset, Uint8Array)) {
      fromResult = Buffer.from(offset, offset.offset, offset.byteLength);
    }
    let fromResult1 = offset2;
    if (isInstance(offset2, Uint8Array)) {
      fromResult1 = Buffer.from(offset2, offset2.offset, offset2.byteLength);
    }
    if (Buffer.isBuffer(fromResult)) {
      if (Buffer.isBuffer(fromResult1)) {
        if (fromResult === fromResult1) {
          return 0;
        } else {
          const _Math = Math;
          const bound = Math.min(length, length2);
          let num2 = 0;
          let tmp6 = length;
          let tmp7 = length2;
          if (0 < bound) {
            while (fromResult[num2] === fromResult1[num2]) {
              num2 = num2 + 1;
              tmp6 = length;
              tmp7 = length2;
            }
            tmp6 = fromResult[num2];
            tmp7 = fromResult1[num2];
          }
          if (tmp6 < tmp7) {
            return -1;
          } else if (tmp7 < tmp6) {
            return 1;
          } else {
            return 0;
          }
        }
      }
    }
    const typeError = new TypeError("The \"buf1\", \"buf2\" arguments must be one of type Buffer or Uint8Array");
    throw typeError;
  }
  static isEncoding(utf8) {
    const str = String(utf8);
    const formatted = str.toLowerCase();
    if ("hex" !== formatted) {
      if ("utf8" !== formatted) {
        if ("utf-8" !== formatted) {
          if ("ascii" !== formatted) {
            if ("latin1" !== formatted) {
              if ("binary" !== formatted) {
                if ("base64" !== formatted) {
                  if ("ucs2" !== formatted) {
                    if ("ucs-2" !== formatted) {
                      if ("utf16le" !== formatted) {
                        if ("utf-16le" !== formatted) {
                          return false;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return true;
  }
  static concat(c5, deg) {
    let length;
    let num = deg;
    if (Array.isArray(c5)) {
      if (c5.length === 0) {
        return Buffer.alloc(0);
      } else {
        if (num === undefined) {
          let num3 = 0;
          let num4 = 0;
          num = 0;
          if (0 < c5.length) {
            do {
              num3 = num3 + c5[num4].length;
              num4 = num4 + 1;
              num = num3;
              length = c5.length;
            } while (num4 < length);
          }
        }
        const allocUnsafeResult = Buffer.allocUnsafe(num);
        let num5 = 0;
        let num6 = 0;
        if (0 < c5.length) {
          while (true) {
            let arr2 = c5[num5];
            let _Uint8Array = Uint8Array;
            if (isInstance(arr2, Uint8Array)) {
              if (num6 + arr2.length > allocUnsafeResult.length) {
                let fromResult = Buffer.from(arr2);
                let copyResult = fromResult.copy(allocUnsafeResult, num6);
              } else {
                let _Uint8Array2 = Uint8Array;
                let callResult = set.call(allocUnsafeResult, arr2, num6);
              }
            } else if (!Buffer.isBuffer(arr2)) {
              break;
            } else {
              let copyResult1 = arr2.copy(allocUnsafeResult, num6);
            }
            num6 = num6 + arr2.length;
            num5 = num5 + 1;
          }
          const _TypeError2 = TypeError;
          const prototype2 = TypeError.prototype;
          const self3 = this;
          const self4 = this;
          const typeError = new TypeError("\"list\" argument must be an Array of Buffers");
          throw typeError;
        }
        return allocUnsafeResult;
      }
    } else {
      const _TypeError = TypeError;
      const self = this;
      const self2 = this;
      const typeError1 = new TypeError("\"list\" argument must be an Array of Buffers");
      throw typeError1;
    }
  }
  swap16() {
    const self = this;
    if (this.length % 2 !== 0) {
      const _RangeError = RangeError;
      const self2 = this;
      const self3 = this;
      const rangeError = new RangeError("Buffer size must be a multiple of 16-bits");
      throw rangeError;
    } else {
      let num2;
      for (let num2 = 0; num2 < length; num2 = num2 + 2) {
        let tmp2 = swap(self, num2, num2 + 1);
      }
      return self;
    }
  }
  swap32() {
    const self = this;
    if (this.length % 4 !== 0) {
      const _RangeError = RangeError;
      const self2 = this;
      const self3 = this;
      const rangeError = new RangeError("Buffer size must be a multiple of 32-bits");
      throw rangeError;
    } else {
      let num4;
      for (let num4 = 0; num4 < length; num4 = num4 + 4) {
        let tmp2 = swap(self, num4, num4 + 3);
        let tmp3 = swap(self, num4 + 1, num4 + 2);
      }
      return self;
    }
  }
  swap64() {
    const self = this;
    if (this.length % 8 !== 0) {
      const _RangeError = RangeError;
      const self2 = this;
      const self3 = this;
      const rangeError = new RangeError("Buffer size must be a multiple of 64-bits");
      throw rangeError;
    } else {
      let num8;
      for (let num8 = 0; num8 < length; num8 = num8 + 8) {
        let tmp2 = swap(self, num8, num8 + 7);
        let tmp3 = swap(self, num8 + 1, num8 + 6);
        let tmp4 = swap(self, num8 + 2, num8 + 5);
        let tmp5 = swap(self, num8 + 3, num8 + 4);
      }
      return self;
    }
  }
  toString() {
    const self = this;
    if (this.length === 0) {
      return "";
    } else if (arguments.length === 0) {
      return utf8Slice(self, 0, this.length);
    } else {
      return slowToString(...arguments);
    }
  }
  equals(arg0) {
    const self = this;
    if (Buffer.isBuffer(arg0)) {
      if (self === arg0) {
        return true;
      } else {
        return Buffer.compare(self, arg0) === 0;
      }
    } else {
      const _TypeError = TypeError;
      const self2 = this;
      const self3 = this;
      const typeError = new TypeError("Argument must be a Buffer");
      throw typeError;
    }
  }
  inspect() {
    const INSPECT_MAX_BYTES = exports.INSPECT_MAX_BYTES;
    const str = this.toString("hex", 0, INSPECT_MAX_BYTES);
    const str2 = str.replace(/(.{2})/g, "$1 ");
    const trimmed = str2.trim();
    let text = trimmed;
    if (this.length > INSPECT_MAX_BYTES) {
      text = `${tmp} ... `;
    }
    return "<Buffer " + text + ">";
  }
  compare(offset, arg1, arg2, arg3, arg4) {
    let num = arg1;
    let tmp = arg2;
    let num2 = arg3;
    let length = arg4;
    const self = this;
    let fromResult = offset;
    if (isInstance(offset, Uint8Array)) {
      fromResult = Buffer.from(offset, offset.offset, offset.byteLength);
    }
    if (Buffer.isBuffer(fromResult)) {
      if (num === undefined) {
        num = 0;
      }
      if (tmp === undefined) {
        let num3 = 0;
        if (fromResult) {
          num3 = fromResult.length;
        }
        tmp = num3;
      }
      if (num2 === undefined) {
        num2 = 0;
      }
      if (length === undefined) {
        length = self.length;
      }
      if (num >= 0) {
        if (tmp <= fromResult.length) {
          if (num2 >= 0) {
            if (length <= self.length) {
              if (num2 >= length) {
                if (num >= tmp) {
                  return 0;
                }
              }
              if (num2 >= length) {
                return -1;
              } else if (num >= tmp) {
                return 1;
              } else if (self === fromResult) {
                return 0;
              } else {
                const diff = tmp13 - tmp12;
                const diff1 = tmp11 - tmp10;
                const _Math = Math;
                const bound = Math.min(diff, diff1);
                const substr = self.slice(tmp12, tmp13);
                const substr1 = fromResult.slice(tmp10, tmp11);
                let num5 = 0;
                let tmp6 = diff;
                let tmp7 = diff1;
                if (0 < bound) {
                  while (substr[num5] === substr1[num5]) {
                    num5 = num5 + 1;
                    tmp6 = diff;
                    tmp7 = diff1;
                  }
                  tmp6 = substr[num5];
                  tmp7 = substr1[num5];
                }
                if (tmp6 < tmp7) {
                  return -1;
                } else if (tmp7 < tmp6) {
                  return 1;
                } else {
                  return 0;
                }
              }
            }
          }
        }
      }
      const _RangeError = RangeError;
      const prototype2 = RangeError.prototype;
      const self4 = this;
      const self5 = this;
      const rangeError = new RangeError("out of range index");
      throw rangeError;
    } else {
      const _TypeError = TypeError;
      const self2 = this;
      const self3 = this;
      const typeError = new TypeError("The \"target\" argument must be one of type Buffer or Uint8Array. Received type " + typeof fromResult);
      throw typeError;
    }
  }
  includes(arg0, arg1, arg2) {
    return this.indexOf(arg0, arg1, arg2) !== -1;
  }
  indexOf(fromResult, arg1, arg2) {
    return bidirectionalIndexOf(this, fromResult, arg1, arg2, true);
  }
  lastIndexOf(fromResult, arg1, arg2) {
    return bidirectionalIndexOf(this, fromResult, arg1, arg2, false);
  }
  write(byteLength, str, arg2, arg3) {
    let length;
    let num2;
    let str3;
    const self = this;
    if (str === undefined) {
      length = self.length;
      num2 = 0;
      str3 = "utf8";
    } else {
      if (arg2 === undefined) {
        if (typeof str === "string") {
          length = self.length;
          num2 = 0;
          str3 = str;
        }
      }
      const _isFinite = isFinite;
      if (isFinite(str)) {
        const _isFinite2 = isFinite;
        num2 = tmp4;
        str3 = arg2;
        if (isFinite(arg2)) {
          num2 = tmp4;
          length = tmp5;
          str3 = arg3;
          if (arg3 === undefined) {
            str3 = "utf8";
            num2 = tmp4;
            length = tmp5;
          }
        }
      } else {
        const _Error = Error;
        const self2 = this;
        const self3 = this;
        const error = new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        throw error;
      }
    }
    const diff = self.length - num2;
    if (length === undefined) {
      length = diff;
    }
    if (byteLength.length <= 0) {
      if (num2 <= self.length) {
        if (!str3) {
          str3 = "utf8";
        }
        let flag = false;
        while ("hex" !== str3) {
          if ("utf8" !== str3) {
            if ("utf-8" !== str3) {
              if ("ascii" !== str3) {
                if ("latin1" !== str3) {
                  if ("binary" !== str3) {
                    if ("base64" === str3) {
                      return base64Write(self, byteLength, num2, length);
                    } else {
                      if ("ucs2" !== str3) {
                        if ("ucs-2" !== str3) {
                          if ("utf16le" !== str3) {
                            if ("utf-16le" !== str3) {
                              if (flag) {
                                let tmp10 = globalThis;
                                let _TypeError = TypeError;
                                let str15 = "Unknown encoding: ";
                                let prototype2 = TypeError.prototype;
                                let self4 = this;
                                let self5 = this;
                                let typeError = new TypeError("Unknown encoding: " + str3);
                                throw typeError;
                              } else {
                                let text = `${str3}`;
                                str3 = `${str3}`.toLowerCase();
                                flag = true;
                                continue;
                              }
                            }
                          }
                        }
                      }
                      return ucs2Write(self, byteLength, num2, length);
                    }
                  }
                }
              }
              return asciiWrite(self, byteLength, num2, length);
            }
          }
          return utf8Write(self, byteLength, num2, length);
        }
        return hexWrite(self, byteLength, num2, length);
      }
    }
    const rangeError = new RangeError("Attempt to write outside buffer bounds");
    throw rangeError;
  }
  toJSON() {
    let call;
    let self;
    const obj = { type: "Buffer", data: call(self, 0) };
    self = this._arr;
    call = slice.call;
    if (!self) {
      self = this;
    }
    return obj;
  }
  slice(arg0, arg1) {
    let num;
    let num2;
    const self = this;
    let tmp2 = length;
    if (arg1 !== undefined) {
      tmp2 = ~(~arg1);
    }
    if (~(~arg0) < 0) {
      num = tmp + length;
      if (num < 0) {
        num = 0;
      }
    } else {
      num = tmp;
      if (~(~arg0) > this.length) {
        num = length;
      }
    }
    if (tmp2 < 0) {
      num2 = tmp2 + length;
      if (num2 < 0) {
        num2 = 0;
      }
    } else {
      num2 = tmp2;
      if (tmp2 > this.length) {
        num2 = length;
      }
    }
    if (num2 < num) {
      num2 = num;
    }
    const subarrayResult = self.subarray(num, num2);
    Object.setPrototypeOf(subarrayResult, Buffer.prototype);
    return subarrayResult;
  }
  readIntLE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkOffset(arg0 >>> 0, arg1 >>> 0, self.length);
    }
    let tmp6 = self[tmp];
    let num = 1;
    let num2 = 256;
    let tmp7 = tmp6;
    let num3 = 1;
    if (1 < arg1 >>> 0) {
      const sum = tmp6 + self[tmp + num] * num2;
      const sum1 = num + 1;
      tmp7 = sum;
      num3 = num2;
      while (sum1 < arg1 >>> 0) {
        num2 = num2 * 256;
        tmp6 = sum;
        num = sum1;
        tmp7 = sum;
        num3 = num2;
        if (!num3) {
          break;
        }
      }
    }
    let diff = tmp7;
    if (tmp7 >= num3 * 128) {
      const _Math = Math;
      diff = tmp7 - Math.pow(2, 8 * tmp2);
    }
    return diff;
  }
  readIntBE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkOffset(arg0 >>> 0, arg1 >>> 0, self.length);
    }
    let diff = tmp2 - 1;
    let tmp7 = self[tmp + diff];
    let num = 1;
    let num2 = 256;
    let tmp8 = tmp7;
    if (diff > 0) {
      const diff1 = diff - 1;
      const sum = tmp7 + self[tmp + diff1] * num2;
      num = num2;
      tmp8 = sum;
      while (diff1 > 0) {
        num2 = num2 * 256;
        diff = diff1;
        tmp7 = sum;
        tmp8 = sum;
        num = num2;
        if (!num) {
          break;
        }
      }
    }
    let diff2 = tmp8;
    if (tmp8 >= num * 128) {
      const _Math = Math;
      diff2 = tmp8 - Math.pow(2, 8 * tmp2);
    }
    return diff2;
  }
  readInt8(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 1, self.length);
    }
    if (self[arg0 >>> 0] & 128) {
      return (255 - self[arg0 >>> 0] + 1) * -1;
    } else {
      return self[arg0 >>> 0];
    }
  }
  readInt16LE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 2, self.length);
    }
    const tmp5 = self[arg0 >>> 0] | self[(arg0 >>> 0) + 1] << 8;
    let tmp6 = tmp5;
    if (tmp5 & 32768) {
      tmp6 = tmp5 | 4294901760;
    }
    return tmp6;
  }
  readInt16BE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 2, self.length);
    }
    let tmp6 = tmp5;
    if ((self[(arg0 >>> 0) + 1] | self[arg0 >>> 0] << 8) & 32768) {
      tmp6 = tmp5 | 4294901760;
    }
    return tmp6;
  }
  readInt32LE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 4, self.length);
    }
    return self[arg0 >>> 0] | self[(arg0 >>> 0) + 1] << 8 | self[(arg0 >>> 0) + 2] << 16 | self[(arg0 >>> 0) + 3] << 24;
  }
  readInt32BE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 4, self.length);
    }
    return self[arg0 >>> 0] << 24 | self[(arg0 >>> 0) + 1] << 16 | self[(arg0 >>> 0) + 2] << 8 | self[(arg0 >>> 0) + 3];
  }
  readFloatLE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 4, self.length);
    }
    return read.read(self, arg0 >>> 0, true, 23, 4);
  }
  readFloatBE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 4, self.length);
    }
    return read.read(self, arg0 >>> 0, false, 23, 4);
  }
  readDoubleLE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 8, self.length);
    }
    return read.read(self, arg0 >>> 0, true, 52, 8);
  }
  readDoubleBE(arg0, arg1) {
    const self = this;
    const tmp2 = arg1;
    if (!tmp2) {
      checkOffset(arg0 >>> 0, 8, self.length);
    }
    return read.read(self, arg0 >>> 0, false, 52, 8);
  }
  writeIntLE(arg0, arg1, arg2, arg3) {
    const self = this;
    const tmp3 = arg3;
    if (!tmp3) {
      const _Math = Math;
      const powResult = Math.pow(2, 8 * arg2 - 1);
      checkInt(self, +arg0, arg1 >>> 0, arg2, powResult - 1, -powResult);
    }
    self[arg1 >>> 0] = +arg0 & 255;
    let num4 = 1;
    let num5 = 256;
    let num6 = 0;
    if (1 < arg2) {
      while (true) {
        let num7 = num6;
        if (tmp < 0) {
          num7 = num6;
          if (num6 === 0) {
            num7 = num6;
            if (self[tmp2 + num4 - 1] !== 0) {
              num7 = 1;
            }
          }
        }
        self[tmp2 + num4] = (tmp / num5 >> 0) - num7 & 255;
        let sum = num4 + 1;
        if (sum >= arg2) {
          break;
        } else {
          num5 = num5 * 256;
          num4 = sum;
          num6 = num7;
          if (!num5) {
            break;
          }
        }
      }
    }
    return (arg1 >>> 0) + arg2;
  }
  writeIntBE(arg0, arg1, arg2, arg3) {
    const self = this;
    const tmp3 = arg3;
    if (!tmp3) {
      const _Math = Math;
      const powResult = Math.pow(2, 8 * arg2 - 1);
      checkInt(self, +arg0, arg1 >>> 0, arg2, powResult - 1, -powResult);
    }
    const diff = arg2 - 1;
    self[(arg1 >>> 0) + diff] = +arg0 & 255;
    let diff1 = diff - 1;
    let num4 = 256;
    let num5 = 0;
    if (diff1 >= 0) {
      while (true) {
        let num6 = num5;
        if (tmp < 0) {
          num6 = num5;
          if (num5 === 0) {
            num6 = num5;
            if (self[tmp2 + diff1 + 1] !== 0) {
              num6 = 1;
            }
          }
        }
        self[tmp2 + diff1] = (tmp / num4 >> 0) - num6 & 255;
        let diff2 = diff1 - 1;
        if (diff2 < 0) {
          break;
        } else {
          num4 = num4 * 256;
          diff1 = diff2;
          num5 = num6;
          if (!num4) {
            break;
          }
        }
      }
    }
    return (arg1 >>> 0) + arg2;
  }
  writeInt8(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkInt(self, +arg0, arg1 >>> 0, 1, 127, -128);
    }
    let sum = tmp;
    if (+arg0 < 0) {
      sum = 255 + tmp + 1;
    }
    self[arg1 >>> 0] = sum & 255;
    return (arg1 >>> 0) + 1;
  }
  writeInt16LE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkInt(self, +arg0, arg1 >>> 0, 2, 32767, -32768);
    }
    self[arg1 >>> 0] = +arg0 & 255;
    self[(arg1 >>> 0) + 1] = +arg0 >>> 8;
    return (arg1 >>> 0) + 2;
  }
  writeInt16BE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkInt(self, +arg0, arg1 >>> 0, 2, 32767, -32768);
    }
    self[arg1 >>> 0] = +arg0 >>> 8;
    self[(arg1 >>> 0) + 1] = +arg0 & 255;
    return (arg1 >>> 0) + 2;
  }
  writeInt32LE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkInt(self, +arg0, arg1 >>> 0, 4, 2147483647, -2147483648);
    }
    self[arg1 >>> 0] = +arg0 & 255;
    self[(arg1 >>> 0) + 1] = +arg0 >>> 8;
    self[(arg1 >>> 0) + 2] = +arg0 >>> 16;
    self[(arg1 >>> 0) + 3] = +arg0 >>> 24;
    return (arg1 >>> 0) + 4;
  }
  writeInt32BE(arg0, arg1, arg2) {
    const self = this;
    const tmp3 = arg2;
    if (!tmp3) {
      checkInt(self, +arg0, arg1 >>> 0, 4, 2147483647, -2147483648);
    }
    let sum = tmp;
    if (+arg0 < 0) {
      sum = 4294967295 + tmp + 1;
    }
    self[arg1 >>> 0] = sum >>> 24;
    self[(arg1 >>> 0) + 1] = sum >>> 16;
    self[(arg1 >>> 0) + 2] = sum >>> 8;
    self[(arg1 >>> 0) + 3] = sum & 255;
    return (arg1 >>> 0) + 4;
  }
  writeFloatLE(arg0, arg1, arg2) {
    return writeFloat(this, arg0, arg1, true, arg2);
  }
  writeFloatBE(arg0, arg1, arg2) {
    return writeFloat(this, arg0, arg1, false, arg2);
  }
  writeDoubleLE(arg0, arg1, arg2) {
    return writeDouble(this, arg0, arg1, true, arg2);
  }
  writeDoubleBE(arg0, arg1, arg2) {
    return writeDouble(this, arg0, arg1, false, arg2);
  }
  copy(allocUnsafeResult, arg1, arg2, arg3) {
    let num = arg1;
    let num2 = arg2;
    const self = this;
    if (Buffer.isBuffer(allocUnsafeResult)) {
      if (!num2) {
        num2 = 0;
      }
      let length = arg3;
      if (!length) {
        length = arg3;
        if (arg3 !== 0) {
          length = self.length;
        }
      }
      if (num >= allocUnsafeResult.length) {
        num = allocUnsafeResult.length;
      }
      if (!num) {
        num = 0;
      }
      let length2 = length;
      if (length > 0) {
        length2 = length;
        if (length < num2) {
          length2 = num2;
        }
      }
      if (length2 === num2) {
        return 0;
      } else {
        if (allocUnsafeResult.length !== 0) {
          if (self.length !== 0) {
            if (num < 0) {
              const _RangeError3 = RangeError;
              const prototype4 = RangeError.prototype;
              const self8 = this;
              const self9 = this;
              const rangeError = new RangeError("targetStart out of bounds");
              throw rangeError;
            } else {
              if (num2 >= 0) {
                if (num2 < self.length) {
                  if (length2 < 0) {
                    const _RangeError = RangeError;
                    const prototype2 = RangeError.prototype;
                    const self4 = this;
                    const self5 = this;
                    const rangeError1 = new RangeError("sourceEnd out of bounds");
                    throw rangeError1;
                  } else {
                    if (length2 > self.length) {
                      length2 = self.length;
                    }
                    if (allocUnsafeResult.length - num < length2 - num2) {
                      length2 = allocUnsafeResult.length - num + num2;
                    }
                    if (self === allocUnsafeResult) {
                      const _Uint8Array = Uint8Array;
                      if (typeof Uint8Array.prototype.copyWithin === "function") {
                        self.copyWithin(num, num2, length2);
                      }
                      return tmp4;
                    }
                    const _Uint8Array2 = Uint8Array;
                    set.call(allocUnsafeResult, self.subarray(num2, length2), num);
                  }
                }
              }
              const _RangeError2 = RangeError;
              const prototype3 = RangeError.prototype;
              const self6 = this;
              const self7 = this;
              const rangeError2 = new RangeError("Index out of range");
              throw rangeError2;
            }
          }
        }
        return 0;
      }
    } else {
      const _TypeError = TypeError;
      const self2 = this;
      const self3 = this;
      const typeError = new TypeError("argument should be a Buffer");
      throw typeError;
    }
  }
  fill(str, str2, utf8, arg3) {
    let diff;
    let num;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp = arg3;
    const self = this;
    if (typeof str === "string") {
      let length;
      let num3;
      if (typeof str2 === "string") {
        length = self.length;
        num3 = 0;
        tmp = str2;
      } else {
        num3 = str2;
        length = utf8;
        if (typeof utf8 === "string") {
          length = self.length;
          num3 = str2;
          tmp = utf8;
        }
      }
      if (tmp !== undefined) {
        if (typeof tmp !== "string") {
          const _TypeError3 = TypeError;
          const prototype3 = TypeError.prototype;
          const self6 = this;
          const self7 = this;
          const typeError = new TypeError("encoding must be a string");
          throw typeError;
        }
      }
      if (typeof tmp === "string") {
        if (!Buffer.isEncoding(tmp)) {
          const _TypeError = TypeError;
          const self2 = this;
          const self3 = this;
          const typeError1 = new TypeError("Unknown encoding: " + tmp);
          throw typeError1;
        }
      }
      num = str;
      tmp3 = num3;
      tmp4 = length;
      tmp5 = tmp;
      if (str.length === 1) {
        const charCodeAtResult = str.charCodeAt(0);
        if (tmp !== "utf8") {
          num = str;
          tmp3 = num3;
          tmp4 = length;
          tmp5 = tmp;
        }
        num = charCodeAtResult;
        tmp3 = num3;
        tmp4 = length;
        tmp5 = tmp;
      }
    } else if (typeof str === "number") {
      num = str & 255;
      tmp3 = str2;
      tmp4 = utf8;
      tmp5 = tmp;
    } else {
      num = str;
      tmp3 = str2;
      tmp4 = utf8;
      tmp5 = tmp;
      if (typeof str === "boolean") {
        const _Number = Number;
        num = Number(str);
        tmp3 = str2;
        tmp4 = utf8;
        tmp5 = tmp;
      }
    }
    if (tmp3 >= 0) {
      if (self.length >= tmp3) {
        if (self.length >= tmp4) {
          if (tmp4 <= tmp3) {
            return self;
          } else {
            let sum = tmp3 >>> 0;
            const tmp11 = tmp4 === undefined ? self.length : tmp4 >>> 0;
            if (!num) {
              num = 0;
            }
            if (typeof num === "number") {
              if (sum < tmp11) {
                do {
                  self[sum] = num;
                  sum = sum + 1;
                } while (sum < tmp11);
              }
            } else {
              let fromResult = num;
              if (!Buffer.isBuffer(num)) {
                fromResult = Buffer.from(num, tmp5);
              }
              if (fromResult.length === 0) {
                const _TypeError2 = TypeError;
                const prototype2 = TypeError.prototype;
                const self4 = this;
                const self5 = this;
                const typeError2 = new TypeError("The value \"" + num + "\" is invalid for argument \"value\"");
                throw typeError2;
              } else {
                let num7 = 0;
                if (0 < tmp11 - sum) {
                  do {
                    self[num7 + sum] = fromResult[num7 % length2];
                    num7 = num7 + 1;
                    diff = tmp11 - sum;
                  } while (num7 < diff);
                }
              }
            }
            return self;
          }
        }
      }
    }
    const rangeError = new RangeError("Out of range index");
    throw rangeError;
  }
}
function from(buffer, utf8, byteLength) {
  if (typeof buffer === "string") {
    return fromString(buffer, utf8);
  } else {
    const _ArrayBuffer2 = ArrayBuffer;
    if (ArrayBuffer.isView(buffer)) {
      return fromArrayView(buffer);
    } else if (buffer == null) {
      const _TypeError3 = TypeError;
      const prototype3 = TypeError.prototype;
      const self5 = this;
      const self6 = this;
      const typeError = new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + tmp);
      throw typeError;
    } else {
      const _ArrayBuffer3 = ArrayBuffer;
      if (!isInstance(buffer, ArrayBuffer)) {
        if (buffer) {
          const _ArrayBuffer = ArrayBuffer;
        }
        const _SharedArrayBuffer = SharedArrayBuffer;
        if (typeof SharedArrayBuffer !== "undefined") {
          const _SharedArrayBuffer2 = SharedArrayBuffer;
          if (!isInstance(buffer, SharedArrayBuffer)) {
            if (buffer) {
              const _SharedArrayBuffer3 = SharedArrayBuffer;
            }
          }
          return fromArrayBuffer(buffer, utf8, byteLength);
        }
        if (typeof buffer === "number") {
          const _TypeError2 = TypeError;
          const prototype2 = TypeError.prototype;
          const self3 = this;
          const self4 = this;
          const typeError1 = new TypeError("The \"value\" argument must not be of type number. Received type number");
          throw typeError1;
        } else {
          const tmp6 = buffer.valueOf && buffer.valueOf();
          if (tmp6 != null) {
            if (tmp6 !== buffer) {
              return Buffer.from(tmp6, utf8, byteLength);
            }
          }
          const tmp8 = fromObject(buffer);
          if (tmp8) {
            return tmp8;
          } else {
            const _Symbol = Symbol;
            if (typeof Symbol !== "undefined") {
              const _Symbol2 = Symbol;
              if (Symbol.toPrimitive != null) {
                const _Symbol3 = Symbol;
                if (typeof buffer[Symbol.toPrimitive] === "function") {
                  const _Symbol4 = Symbol;
                  return Buffer.from(buffer[Symbol.toPrimitive]("string"), utf8, byteLength);
                }
              }
            }
            const _TypeError = TypeError;
            const self = this;
            const self2 = this;
            const typeError2 = new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + tmp);
            throw typeError2;
          }
        }
      }
      return fromArrayBuffer(buffer, utf8, byteLength);
    }
  }
}
function assertSize(deg) {
  if (typeof deg !== "number") {
    const _TypeError = TypeError;
    const prototype2 = TypeError.prototype;
    const self3 = this;
    const self4 = this;
    const typeError = new TypeError("\"size\" argument must be of type number");
    throw typeError;
  } else if (deg < 0) {
    const _RangeError = RangeError;
    const self = this;
    const self2 = this;
    const rangeError = new RangeError("The value \"" + deg + "\" is invalid for option \"size\"");
    throw rangeError;
  }
}
function alloc(byteLength, arg1, str) {
  assertSize(byteLength);
  if (byteLength <= 0) {
    return createBuffer(byteLength);
  } else if (arg1 !== undefined) {
    let fillResult;
    if (typeof str === "string") {
      const obj2 = createBuffer(byteLength);
      fillResult = obj2.fill(arg1, str);
    } else {
      const obj = createBuffer(byteLength);
      fillResult = obj.fill(arg1);
    }
    return fillResult;
  } else {
    return createBuffer(byteLength);
  }
}
function allocUnsafe(deg) {
  assertSize(deg);
  let num = 0;
  const tmp2 = createBuffer;
  if (deg >= 0) {
    num = checked(deg) | 0;
  }
  return tmp2(num);
}
function fromString(buffer, utf8) {
  let str = utf8;
  if (typeof utf8 !== "string") {
    str = "utf8";
  }
  if (Buffer.isEncoding(str)) {
    const tmp5 = byteLength(buffer, str) | 0;
    const arr = createBuffer(tmp5);
    const writeResult = arr.write(buffer, str);
    let substr = arr;
    if (writeResult !== tmp5) {
      substr = arr.slice(0, writeResult);
    }
    return substr;
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Unknown encoding: " + str);
    throw typeError;
  }
}
function fromArrayLike(data) {
  let num = 0;
  if (data.length >= 0) {
    num = checked(data.length) | 0;
  }
  const tmp2 = createBuffer(num);
  let num2 = 0;
  if (0 < num) {
    do {
      tmp2[num2] = data[num2] & 255;
      num2 = num2 + 1;
    } while (num2 < num);
  }
  return tmp2;
}
function fromArrayView(buffer) {
  if (isInstance(buffer, Uint8Array)) {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    const uint8Array = new Uint8Array(buffer);
    return fromArrayBuffer(uint8Array.buffer, uint8Array.byteOffset, uint8Array.byteLength);
  } else {
    return fromArrayLike(buffer);
  }
}
function fromArrayBuffer(buffer, byteOffset, byteLength) {
  if (byteOffset >= 0) {
    if (buffer.byteLength >= byteOffset) {
      let num = byteLength;
      byteLength = buffer.byteLength;
      if (!byteLength) {
        num = 0;
      }
      if (byteLength < byteOffset + num) {
        const _RangeError = RangeError;
        const prototype4 = RangeError.prototype;
        const self7 = this;
        const self8 = this;
        const rangeError = new RangeError("\"length\" is outside of buffer bounds");
        throw rangeError;
      } else {
        let uint8Array;
        if (byteOffset === undefined) {
          if (byteLength === undefined) {
            const _Uint8Array3 = Uint8Array;
            const prototype3 = Uint8Array.prototype;
            const self5 = this;
            const self6 = this;
            uint8Array = new Uint8Array(buffer);
          }
          const _Object = Object;
          Object.setPrototypeOf(uint8Array, Buffer.prototype);
          return uint8Array;
        }
        if (byteLength === undefined) {
          const _Uint8Array2 = Uint8Array;
          const prototype2 = Uint8Array.prototype;
          const self3 = this;
          const self4 = this;
          uint8Array = new Uint8Array(buffer, byteOffset);
        } else {
          const _Uint8Array = Uint8Array;
          const self = this;
          const self2 = this;
          uint8Array = new Uint8Array(buffer, byteOffset, byteLength);
        }
      }
    }
  }
  const rangeError1 = new RangeError("\"offset\" is outside of buffer bounds");
  throw rangeError1;
}
function fromObject(copy) {
  if (Buffer.isBuffer(copy)) {
    const tmp7 = checked(copy.length) | 0;
    const arr = createBuffer(tmp7);
    if (arr.length === 0) {
      return arr;
    } else {
      copy.copy(arr, 0, 0, tmp7);
      return arr;
    }
  } else if (copy.length !== undefined) {
    if (typeof copy.length === "number") {
      if (!numberIsNaN(copy.length)) {
        return fromArrayLike(copy);
      }
    }
    return createBuffer(0);
  } else if (copy.type === "Buffer") {
    const _Array = Array;
    if (Array.isArray(copy.data)) {
      return fromArrayLike(copy.data);
    }
  }
}
function checked(length) {
  if (length >= v2147483647) {
    const _RangeError = RangeError;
    const self = this;
    const self2 = this;
    const rangeError = new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + v2147483647.toString(16) + " bytes");
    throw rangeError;
  } else {
    return length | 0;
  }
}
function byteLength(byteLength, arg1) {
  if (Buffer.isBuffer(byteLength)) {
    return byteLength.length;
  } else {
    const _ArrayBuffer = ArrayBuffer;
    if (!ArrayBuffer.isView(byteLength)) {
      const _ArrayBuffer2 = ArrayBuffer;
      if (!isInstance(byteLength, ArrayBuffer)) {
        if (typeof byteLength !== "string") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("The \"string\" argument must be one of type string, Buffer, or ArrayBuffer. Received type " + tmp3);
          throw typeError;
        } else {
          const tmp4 = arguments.length > 2 && arguments[2] === true;
          let formatted = arg1;
          let flag2 = false;
          if (!tmp4) {
            formatted = arg1;
            flag2 = false;
            if (byteLength.length === 0) {
              return 0;
            }
          }
          while ("ascii" !== formatted) {
            let str9 = "latin1";
            if ("latin1" === formatted) {
              break;
            } else {
              let str10 = "binary";
              if ("binary" === formatted) {
                break;
              } else {
                let str11 = "utf8";
                if ("utf8" !== formatted) {
                  let str12 = "utf-8";
                  if ("utf-8" !== formatted) {
                    let str13 = "ucs2";
                    if ("ucs2" !== formatted) {
                      let str3 = "ucs-2";
                      if ("ucs-2" !== formatted) {
                        let str4 = "utf16le";
                        if ("utf16le" !== formatted) {
                          let str5 = "utf-16le";
                          if ("utf-16le" !== formatted) {
                            let str6 = "hex";
                            if ("hex" === formatted) {
                              return length >>> 1;
                            } else {
                              let str7 = "base64";
                              if ("base64" === formatted) {
                                return base64ToBytes(byteLength).length;
                              } else if (flag2) {
                                let num2 = -1;
                                if (!tmp4) {
                                  num2 = utf8ToBytes(byteLength).length;
                                }
                                return num2;
                              } else {
                                let text = `${tmp5}`;
                                formatted = `${tmp5}`.toLowerCase();
                                flag2 = true;
                                continue;
                              }
                            }
                          }
                        }
                      }
                    }
                    return length * 2;
                  }
                }
                return utf8ToBytes(byteLength).length;
              }
            }
          }
          return byteLength.length;
        }
      }
    }
    return byteLength.byteLength;
  }
}
function slowToString(arg0, arg1, arg2) {
  let str = arg0;
  let num = arg1;
  let length = arg2;
  const self = this;
  if (arg1 === undefined) {
    num = 0;
  }
  if (num > self.length) {
    return "";
  } else {
    if (length === undefined) {
      length = self.length;
    }
    if (length <= 0) {
      return "";
    } else if (length >>> 0 <= num >>> 0) {
      return "";
    } else {
      let flag = false;
      if (!str) {
        str = "utf8";
        flag = false;
      }
      while ("hex" !== str) {
        let str11 = "utf8";
        if ("utf8" !== str) {
          let str12 = "utf-8";
          if ("utf-8" !== str) {
            let str13 = "ascii";
            if ("ascii" === str) {
              return asciiSlice(self, tmp14, tmp13);
            } else {
              let str14 = "latin1";
              if ("latin1" !== str) {
                let str15 = "binary";
                if ("binary" !== str) {
                  let str16 = "base64";
                  if ("base64" === str) {
                    return base64Slice(self, tmp14, tmp13);
                  } else {
                    let str3 = "ucs2";
                    if ("ucs2" !== str) {
                      let str4 = "ucs-2";
                      if ("ucs-2" !== str) {
                        let str5 = "utf16le";
                        if ("utf16le" !== str) {
                          let str6 = "utf-16le";
                          if ("utf-16le" !== str) {
                            if (flag) {
                              let tmp4 = globalThis;
                              let _TypeError = TypeError;
                              let str7 = "Unknown encoding: ";
                              let self2 = this;
                              let self3 = this;
                              let typeError = new TypeError("Unknown encoding: " + str);
                              throw typeError;
                            } else {
                              let text = `${str}`;
                              str = `${str}`.toLowerCase();
                              flag = true;
                              continue;
                            }
                          }
                        }
                      }
                    }
                    return utf16leSlice(self, tmp14, tmp13);
                  }
                }
              }
              return latin1Slice(self, tmp14, tmp13);
            }
          }
        }
        return utf8Slice(self, tmp14, tmp13);
      }
      return hexSlice(self, num >>> 0, length >>> 0);
    }
  }
}
function swap(self, arg1, arg2) {
  self[arg1] = self[arg2];
  self[arg2] = self[arg1];
}
function bidirectionalIndexOf(arr, fromResult, str, arg3, arg4) {
  if (arr.length === 0) {
    return -1;
  } else {
    let num2 = 0;
    let tmp = str;
    if (typeof str !== "string") {
      num2 = 2147483647;
      tmp = arg3;
      if (str <= 2147483647) {
        num2 = str;
        tmp = arg3;
        if (str < -2147483648) {
          num2 = -2147483648;
          tmp = arg3;
        }
      }
    }
    let tmp4 = tmp2;
    if (numberIsNaN(+num2)) {
      let num4 = 0;
      if (!arg4) {
        num4 = arr.length - 1;
      }
      tmp4 = num4;
    }
    let num6 = tmp4;
    if (tmp4 < 0) {
      num6 = arr.length + tmp4;
    }
    if (num6 >= arr.length) {
      if (arg4) {
        return -1;
      } else {
        num6 = arr.length - 1;
      }
    } else if (num6 < 0) {
      num6 = 0;
      if (!arg4) {
        return -1;
      }
    }
    if (typeof fromResult === "string") {
      fromResult = Buffer.from(fromResult, tmp);
    }
    if (Buffer.isBuffer(fromResult)) {
      if (fromResult.length === 0) {
        return -1;
      } else {
        return arrayIndexOf(arr, fromResult, num6, tmp, arg4);
      }
    } else if (typeof fromResult === "number") {
      const _Uint8Array = Uint8Array;
      if (typeof Uint8Array.prototype.indexOf === "function") {
        const _Uint8Array2 = Uint8Array;
        const prototype1 = Uint8Array.prototype;
        if (arg4) {
          const indexOf = prototype1.indexOf;
          return indexOf.call(arr, fromResult & 255, num6);
        } else {
          const lastIndexOf = prototype1.lastIndexOf;
          return lastIndexOf.call(arr, fromResult & 255, num6);
        }
      } else {
        const items = [fromResult & 255];
        return arrayIndexOf(arr, items, num6, tmp, arg4);
      }
    } else {
      const _TypeError = TypeError;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("val must be string, number or Buffer");
      throw typeError;
    }
  }
}
function arrayIndexOf(readUInt16BE, fromResult, result2, arg3, arg4) {
  let tmp15;
  read = function read(readUInt16BE, result2) {
    if (c0 === 1) {
      return readUInt16BE[result2];
    } else {
      return readUInt16BE.readUInt16BE(result2 * c0);
    }
  };
  let c0 = 1;
  let num = 1;
  let result = length;
  let result1 = length2;
  if (arg3 !== undefined) {
    const _String = String;
    const str = String(arg3);
    const formatted = str.toLowerCase();
    if (formatted !== "ucs2") {
      if (formatted !== "ucs-2") {
        if (formatted !== "utf16le") {
          num = 1;
          result = length;
          result1 = length2;
        }
      }
    }
    if (readUInt16BE.length >= 2) {
      if (fromResult.length >= 2) {
        c0 = 2;
        result = length / 2;
        result1 = length2 / 2;
        result2 = result2 / 2;
        num = 2;
      }
    }
    return -1;
  }
  const tmp6 = arg4;
  if (tmp6) {
    let num6 = -1;
    if (result2 < result) {
      while (true) {
        let diff;
        let num8;
        let tmp13 = num6 === -1;
        tmp15 = num6;
        let num7 = 0;
        let readResult = read(readUInt16BE, result2);
        if (!tmp13) {
          num7 = result2 - tmp15;
        }
        if (readResult === read(fromResult, num7)) {
          if (tmp13) {
            tmp15 = result2;
          }
          diff = result2;
          num8 = tmp15;
          if (result2 - tmp15 + 1 === result1) {
            break;
          }
        } else {
          diff = result2;
          if (tmp15 !== -1) {
            diff = result2 - (result2 - tmp15);
          }
          num8 = -1;
        }
        result2 = diff + 1;
        num6 = num8;
      }
      return tmp15 * num;
    }
  } else {
    let diff1 = result2;
    if (result2 + result1 > result) {
      diff1 = result - result1;
    }
    if (diff1 >= 0) {
      while (true) {
        let num4 = 0;
        let flag = true;
        if (0 < result1) {
          let readResult1 = read(readUInt16BE, diff1 + num4);
          flag = false;
          while (readResult1 === read(fromResult, num4)) {
            let sum = num4 + 1;
            num4 = sum;
            flag = true;
            if (sum >= result1) {
              break;
            }
          }
        }
        if (flag) {
          break;
        } else {
          diff1 = diff1 - 1;
        }
      }
      return diff1;
    }
  }
  return -1;
}
function hexWrite(self, byteLength, arg2, length) {
  const tmp = Number(arg2) || 0;
  const diff = self.length - tmp;
  let NumberResult = diff;
  if (length) {
    const _Number = Number;
    NumberResult = Number(length);
    if (NumberResult > diff) {
      NumberResult = diff;
    }
  }
  if (NumberResult > byteLength.length / 2) {
    NumberResult = length / 2;
  }
  let num = 0;
  let num2 = 0;
  if (0 < NumberResult) {
    const _parseInt = parseInt;
    const parsed = parseInt(byteLength.substr(num2 * 2, 2), 16);
    while (!numberIsNaN(parsed)) {
      self[tmp + num2] = parsed;
      num2 = num2 + 1;
      num = num2;
    }
    return num2;
  }
  return num;
}
function utf8Write(self, byteLength, arg2, length) {
  return blitBuffer(utf8ToBytes(byteLength, self.length - arg2), self, arg2, length);
}
function asciiWrite(self, byteLength, arg2, length) {
  return blitBuffer(asciiToBytes(byteLength), self, arg2, length);
}
function base64Write(self, byteLength, arg2, length) {
  return blitBuffer(base64ToBytes(byteLength), self, arg2, length);
}
function ucs2Write(self, byteLength, arg2, length) {
  return blitBuffer(utf16leToBytes(byteLength, self.length - arg2), self, arg2, length);
}
function base64Slice(self, arg1, arg2) {
  if (arg1 === 0) {
    if (arg2 === self.length) {
      return closure_1.fromByteArray(self);
    }
  }
  return closure_1.fromByteArray(self.slice(arg1, arg2));
}
function utf8Slice(self, arg1, length) {
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let sum = arg1;
  const bound = Math.min(self.length, length);
  const items = [];
  if (arg1 < bound) {
    do {
      let tmp7 = self[sum];
      let num = 4;
      if (tmp7 <= 239) {
        let num2 = 3;
        if (tmp7 <= 223) {
          let num3 = 1;
          if (tmp7 > 191) {
            num3 = 2;
          }
          num2 = num3;
        }
        num = num2;
      }
      let tmp13 = null;
      let tmp14 = tmp3;
      let tmp15 = tmp4;
      let tmp16 = tmp5;
      let tmp17 = tmp6;
      if (sum + num <= bound) {
        if (1 === num) {
          tmp13 = null;
          tmp14 = tmp3;
          tmp15 = tmp4;
          tmp16 = tmp5;
          tmp17 = tmp6;
          if (tmp7 < 128) {
            tmp13 = tmp7;
            tmp14 = tmp3;
            tmp15 = tmp4;
            tmp16 = tmp5;
            tmp17 = tmp6;
          }
        } else if (2 === num) {
          let tmp20 = self[sum + 1];
          tmp13 = null;
          tmp14 = tmp20;
          tmp15 = tmp4;
          tmp16 = tmp5;
          tmp17 = tmp6;
          if ((tmp20 & 192) === 128) {
            let tmp21 = (tmp7 & 31) << 6 | tmp20 & 63;
            tmp13 = null;
            tmp14 = tmp20;
            tmp15 = tmp4;
            tmp16 = tmp5;
            tmp17 = tmp21;
            if (tmp21 > 127) {
              tmp13 = tmp21;
              tmp14 = tmp20;
              tmp15 = tmp4;
              tmp16 = tmp5;
              tmp17 = tmp21;
            }
          }
        } else if (3 === num) {
          let tmp18 = self[sum + 1];
          let tmp19 = self[sum + 2];
          tmp13 = null;
          tmp14 = tmp18;
          tmp15 = tmp19;
          tmp16 = tmp5;
          tmp17 = tmp6;
          if ((tmp18 & 192) === 128) {
            tmp13 = null;
            tmp14 = tmp18;
            tmp15 = tmp19;
            tmp16 = tmp5;
            tmp17 = tmp6;
            if ((tmp19 & 192) === 128) {
              let tmp29 = (tmp7 & 15) << 12 | (tmp18 & 63) << 6 | tmp19 & 63;
              tmp13 = null;
              tmp14 = tmp18;
              tmp15 = tmp19;
              tmp16 = tmp5;
              tmp17 = tmp29;
              if (tmp29 > 2047) {
                if (tmp29 < 55296) {
                  tmp13 = tmp29;
                  tmp14 = tmp18;
                  tmp15 = tmp19;
                  tmp16 = tmp5;
                  tmp17 = tmp29;
                } else {
                  tmp13 = null;
                  tmp14 = tmp18;
                  tmp15 = tmp19;
                  tmp16 = tmp5;
                  tmp17 = tmp29;
                }
              }
            }
          }
        } else {
          tmp13 = null;
          tmp14 = tmp3;
          tmp15 = tmp4;
          tmp16 = tmp5;
          tmp17 = tmp6;
          if (4 === num) {
            let tmp25 = self[sum + 1];
            let tmp26 = self[sum + 2];
            let tmp27 = self[sum + 3];
            tmp13 = null;
            tmp14 = tmp25;
            tmp15 = tmp26;
            tmp16 = tmp27;
            tmp17 = tmp6;
            if ((tmp25 & 192) === 128) {
              tmp13 = null;
              tmp14 = tmp25;
              tmp15 = tmp26;
              tmp16 = tmp27;
              tmp17 = tmp6;
              if ((tmp26 & 192) === 128) {
                tmp13 = null;
                tmp14 = tmp25;
                tmp15 = tmp26;
                tmp16 = tmp27;
                tmp17 = tmp6;
                if ((tmp27 & 192) === 128) {
                  let tmp28 = (tmp7 & 15) << 18 | (tmp25 & 63) << 12 | (tmp26 & 63) << 6 | tmp27 & 63;
                  tmp13 = null;
                  tmp14 = tmp25;
                  tmp15 = tmp26;
                  tmp16 = tmp27;
                  tmp17 = tmp28;
                  if (tmp28 > 65535) {
                    tmp13 = null;
                    tmp14 = tmp25;
                    tmp15 = tmp26;
                    tmp16 = tmp27;
                    tmp17 = tmp28;
                    if (tmp28 < 1114112) {
                      tmp13 = tmp28;
                      tmp14 = tmp25;
                      tmp15 = tmp26;
                      tmp16 = tmp27;
                      tmp17 = tmp28;
                    }
                  }
                }
              }
            }
          }
        }
      }
      let num4 = 65533;
      let num5 = 1;
      if (tmp13 !== null) {
        num5 = num;
        num4 = tmp13;
        if (tmp13 > 65535) {
          let diff = tmp13 - 65536;
          let arr = items.push(diff >>> 10 & 1023 | 55296);
          num4 = 56320 | diff & 1023;
          num5 = num;
        }
      }
      let arr3 = items.push(num4);
      sum = sum + num5;
      tmp3 = tmp14;
      tmp4 = tmp15;
      tmp5 = tmp16;
      tmp6 = tmp17;
    } while (sum < bound);
  }
  return decodeCodePointsArray(items);
}
function decodeCodePointsArray(items) {
  let sum;
  if (items.length <= c4) {
    const _String3 = String;
    const fromCharCode2 = String.fromCharCode;
    const _String4 = String;
    return fromCharCode2.apply(String, items);
  } else {
    let num = 0;
    let str = "";
    let str2 = "";
    if (0 < items.length) {
      do {
        let _String = String;
        let _String2 = String;
        sum = num + c4;
        let apply = fromCharCode.apply;
        str = `${apply(String, items.slice(num, tmp3))}`;
        str2 = str;
        num = sum;
      } while (sum < items.length);
    }
    return str2;
  }
}
function asciiSlice(self, arg1, arg2) {
  let sum = arg1;
  const bound = Math.min(self.length, arg2);
  let str = "";
  let str2 = "";
  if (arg1 < bound) {
    do {
      let _String = String;
      str = `${String.fromCharCode(self[tmp] & 127)}`;
      sum = sum + 1;
      str2 = str;
    } while (sum < bound);
  }
  return str2;
}
function latin1Slice(self, arg1, arg2) {
  let sum = arg1;
  const bound = Math.min(self.length, arg2);
  let str = "";
  let str2 = "";
  if (arg1 < bound) {
    do {
      let _String = String;
      str = `${String.fromCharCode(self[tmp])}`;
      sum = sum + 1;
      str2 = str;
    } while (sum < bound);
  }
  return str2;
}
function hexSlice(self, arg1, arg2) {
  let num = arg1;
  let tmp = arg2;
  if (!arg1) {
    num = 0;
  }
  if (tmp) {
    let str = "";
    let str2 = "";
    while (num < tmp) {
      str = `${closure_6[self[num]]}`;
      num = num + 1;
      str2 = str;
    }
    return str2;
  }
  tmp = length;
}
function utf16leSlice(self, arg1, arg2) {
  let diff;
  const substr = self.slice(arg1, arg2);
  let str = "";
  let str2 = "";
  let num = 0;
  if (0 < substr.length - 1) {
    do {
      let _String = String;
      str = `${String.fromCharCode(arr[num] + arr[num + 1] * 256)}`;
      num = num + 2;
      str2 = str;
      diff = substr.length - 1;
    } while (num < diff);
  }
  return str2;
}
function checkOffset(arg0, arg1, length) {
  if (arg0 % 1 === 0) {
    if (arg0 >= 0) {
      if (arg0 + arg1 > length) {
        const _RangeError = RangeError;
        const self = this;
        const self2 = this;
        const rangeError = new RangeError("Trying to access beyond buffer length");
        throw rangeError;
      }
    }
  }
  const rangeError1 = new RangeError("offset is not uint");
  throw rangeError1;
}
function checkInt(self, arg1, arg2, arg3, arg4, arg5) {
  if (Buffer.isBuffer(self)) {
    if (arg1 <= arg4) {
      if (arg1 >= arg5) {
        if (arg2 + arg3 > self.length) {
          const _RangeError = RangeError;
          const prototype2 = RangeError.prototype;
          const self3 = this;
          const self4 = this;
          const rangeError = new RangeError("Index out of range");
          throw rangeError;
        }
      }
    }
    const _RangeError2 = RangeError;
    const prototype3 = RangeError.prototype;
    const self5 = this;
    const self6 = this;
    const rangeError1 = new RangeError("\"value\" argument is out of bounds");
    throw rangeError1;
  } else {
    const _TypeError = TypeError;
    self = this;
    const self2 = this;
    const typeError = new TypeError("\"buffer\" argument must be a Buffer instance");
    throw typeError;
  }
}
function checkIEEE754(arg0, arg1, arg2, arg3, arg4, arg5) {
  if (arg2 + arg3 > arg0.length) {
    const _RangeError2 = RangeError;
    const prototype2 = RangeError.prototype;
    const self3 = this;
    const self4 = this;
    const rangeError = new RangeError("Index out of range");
    throw rangeError;
  } else if (arg2 < 0) {
    const _RangeError = RangeError;
    const self = this;
    const self2 = this;
    const rangeError1 = new RangeError("Index out of range");
    throw rangeError1;
  }
}
function writeFloat(arg0, arg1, arg2, arg3, arg4) {
  const tmp = +arg1;
  const tmp3 = arg4;
  if (!tmp3) {
    checkIEEE754(arg0, undefined, arg2 >>> 0, 4, undefined, undefined);
  }
  read.write(arg0, tmp, arg2 >>> 0, arg3, 23, 4);
  return (arg2 >>> 0) + 4;
}
function writeDouble(arg0, arg1, arg2, arg3, arg4) {
  const tmp = +arg1;
  const tmp3 = arg4;
  if (!tmp3) {
    checkIEEE754(arg0, undefined, arg2 >>> 0, 8, undefined, undefined);
  }
  read.write(arg0, tmp, arg2 >>> 0, arg3, 52, 8);
  return (arg2 >>> 0) + 8;
}
function base64clean(byteLength) {
  let result;
  const str = byteLength.split("=")[0];
  const str2 = str.trim();
  const replaced = str2.replace(closure_5, "");
  if (replaced.length < 2) {
    return "";
  } else {
    let tmp = replaced;
    let tmp2 = replaced;
    if (replaced.length % 4 !== 0) {
      do {
        let text = `${tmp}=`;
        tmp = text;
        tmp2 = text;
        result = `${tmp}=`.length % 4;
      } while (result !== 0);
    }
    return tmp2;
  }
}
function utf8ToBytes(byteLength, arg1) {
  let _Infinity = arg1 || Infinity;
  const items = [];
  let tmp2 = null;
  let num = 0;
  if (0 < byteLength.length) {
    while (true) {
      let tmp7;
      let sum;
      let charCodeAtResult = byteLength.charCodeAt(num);
      if (charCodeAtResult > 55295) {
        if (charCodeAtResult < 57344) {
          let tmp11;
          let tmp10;
          if (tmp2) {
            if (charCodeAtResult < 56320) {
              let diff = _Infinity - 3;
              tmp11 = charCodeAtResult;
              tmp10 = diff;
              if (diff > -1) {
                let arr = items.push(239, 191, 189);
                tmp10 = diff;
                tmp11 = charCodeAtResult;
              }
            } else {
              sum = (tmp2 - 55296 << 10 | charCodeAtResult - 56320) + 65536;
              tmp7 = _Infinity;
            }
            if (sum < 128) {
              let diff1 = tmp7 - 1;
              if (diff1 >= 0) {
                let arr9 = items.push(sum);
                tmp10 = diff1;
                tmp11 = null;
              }
            } else if (sum < 2048) {
              let diff2 = tmp7 - 2;
              if (diff2 >= 0) {
                let arr10 = items.push(sum >> 6 | 192, sum & 63 | 128);
                tmp10 = diff2;
                tmp11 = null;
              }
            } else if (sum < 65536) {
              let diff3 = tmp7 - 3;
              if (diff3 >= 0) {
                let arr11 = items.push(sum >> 12 | 224, sum >> 6 & 63 | 128, sum & 63 | 128);
                tmp10 = diff3;
                tmp11 = null;
              }
            } else if (sum >= 1114112) {
              break;
            } else {
              let diff4 = tmp7 - 4;
              if (diff4 >= 0) {
                let arr12 = items.push(sum >> 18 | 240, sum >> 12 & 63 | 128, sum >> 6 & 63 | 128, sum & 63 | 128);
                tmp10 = diff4;
                tmp11 = null;
              }
            }
          } else if (charCodeAtResult > 56319) {
            let diff5 = _Infinity - 3;
            tmp10 = diff5;
            tmp11 = tmp2;
            if (diff5 > -1) {
              let arr13 = items.push(239, 191, 189);
              tmp10 = diff5;
              tmp11 = tmp2;
            }
          } else {
            tmp10 = _Infinity;
            tmp11 = charCodeAtResult;
            if (num + 1 === length) {
              let diff6 = _Infinity - 3;
              tmp11 = tmp2;
              tmp10 = diff6;
              if (diff6 > -1) {
                let arr14 = items.push(239, 191, 189);
                tmp10 = diff6;
                tmp11 = tmp2;
              }
            }
          }
          num = num + 1;
          _Infinity = tmp10;
          tmp2 = tmp11;
        }
      }
      tmp7 = _Infinity;
      sum = charCodeAtResult;
      if (tmp2) {
        let diff7 = _Infinity - 3;
        tmp7 = diff7;
        sum = charCodeAtResult;
        if (diff7 > -1) {
          let arr15 = items.push(239, 191, 189);
          tmp7 = diff7;
          sum = charCodeAtResult;
        }
      }
    }
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Invalid code point");
    throw error;
  }
  return items;
}
function asciiToBytes(byteLength) {
  let length;
  const items = [];
  let num = 0;
  if (0 < byteLength.length) {
    do {
      let arr = items.push(byteLength.charCodeAt(num) & 255);
      num = num + 1;
      length = byteLength.length;
    } while (num < length);
  }
  return items;
}
function utf16leToBytes(byteLength, arg1) {
  let tmp = arg1;
  const items = [];
  let num = 0;
  if (0 < byteLength.length) {
    const diff = tmp - 2;
    while (diff >= 0) {
      let charCodeAtResult = byteLength.charCodeAt(num);
      let tmp5 = charCodeAtResult >> 8;
      let arr = items.push(charCodeAtResult % 256);
      let arr3 = items.push(tmp5);
      num = num + 1;
      tmp = diff;
      if (num >= byteLength.length) {
        break;
      }
    }
  }
  return items;
}
function base64ToBytes(byteLength) {
  return closure_1.toByteArray(base64clean(byteLength));
}
function blitBuffer(arg0, self, arg2, length) {
  let num = 0;
  let num2 = 0;
  if (0 < length) {
    num = num2;
    while (num2 + arg2 < self.length) {
      num = num2;
      if (num2 >= arg0.length) {
        break;
      } else {
        self[num2 + arg2] = arg0[num2];
        num2 = num2 + 1;
        num = num2;
        if (num2 >= length) {
          break;
        }
      }
    }
  }
  return num;
}
function isInstance(buffer, Uint8Array) {
  let tmp = buffer instanceof Uint8Array;
  if (!tmp) {
    tmp = buffer != null && buffer.constructor != null && buffer.constructor.name != null && buffer.constructor.name === Uint8Array.name;
  }
  return tmp;
}
function numberIsNaN(arg0) {
  return arg0 !== arg0;
}
let read = read_mod;
let forResult = null;
if (typeof Symbol === "function") {
  let _Symbol = Symbol;
  forResult = null;
  if (typeof Symbol.for === "function") {
    let _Symbol2 = Symbol;
    let str = "nodejs.util.inspect.custom";
    forResult = Symbol.for("nodejs.util.inspect.custom");
  }
}
let c3 = 2147483647;
Buffer.TYPED_ARRAY_SUPPORT = typedArraySupport();
if (!Buffer.TYPED_ARRAY_SUPPORT) {
  const _console = console;
  let str2 = "undefined";
  if (typeof console !== "undefined") {
    const _console2 = console;
    if (typeof console.error === "function") {
      const _console3 = console;
      let str3 = "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.";
      console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
    }
  }
}
let obj = {
  enumerable: true,
  get() {
    if (Buffer.isBuffer(this)) {
      return this.buffer;
    }
  }
};
Object.defineProperty(Buffer.prototype, "parent", obj);
let obj2 = {
  enumerable: true,
  get() {
    if (Buffer.isBuffer(this)) {
      return this.byteOffset;
    }
  }
};
Object.defineProperty(Buffer.prototype, "offset", obj2);
Buffer.poolSize = 8192;
Object.setPrototypeOf(Buffer.prototype, Uint8Array.prototype);
Object.setPrototypeOf(Buffer, Uint8Array);
Buffer.byteLength = byteLength;
Buffer.prototype._isBuffer = true;
Buffer.prototype.toLocaleString = Buffer.prototype.toString;
if (forResult) {
  Buffer.prototype[forResult] = Buffer.prototype.inspect;
}
let c4 = 4096;
function readUIntLE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkOffset(arg0 >>> 0, arg1 >>> 0, self.length);
  }
  let tmp6 = self[tmp];
  let num = 1;
  let num2 = 256;
  let tmp7 = tmp6;
  if (1 < arg1 >>> 0) {
    const sum = tmp6 + self[tmp + num] * num2;
    const sum1 = num + 1;
    tmp7 = sum;
    while (sum1 < arg1 >>> 0) {
      num2 = num2 * 256;
      tmp6 = sum;
      num = sum1;
      tmp7 = sum;
      if (!num2) {
        break;
      }
    }
  }
  return tmp7;
}
Buffer.prototype.readUIntLE = readUIntLE;
Buffer.prototype.readUintLE = readUIntLE;
function readUIntBE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkOffset(arg0 >>> 0, arg1 >>> 0, self.length);
  }
  let diff = tmp2 - 1;
  let tmp7 = self[tmp + diff];
  let num = 256;
  let tmp8 = tmp7;
  if (diff > 0) {
    const diff1 = diff - 1;
    const sum = tmp7 + self[tmp + diff1] * num;
    tmp8 = sum;
    while (diff1 > 0) {
      num = num * 256;
      diff = diff1;
      tmp7 = sum;
      tmp8 = sum;
      if (!num) {
        break;
      }
    }
  }
  return tmp8;
}
Buffer.prototype.readUIntBE = readUIntBE;
Buffer.prototype.readUintBE = readUIntBE;
function readUInt8(arg0, arg1) {
  const self = this;
  const tmp2 = arg1;
  if (!tmp2) {
    checkOffset(arg0 >>> 0, 1, self.length);
  }
  return self[arg0 >>> 0];
}
Buffer.prototype.readUInt8 = readUInt8;
Buffer.prototype.readUint8 = readUInt8;
function readUInt16LE(arg0, arg1) {
  const self = this;
  const tmp2 = arg1;
  if (!tmp2) {
    checkOffset(arg0 >>> 0, 2, self.length);
  }
  return self[arg0 >>> 0] | self[(arg0 >>> 0) + 1] << 8;
}
Buffer.prototype.readUInt16LE = readUInt16LE;
Buffer.prototype.readUint16LE = readUInt16LE;
function readUInt16BE(arg0, arg1) {
  const self = this;
  const tmp2 = arg1;
  if (!tmp2) {
    checkOffset(arg0 >>> 0, 2, self.length);
  }
  return self[arg0 >>> 0] << 8 | self[(arg0 >>> 0) + 1];
}
Buffer.prototype.readUInt16BE = readUInt16BE;
Buffer.prototype.readUint16BE = readUInt16BE;
function readUInt32LE(arg0, arg1) {
  const self = this;
  const tmp2 = arg1;
  if (!tmp2) {
    checkOffset(arg0 >>> 0, 4, self.length);
  }
  return (self[arg0 >>> 0] | self[(arg0 >>> 0) + 1] << 8 | self[(arg0 >>> 0) + 2] << 16) + self[(arg0 >>> 0) + 3] * 16777216;
}
Buffer.prototype.readUInt32LE = readUInt32LE;
Buffer.prototype.readUint32LE = readUInt32LE;
function readUInt32BE(arg0, arg1) {
  const self = this;
  const tmp2 = arg1;
  if (!tmp2) {
    checkOffset(arg0 >>> 0, 4, self.length);
  }
  return self[arg0 >>> 0] * 16777216 + (self[(arg0 >>> 0) + 1] << 16 | self[(arg0 >>> 0) + 2] << 8 | self[(arg0 >>> 0) + 3]);
}
Buffer.prototype.readUInt32BE = readUInt32BE;
Buffer.prototype.readUint32BE = readUInt32BE;
function writeUIntLE(arg0, arg1, arg2, arg3) {
  const self = this;
  const tmp4 = arg3;
  if (!tmp4) {
    const _Math = Math;
    checkInt(self, +arg0, arg1 >>> 0, arg2 >>> 0, Math.pow(2, 8 * (arg2 >>> 0)) - 1, 0);
  }
  self[arg1 >>> 0] = +arg0 & 255;
  let num5 = 1;
  let num6 = 256;
  if (1 < arg2 >>> 0) {
    self[(arg1 >>> 0) + num5] = +arg0 / num6 & 255;
    const sum = num5 + 1;
    while (sum < arg2 >>> 0) {
      num6 = num6 * 256;
      num5 = sum;
      if (!num6) {
        break;
      }
    }
  }
  return (arg1 >>> 0) + (arg2 >>> 0);
}
Buffer.prototype.writeUIntLE = writeUIntLE;
Buffer.prototype.writeUintLE = writeUIntLE;
function writeUIntBE(arg0, arg1, arg2, arg3) {
  const self = this;
  const tmp4 = arg3;
  if (!tmp4) {
    const _Math = Math;
    checkInt(self, +arg0, arg1 >>> 0, arg2 >>> 0, Math.pow(2, 8 * (arg2 >>> 0)) - 1, 0);
  }
  const diff = tmp3 - 1;
  self[(arg1 >>> 0) + diff] = +arg0 & 255;
  let diff1 = diff - 1;
  let num5 = 256;
  if (diff1 >= 0) {
    self[(arg1 >>> 0) + diff1] = +arg0 / num5 & 255;
    const diff2 = diff1 - 1;
    while (diff2 >= 0) {
      num5 = num5 * 256;
      diff1 = diff2;
      if (!num5) {
        break;
      }
    }
  }
  return (arg1 >>> 0) + (arg2 >>> 0);
}
Buffer.prototype.writeUIntBE = writeUIntBE;
Buffer.prototype.writeUintBE = writeUIntBE;
function writeUInt8(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkInt(self, +arg0, arg1 >>> 0, 1, 255, 0);
  }
  self[arg1 >>> 0] = +arg0 & 255;
  return (arg1 >>> 0) + 1;
}
Buffer.prototype.writeUInt8 = writeUInt8;
Buffer.prototype.writeUint8 = writeUInt8;
function writeUInt16LE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkInt(self, +arg0, arg1 >>> 0, 2, 65535, 0);
  }
  self[arg1 >>> 0] = +arg0 & 255;
  self[(arg1 >>> 0) + 1] = +arg0 >>> 8;
  return (arg1 >>> 0) + 2;
}
Buffer.prototype.writeUInt16LE = writeUInt16LE;
Buffer.prototype.writeUint16LE = writeUInt16LE;
function writeUInt16BE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkInt(self, +arg0, arg1 >>> 0, 2, 65535, 0);
  }
  self[arg1 >>> 0] = +arg0 >>> 8;
  self[(arg1 >>> 0) + 1] = +arg0 & 255;
  return (arg1 >>> 0) + 2;
}
Buffer.prototype.writeUInt16BE = writeUInt16BE;
Buffer.prototype.writeUint16BE = writeUInt16BE;
function writeUInt32LE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkInt(self, +arg0, arg1 >>> 0, 4, 4294967295, 0);
  }
  self[(arg1 >>> 0) + 3] = +arg0 >>> 24;
  self[(arg1 >>> 0) + 2] = +arg0 >>> 16;
  self[(arg1 >>> 0) + 1] = +arg0 >>> 8;
  self[arg1 >>> 0] = +arg0 & 255;
  return (arg1 >>> 0) + 4;
}
Buffer.prototype.writeUInt32LE = writeUInt32LE;
Buffer.prototype.writeUint32LE = writeUInt32LE;
function writeUInt32BE(arg0, arg1, arg2) {
  const self = this;
  const tmp3 = arg2;
  if (!tmp3) {
    checkInt(self, +arg0, arg1 >>> 0, 4, 4294967295, 0);
  }
  self[arg1 >>> 0] = +arg0 >>> 24;
  self[(arg1 >>> 0) + 1] = +arg0 >>> 16;
  self[(arg1 >>> 0) + 2] = +arg0 >>> 8;
  self[(arg1 >>> 0) + 3] = +arg0 & 255;
  return (arg1 >>> 0) + 4;
}
Buffer.prototype.writeUInt32BE = writeUInt32BE;
Buffer.prototype.writeUint32BE = writeUInt32BE;
const re5 = /[^+/0-9A-Za-z-_]/g;
const array = new Array(256);
let num = 0;
let num2 = 0;
do {
  do {
    array[num * 16 + num2] = "0123456789abcdef"[num] + "0123456789abcdef"[num2];
    num2 = num2 + 1;
  } while (num2 < 16);
  num = num + 1;
} while (num < 16);
const INSPECT_MAX_BYTES_export = 50;

export { Buffer };
export function SlowBuffer(arg0) {
  let num = arg0;
  if (+arg0 != arg0) {
    num = 0;
  }
  return Buffer.alloc(+num);
}
export { INSPECT_MAX_BYTES_export as INSPECT_MAX_BYTES };
export const kMaxLength = 2147483647;
