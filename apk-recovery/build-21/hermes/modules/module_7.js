// Module ID: 7
// Function ID: 643
// Dependencies: [8, 9]

// Module 7
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

function assertValidUTF8Label(c5) {
  const str = String(c5);
  const str2 = str.trim();
  const formatted = str2.toLowerCase();
  if ("unicode-1-1-utf-8" !== formatted) {
    if ("unicode11utf8" !== formatted) {
      if ("unicode20utf8" !== formatted) {
        if ("utf-8" !== formatted) {
          if ("utf8" !== formatted) {
            if ("x-unicode20utf8" !== formatted) {
              const _RangeError = RangeError;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const rangeError = new RangeError("Unknown encoding: " + c5 + " (normalized: " + formatted + ")");
              throw rangeError;
            }
          }
        }
      }
    }
  }
}
function normalizeBytes(buffer) {
  let uint8Array;
  if (buffer === undefined) {
    return uint8Array;
  } else {
    const _Uint8Array3 = Uint8Array;
    if (buffer instanceof Uint8Array) {
      return buffer;
    } else {
      const _ArrayBuffer = ArrayBuffer;
      if (ArrayBuffer.isView(buffer)) {
        const _Uint8Array2 = Uint8Array;
        const prototype3 = Uint8Array.prototype;
        const self5 = this;
        const self6 = this;
        uint8Array = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
        return uint8Array;
      } else {
        const _Symbol = Symbol;
        if (buffer[Symbol.toStringTag] !== "ArrayBuffer") {
          const _Symbol2 = Symbol;
          if (buffer[Symbol.toStringTag] !== "SharedArrayBuffer") {
            const _TypeError = TypeError;
            const self = this;
            const self2 = this;
            const typeError = new TypeError("The input must be an ArrayBuffer or ArrayBufferView");
            throw typeError;
          }
        }
        const _Uint8Array = Uint8Array;
        const prototype2 = Uint8Array.prototype;
        const self3 = this;
        const self4 = this;
        const uint8Array1 = new Uint8Array(buffer);
        return uint8Array1;
      }
    }
  }
}
function decoderError(fatal) {
  if (fatal.fatal) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Decoder error");
    throw typeError;
  } else {
    return "\uFFFD";
  }
}
function appendASCII(sum1, subarray, sum, sum2) {
  sum = sum1;
  sum1 = sum;
  let tmp3 = sum1;
  if (sum < sum2) {
    do {
      let _String = String;
      let _Math = Math;
      sum = sum + fromCharCode.apply(null, subarray.subarray(sum1, Math.min(sum1 + 4096, sum2)));
      sum1 = sum1 + 4096;
      tmp3 = sum;
    } while (sum1 < sum2);
  }
  return tmp3;
}
function fallback(output, index) {
  return { output, index };
}
function decodeUTF8Fast(subarray, index) {
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let tmp = index;
  let str = "";
  let str2 = "";
  if (index < subarray.length) {
    while (true) {
      let sum3;
      let sum4;
      let tmp25;
      let tmp26;
      let tmp27;
      let tmp28;
      let tmp29;
      let tmp32;
      let tmp33;
      let tmp34;
      let tmp10 = subarray[tmp];
      if (tmp10 < 128) {
        let _Math = Math;
        let bound = Math.min(tmp + 32, length);
        let tmp41 = str;
        let tmp42 = tmp;
        let _String4 = String;
        let tmp43 = +tmp42;
        let sum = tmp43 + 1;
        let sum1 = tmp41 + String.fromCharCode(subarray[tmp43]);
        while (sum < bound) {
          tmp41 = sum1;
          tmp42 = sum;
          if (subarray[sum] >= 128) {
            break;
          }
        }
        sum3 = sum1;
        sum4 = sum;
        tmp25 = bound;
        tmp26 = tmp3;
        tmp27 = tmp4;
        tmp28 = tmp5;
        tmp29 = tmp6;
        tmp32 = tmp7;
        tmp33 = tmp8;
        tmp34 = tmp9;
        if (sum === bound) {
          sum3 = sum1;
          sum4 = sum;
          tmp25 = bound;
          tmp26 = tmp3;
          tmp27 = tmp4;
          tmp28 = tmp5;
          tmp29 = tmp6;
          tmp32 = tmp7;
          tmp33 = tmp8;
          tmp34 = tmp9;
          if (sum < length) {
            let tmp46 = sum;
            sum3 = sum1;
            sum4 = sum;
            tmp25 = bound;
            tmp26 = tmp3;
            tmp27 = tmp4;
            tmp28 = tmp5;
            tmp29 = tmp6;
            tmp32 = tmp7;
            tmp33 = tmp8;
            tmp34 = tmp9;
            if (subarray[sum] < 128) {
              let sum2 = tmp46 + 1;
              while (sum2 < length) {
                tmp46 = sum2;
                if (subarray[sum2] >= 128) {
                  break;
                }
              }
              sum3 = appendASCII(sum1, subarray, sum, sum2);
              sum4 = sum2;
              tmp25 = bound;
              tmp26 = sum;
              tmp27 = tmp4;
              tmp28 = tmp5;
              tmp29 = tmp6;
              tmp32 = tmp7;
              tmp33 = tmp8;
              tmp34 = tmp9;
            }
          }
        }
      } else {
        if (tmp10 >= 194) {
          if (tmp10 <= 223) {
            if (tmp + 1 >= length) {
              return fallback(str, tmp);
            } else {
              let tmp37 = subarray[tmp + 1];
              if ((tmp37 & 192) !== 128) {
                return fallback(str, tmp);
              } else {
                let _String3 = String;
                sum3 = str + String.fromCharCode((tmp10 & 31) << 6 | tmp37 & 63);
                sum4 = tmp + 2;
                tmp25 = tmp2;
                tmp26 = tmp3;
                tmp27 = tmp37;
                tmp28 = tmp5;
                tmp29 = tmp6;
                tmp32 = tmp7;
                tmp33 = tmp8;
                tmp34 = tmp9;
              }
            }
          }
        }
        if (tmp10 >= 224) {
          if (tmp10 <= 239) {
            if (tmp + 2 >= length) {
              return fallback(str, tmp);
            } else {
              let tmp53 = subarray[tmp + 1];
              let tmp54 = subarray[tmp + 2];
              let num3 = 128;
              if (tmp10 === 224) {
                num3 = 160;
              }
              if (tmp53 >= num3) {
                let num4 = 191;
                if (tmp10 === 237) {
                  num4 = 159;
                }
                if (tmp53 <= num4) {
                  if ((tmp54 & 192) === 128) {
                    let _String2 = String;
                    sum3 = str + String.fromCharCode((tmp10 & 15) << 12 | (tmp53 & 63) << 6 | tmp54 & 63);
                    sum4 = tmp + 3;
                    tmp25 = tmp2;
                    tmp26 = tmp3;
                    tmp27 = tmp4;
                    tmp28 = tmp53;
                    tmp29 = tmp54;
                    tmp32 = tmp7;
                    tmp33 = tmp8;
                    tmp34 = tmp9;
                  }
                }
              }
              return fallback(str, tmp);
            }
          }
        }
        if (tmp10 < 240) {
          break;
        } else if (tmp10 > 244) {
          break;
        } else if (tmp + 3 >= length) {
          return fallback(str, tmp);
        } else {
          tmp32 = subarray[tmp + 1];
          tmp33 = subarray[tmp + 2];
          tmp34 = subarray[tmp + 3];
          let num = 128;
          if (tmp10 === 240) {
            num = 144;
          }
          if (tmp32 >= num) {
            let num2 = 191;
            if (tmp10 === 244) {
              num2 = 143;
            }
            if (tmp32 <= num2) {
              if ((tmp33 & 192) === 128) {
                if ((tmp34 & 192) === 128) {
                  let diff = ((tmp10 & 7) << 18 | (tmp32 & 63) << 12 | (tmp33 & 63) << 6 | tmp34 & 63) - 65536;
                  let _String = String;
                  sum3 = str + String.fromCharCode((diff >> 10) + 55296, (diff & 1023) + 56320);
                  sum4 = tmp + 4;
                  tmp25 = tmp2;
                  tmp26 = tmp3;
                  tmp27 = tmp4;
                  tmp28 = tmp5;
                  tmp29 = tmp6;
                }
              }
            }
          }
          return fallback(str, tmp);
        }
      }
      str = sum3;
      tmp = sum4;
      tmp2 = tmp25;
      tmp3 = tmp26;
      tmp4 = tmp27;
      tmp5 = tmp28;
      tmp6 = tmp29;
      tmp7 = tmp32;
      tmp8 = tmp33;
      tmp9 = tmp34;
      str2 = sum3;
    }
    return fallback(str, tmp);
  }
  return str2;
}
function decodeUTF8General(subarray, pending, arg2) {
  let bomSeen;
  let ignoreBOM;
  let length2;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp49;
  let uint8Array;
  let str = "";
  if (arguments.length > 3) {
    str = "";
    if (arguments[3] !== undefined) {
      str = arguments[3];
    }
  }
  let num = 0;
  if (arguments.length > 4) {
    num = 0;
    if (arguments[4] !== undefined) {
      num = arguments[4];
    }
  }
  ({ ignoreBOM, pending, bomSeen } = pending);
  let tmp = str;
  let tmp2 = pending;
  let tmp3 = bomSeen;
  let tmp4 = num;
  if (pending.length > 0) {
    let flag2;
    let text1;
    let arr2;
    const first = pending[0];
    let num12 = 1;
    let num4 = 1;
    if (first > 223) {
      let num3 = 3;
      if (first <= 239) {
        num3 = 2;
      }
      num4 = num3;
    }
    let num5 = 31;
    if (num4 !== num12) {
      let num6 = 7;
      if (num4 === 2) {
        num6 = 15;
      }
      num5 = num6;
    }
    let tmp5 = first & num5;
    let num10 = 0;
    let tmp6 = tmp5;
    let num11 = 0;
    if (num12 < pending.length) {
      do {
        tmp5 = tmp5 << 6 | pending[num12] & 63;
        num10 = num10 + 1;
        num12 = num12 + 1;
        tmp6 = tmp5;
        num11 = num10;
        length2 = pending.length;
      } while (num12 < length2);
    }
    let text = str;
    let arr = pending;
    let flag = bomSeen;
    let tmp8 = num;
    let tmp9 = tmp6;
    let tmp10 = num11;
    if (num11 < num4) {
      let tmp18 = num;
      let tmp19 = tmp6;
      let tmp20 = num11;
      text = str;
      arr = pending;
      flag = bomSeen;
      tmp8 = num;
      tmp9 = tmp6;
      tmp10 = num11;
      if (num < subarray.length) {
        while ((subarray[tmp18] & 192) === 128) {
          if (tmp20 !== 0) {
            let tmp15 = tmp19 << 6 | tmp11 & 63;
            let sum = tmp20 + 1;
            let sum1 = tmp18 + 1;
            text = str;
            arr = pending;
            flag = bomSeen;
            tmp8 = sum1;
            tmp9 = tmp15;
            tmp10 = sum;
            if (sum < num4) {
              tmp18 = sum1;
              tmp19 = tmp15;
              tmp20 = sum;
              text = str;
              arr = pending;
              flag = bomSeen;
              tmp9 = tmp15;
              tmp10 = sum;
              tmp8 = sum1;
            }
          } else {
            if (first !== 224) {
              if (first !== 237) {
                if (first !== 240) {
                  if (first === 244) {
                    if (tmp11 > 143) {
                      break;
                    }
                  }
                  break;
                } else if (tmp11 < 144) {
                  break;
                }
                break;
              } else if (tmp11 > 159) {
                break;
              }
              break;
            } else if (tmp11 < 160) {
              break;
            }
            break;
          }
          arr = uint8Array;
          let tmp22 = decoderError(pending);
          let str2 = "\uFFFD";
          text = `${str}�`;
          flag = true;
          tmp8 = tmp18;
          tmp9 = tmp19;
          tmp10 = tmp20;
        }
      }
    }
    if (tmp10 === num4) {
      let sum2;
      if (!flag) {
        if (!ignoreBOM) {
          sum2 = text;
        }
        flag2 = true;
        text1 = sum2;
        arr2 = tmp30;
      }
      if (tmp9 <= 65535) {
        const _String2 = String;
        sum2 = text + String.fromCharCode(tmp9);
      } else {
        const diff = tmp9 - 65536;
        const _String = String;
        sum2 = text + String.fromCharCode((diff >> 10) + 55296, (diff & 1023) + 56320);
      }
    } else {
      text1 = text;
      arr2 = arr;
      flag2 = flag;
      if (tmp8 === subarray.length) {
        if (arg2) {
          if (tmp8 > 0) {
            const _Uint8Array = Uint8Array;
            const self = this;
            const self2 = this;
            uint8Array = new Uint8Array(arr.length + tmp8);
            const result = uint8Array.set(arr);
            const result1 = uint8Array.set(subarray.subarray(0, tmp8), arr.length);
            text1 = text;
            arr2 = uint8Array;
            flag2 = flag;
          }
        }
        text1 = text;
        arr2 = arr;
        flag2 = flag;
        if (!arg2) {
          arr2 = uint8Array;
          decoderError(pending);
          text1 = `${tmp7}�`;
          flag2 = true;
        }
      }
    }
    tmp = text1;
    tmp2 = arr2;
    tmp3 = flag2;
    tmp4 = tmp8;
    if (arr2.length > 0) {
      pending.pending = arr2;
      pending.bomSeen = flag2;
      return text1;
    }
  }
  let tmp35 = tmp;
  let flag3 = tmp3;
  let text2 = tmp;
  let substr = tmp2;
  let flag4 = tmp3;
  if (tmp4 < subarray.length) {
    while (true) {
      let text3;
      let sum6;
      let tmp66;
      let tmp67;
      let tmp68;
      let tmp69;
      let tmp70;
      let tmp71;
      let tmp72;
      let tmp73;
      let tmp74;
      let tmp75;
      let tmp48 = subarray[tmp4];
      tmp49 = tmp35;
      if (tmp48 < 128) {
        let _Math = Math;
        let bound = Math.min(tmp4 + 32, length);
        let tmp112 = tmp4;
        let _String5 = String;
        let tmp113 = +tmp112;
        let sum3 = tmp113 + 1;
        let sum4 = tmp49 + String.fromCharCode(subarray[tmp113]);
        while (sum3 < bound) {
          tmp49 = sum4;
          tmp112 = sum3;
          if (subarray[sum3] >= 128) {
            break;
          }
        }
        text3 = sum4;
        sum6 = sum3;
        tmp66 = bound;
        tmp67 = tmp37;
        tmp68 = tmp38;
        tmp69 = tmp39;
        tmp70 = tmp40;
        tmp71 = tmp41;
        tmp72 = tmp42;
        tmp73 = tmp43;
        tmp74 = tmp44;
        tmp75 = tmp45;
        if (sum3 === bound) {
          text3 = sum4;
          sum6 = sum3;
          tmp66 = bound;
          tmp67 = tmp37;
          tmp68 = tmp38;
          tmp69 = tmp39;
          tmp70 = tmp40;
          tmp71 = tmp41;
          tmp72 = tmp42;
          tmp73 = tmp43;
          tmp74 = tmp44;
          tmp75 = tmp45;
          if (sum3 < length) {
            let tmp116 = sum3;
            text3 = sum4;
            sum6 = sum3;
            tmp66 = bound;
            tmp67 = tmp37;
            tmp68 = tmp38;
            tmp69 = tmp39;
            tmp70 = tmp40;
            tmp71 = tmp41;
            tmp72 = tmp42;
            tmp73 = tmp43;
            tmp74 = tmp44;
            tmp75 = tmp45;
            if (subarray[sum3] < 128) {
              let sum5 = tmp116 + 1;
              while (sum5 < length) {
                tmp116 = sum5;
                if (subarray[sum5] >= 128) {
                  break;
                }
              }
              text3 = appendASCII(sum4, subarray, sum3, sum5);
              sum6 = sum5;
              tmp66 = bound;
              tmp67 = sum3;
              tmp68 = tmp38;
              tmp69 = tmp39;
              tmp70 = tmp40;
              tmp71 = tmp41;
              tmp72 = tmp42;
              tmp73 = tmp43;
              tmp74 = tmp44;
              tmp75 = tmp45;
            }
          }
        }
      } else {
        let tmp76;
        let sum7;
        let tmp78;
        let tmp79;
        let tmp80;
        let tmp81;
        let tmp82;
        let tmp83;
        let diff1 = length - tmp4;
        if (tmp48 >= 194) {
          if (tmp48 <= 223) {
            if (diff1 < 2) {
              if (arg2) {
                substr = subarray.slice(tmp4);
                text2 = tmp49;
                flag4 = flag3;
              } else {
                let tmp110 = decoderError(pending);
                text2 = `${tmp49}�`;
                substr = tmp2;
                flag4 = flag3;
              }
            } else {
              let sum8;
              let tmp105;
              let tmp130 = subarray[tmp4 + 1];
              if ((tmp130 & 192) !== 128) {
                let tmp108 = decoderError(pending);
                text3 = `${tmp49}�`;
                sum6 = tmp4 + 1;
                tmp66 = tmp36;
                tmp67 = tmp37;
                tmp69 = diff1;
                tmp70 = tmp130;
                tmp71 = tmp41;
                tmp72 = tmp42;
                tmp73 = tmp43;
                tmp74 = tmp44;
                tmp75 = tmp45;
              } else {
                tmp76 = (tmp48 & 31) << 6 | tmp130 & 63;
                sum7 = tmp4 + 2;
                tmp78 = tmp130;
                tmp79 = tmp41;
                tmp80 = tmp42;
                tmp81 = tmp43;
                tmp82 = tmp44;
                tmp83 = tmp45;
              }
              if (!flag3) {
                if (!ignoreBOM) {
                  sum8 = tmp49;
                  tmp105 = tmp76;
                }
                text3 = sum8;
                tmp68 = tmp105;
                sum6 = sum7;
                tmp66 = tmp36;
                tmp67 = tmp37;
                tmp69 = diff1;
                tmp70 = tmp78;
                tmp71 = tmp79;
                tmp72 = tmp80;
                tmp73 = tmp81;
                tmp74 = tmp82;
                tmp75 = tmp83;
              }
              if (tmp76 <= 65535) {
                let _String4 = String;
                sum8 = tmp49 + String.fromCharCode(tmp76);
                tmp105 = tmp76;
              } else {
                let diff2 = tmp76 - 65536;
                let _String3 = String;
                sum8 = tmp49 + String.fromCharCode((diff2 >> 10) + 55296, (diff2 & 1023) + 56320);
                tmp105 = diff2;
              }
            }
          }
        }
        if (tmp48 >= 224) {
          if (tmp48 <= 239) {
            if (diff1 < 2) {
              if (arg2) {
                substr = subarray.slice(tmp4);
                text2 = tmp49;
                flag4 = flag3;
              } else {
                let tmp103 = decoderError(pending);
                text2 = `${tmp49}�`;
                substr = tmp2;
                flag4 = flag3;
              }
            } else {
              let tmp128 = subarray[tmp4 + 1];
              if ((tmp128 & 192) === 128) {
                if (tmp48 !== 224) {
                  if (tmp48 !== 237) {
                    if (diff1 < 3) {
                      if (arg2) {
                        substr = subarray.slice(tmp4);
                        text2 = tmp49;
                        flag4 = flag3;
                      } else {
                        let tmp99 = decoderError(pending);
                        text2 = `${tmp49}�`;
                        substr = tmp2;
                        flag4 = flag3;
                      }
                    } else {
                      let tmp129 = subarray[tmp4 + 2];
                      if ((tmp129 & 192) !== 128) {
                        let tmp97 = decoderError(pending);
                        text3 = `${tmp49}�`;
                        sum6 = tmp4 + 2;
                        tmp66 = tmp36;
                        tmp67 = tmp37;
                        tmp69 = diff1;
                        tmp70 = tmp40;
                        tmp71 = tmp128;
                        tmp72 = tmp129;
                        tmp73 = tmp43;
                        tmp74 = tmp44;
                        tmp75 = tmp45;
                      } else {
                        tmp76 = (tmp48 & 15) << 12 | (tmp128 & 63) << 6 | tmp129 & 63;
                        sum7 = tmp4 + 3;
                        tmp78 = tmp40;
                        tmp79 = tmp128;
                        tmp80 = tmp129;
                        tmp81 = tmp43;
                        tmp82 = tmp44;
                        tmp83 = tmp45;
                      }
                    }
                  }
                }
              }
              let tmp101 = decoderError(pending);
              text3 = `${tmp49}�`;
              sum6 = tmp4 + 1;
              tmp66 = tmp36;
              tmp67 = tmp37;
              tmp69 = diff1;
              tmp70 = tmp40;
              tmp71 = tmp128;
              tmp72 = tmp42;
              tmp73 = tmp43;
              tmp74 = tmp44;
              tmp75 = tmp45;
            }
          }
        }
        if (tmp48 >= 240) {
          if (tmp48 <= 244) {
            if (diff1 < 2) {
              break;
            } else {
              let tmp125 = subarray[tmp4 + 1];
              if ((tmp125 & 192) === 128) {
                if (tmp48 !== 240) {
                  if (tmp48 !== 244) {
                    if (diff1 < 3) {
                      if (arg2) {
                        substr = subarray.slice(tmp4);
                        text2 = tmp49;
                        flag4 = flag3;
                      } else {
                        let tmp91 = decoderError(pending);
                        text2 = `${tmp49}�`;
                        substr = tmp2;
                        flag4 = flag3;
                      }
                    } else {
                      let tmp126 = subarray[tmp4 + 2];
                      if ((tmp126 & 192) !== 128) {
                        let tmp89 = decoderError(pending);
                        text3 = `${tmp49}�`;
                        sum6 = tmp4 + 2;
                        tmp66 = tmp36;
                        tmp67 = tmp37;
                        tmp69 = diff1;
                        tmp70 = tmp40;
                        tmp71 = tmp41;
                        tmp72 = tmp42;
                        tmp73 = tmp125;
                        tmp74 = tmp126;
                        tmp75 = tmp45;
                      } else if (diff1 < 4) {
                        if (arg2) {
                          substr = subarray.slice(tmp4);
                          text2 = tmp49;
                          flag4 = flag3;
                        } else {
                          let tmp87 = decoderError(pending);
                          text2 = `${tmp49}�`;
                          substr = tmp2;
                          flag4 = flag3;
                        }
                      } else {
                        let tmp127 = subarray[tmp4 + 3];
                        if ((tmp127 & 192) !== 128) {
                          let tmp85 = decoderError(pending);
                          text3 = `${tmp49}�`;
                          sum6 = tmp4 + 3;
                          tmp66 = tmp36;
                          tmp67 = tmp37;
                          tmp69 = diff1;
                          tmp70 = tmp40;
                          tmp71 = tmp41;
                          tmp72 = tmp42;
                          tmp73 = tmp125;
                          tmp74 = tmp126;
                          tmp75 = tmp127;
                        } else {
                          tmp76 = (tmp48 & 7) << 18 | (tmp125 & 63) << 12 | (tmp126 & 63) << 6 | tmp127 & 63;
                          sum7 = tmp4 + 4;
                          tmp78 = tmp40;
                          tmp79 = tmp41;
                          tmp80 = tmp42;
                          tmp81 = tmp125;
                          tmp82 = tmp126;
                          tmp83 = tmp127;
                        }
                      }
                    }
                  }
                }
              }
              let tmp93 = decoderError(pending);
              text3 = `${tmp49}�`;
              sum6 = tmp4 + 1;
              tmp66 = tmp36;
              tmp67 = tmp37;
              tmp69 = diff1;
              tmp70 = tmp40;
              tmp71 = tmp41;
              tmp72 = tmp42;
              tmp73 = tmp125;
              tmp74 = tmp44;
              tmp75 = tmp45;
            }
          }
        }
        let tmp63 = decoderError(pending);
        text3 = `${tmp49}�`;
        sum6 = tmp4 + 1;
        tmp66 = tmp36;
        tmp67 = tmp37;
        tmp69 = diff1;
        tmp70 = tmp40;
        tmp71 = tmp41;
        tmp72 = tmp42;
        tmp73 = tmp43;
        tmp74 = tmp44;
        tmp75 = tmp45;
      }
      tmp35 = text3;
      tmp4 = sum6;
      tmp36 = tmp66;
      tmp37 = tmp67;
      tmp38 = tmp68;
      tmp39 = tmp69;
      tmp40 = tmp70;
      tmp41 = tmp71;
      tmp42 = tmp72;
      tmp43 = tmp73;
      tmp44 = tmp74;
      tmp45 = tmp75;
      flag3 = true;
      text2 = text3;
      substr = tmp2;
      flag4 = true;
    }
    if (arg2) {
      substr = subarray.slice(tmp4);
      text2 = tmp49;
      flag4 = flag3;
    } else {
      decoderError(pending);
      text2 = `${tmp49}�`;
      substr = tmp2;
      flag4 = flag3;
    }
  }
  pending.pending = substr;
  pending.bomSeen = flag4;
  return text2;
}
function decodeUTF8(subarray, pending, arg2) {
  if (pending.pending.length === 0) {
    if (!arg2) {
      if (!pending.bomSeen) {
        let num = 0;
        if (!pending.ignoreBOM) {
          num = 0;
          if (subarray[0] === 239) {
            num = 0;
            if (subarray[1] === 187) {
              num = 0;
              if (subarray[2] === 191) {
                num = 3;
              }
            }
          }
        }
        const tmp2 = decodeUTF8Fast(subarray, num);
        if (typeof tmp2 === "string") {
          pending.bomSeen = subarray.length > 0;
          return tmp2;
        } else {
          pending.bomSeen = num > 0 || tmp2.index > num;
          return decodeUTF8General(subarray, pending, false, tmp2.output, tmp2.index);
        }
      }
    }
  }
  return decodeUTF8General(subarray, pending, arg2);
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let uint8Array = new Uint8Array(0);
let closure_3 = (() => {
  class TextDecoder {
    constructor() {
      const self = this;
      let str = "utf-8";
      if (arguments.length > 0) {
        str = "utf-8";
        if (arguments[0] !== undefined) {
          str = arguments[0];
        }
      }
      if (arguments.length > 1) {
        let obj;
        if (arguments[1] !== undefined) {
          obj = arguments[1];
        }
        TextDecoder.default(self, TextDecoder);
        if (obj != null) {
          assertValidUTF8Label(str);
          const _Boolean = Boolean;
          const _Boolean2 = Boolean;
          self._state = { fatal: Boolean(obj.fatal), ignoreBOM: Boolean(obj.ignoreBOM), bomSeen: false, pending, streaming: false };
          const obj2 = { fatal: Boolean(obj.fatal), ignoreBOM: Boolean(obj.ignoreBOM), bomSeen: false, pending, streaming: false };
        }
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("Second argument of TextDecoder must be undefined or an object, e.g. { fatal: true }");
        throw typeError;
      }
      obj = {};
    }
  }
  let obj = {
    key: "encoding",
    get() {
      return "utf-8";
    }
  };
  const items = [obj, , , ];
  let obj2 = {
    key: "fatal",
    get() {
      return this._state.fatal;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "ignoreBOM",
    get() {
      return this._state.ignoreBOM;
    }
  };
  items[2] = obj3;
  const entry = {
    key: "decode",
    value: function decode(arg0) {
      if (arguments.length > 1) {
        let obj;
        if (arguments[1] !== undefined) {
          obj = arguments[1];
        }
        if (obj != null) {
          const _Boolean = Boolean;
          const tmp4 = normalizeBytes(arg0);
          const BooleanResult = Boolean(obj.stream);
          const self = this;
          const _state = this._state;
          if (!_state.streaming) {
            _state.bomSeen = false;
            _state.pending = pending;
          }
          try {
            _state.streaming = BooleanResult;
            return decodeUTF8(tmp4, _state, BooleanResult);
          } catch (tmp12) {
            _state.pending = pending;
            _state.streaming = false;
            throw tmp12;
          }
        }
        const _TypeError = TypeError;
        const self2 = this;
        const self3 = this;
        const typeError = new TypeError("The options argument must be undefined or an object");
        throw typeError;
      }
      obj = {};
    }
  };
  items[3] = entry;
  return _createClass.default(TextDecoder, items);
})();
const TextDecoder_export = closure_3;

export { TextDecoder_export as TextDecoder };
