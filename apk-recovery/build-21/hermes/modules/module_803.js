// Module ID: 803
// Function ID: 9049
// Dependencies: []

// Module 803
let closure_50, closure_53, closure_54, pegSyntaxError, pegcurrPos, pegmaxFailExpected, pegmaxFailPos;

function peg$subclass(peg$SyntaxError, Error) {
  pegSyntaxError = peg$SyntaxError;
  class C {
    constructor() {
      this.constructor = closure_0;
      return;
    }
  }
  C.prototype = Error.prototype;
  const c = new C();
  peg$SyntaxError.prototype = c;
}
class peg$SyntaxError {
  constructor(baseState, expected, found, location) {
    const callResult = Error.call(this, baseState);
    if (Object.setPrototypeOf) {
      const _Object = Object;
      Object.setPrototypeOf(callResult, peg$SyntaxError.prototype);
    }
    callResult.expected = expected;
    callResult.found = found;
    callResult.location = location;
    callResult.name = "SyntaxError";
    return callResult;
  }
  format(arg0) {
    const self = this;
    const text = `Error: ${this.message}`;
    let sum1 = text;
    if (this.location) {
      let num = 0;
      let parts = null;
      if (0 < arg0.length) {
        while (arg0[num].source !== self.location.source) {
          let sum = num + 1;
          num = sum;
          parts = null;
        }
        const str = arg0[num].text;
        parts = str.split(/\r\n|\n|\r/g);
      }
      const start = self.location.start;
      let offsetResult = start;
      if (self.location.source) {
        offsetResult = start;
        if (typeof self.location.source.offset === "function") {
          const source = self.location.source;
          offsetResult = source.offset(start);
        }
      }
      const text1 = `${self.location.source}:${tmp6.line}:${tmp6.column}`;
      if (parts) {
        let column;
        const end = self.location.end;
        const str5 = offsetResult.line;
        const tmp9 = peg$padEnd("", str5.toString().length, " ");
        if (start.line === end.line) {
          column = end.column;
        } else {
          column = arr.length + 1;
        }
        const text2 = `
     --> ${tmp7}
    ${tmp9} |
    ${tmp6.line} | ${arr}
    ${tmp9}`;
        const tmp10 = column - start.column || 1;
        const text3 = `${tmp11} | ${peg$padEnd("", start.column - 1, " ")}`;
        sum1 = text + (text3 + peg$padEnd("", tmp10, "^"));
      } else {
        sum1 = `${tmp}
     at ${tmp7}`;
      }
    }
    return sum1;
  }
  static buildMessage(arr, arg1) {
    function hex(str) {
      str = str.charCodeAt(0);
      const str2 = str.toString(16);
      return str2.toUpperCase();
    }
    function literalEscape(str) {
      str = str.replace(/\\/g, "\\\\");
      const str2 = str.replace(/"/g, "\\\"");
      const str3 = str2.replace(/\0/g, "\\0");
      const str4 = str3.replace(/\t/g, "\\t");
      const str5 = str4.replace(/\n/g, "\\n");
      const str6 = str5.replace(/\r/g, "\\r");
      const str7 = str6.replace(/[\x00-\x0F]/g, (arg0) => "\\x0" + hex(arg0));
      return str7.replace(/[\x10-\x1F\x7F-\x9F]/g, (arg0) => "\\x" + hex(arg0));
    }
    function classEscape(str) {
      str = str.replace(/\\/g, "\\\\");
      const str2 = str.replace(/\]/g, "\\]");
      const str3 = str2.replace(/\^/g, "\\^");
      const str4 = str3.replace(/-/g, "\\-");
      const str5 = str4.replace(/\0/g, "\\0");
      const str6 = str5.replace(/\t/g, "\\t");
      const str7 = str6.replace(/\n/g, "\\n");
      const str8 = str7.replace(/\r/g, "\\r");
      const str9 = str8.replace(/[\x00-\x0F]/g, (arg0) => "\\x0" + hex(arg0));
      return str9.replace(/[\x10-\x1F\x7F-\x9F]/g, (arg0) => "\\x" + hex(arg0));
    }
    let closure_0 = {
      literal(text) {
        return "\"" + literalEscape(text.text) + "\"";
      },
      class: (parts) => {
        parts = parts.parts;
        const mapped = parts.map((item) => {
          let text1;
          if (Array.isArray(item)) {
            const text = `${tmp(item[0])}-`;
            text1 = `${tmp(item[0])}-${tmp(item[1])}`;
          } else {
            text1 = tmp(item);
          }
          return text1;
        });
        let str = "";
        if (parts.inverted) {
          str = "^";
        }
        return "[" + str + mapped.join("") + "]";
      },
      any() {
        return "any character";
      },
      end() {
        return "end of input";
      },
      other(description) {
        return description.description;
      }
    };
    let mapped = arr.map(function describeExpectation(item) {
      return closure_0[item.type](item);
    });
    const sorted = mapped.sort();
    if (mapped.length > 0) {
      let num2 = 1;
      let num3 = 1;
      let num4 = 1;
      if (1 < mapped.length) {
        do {
          let sum = num3;
          if (mapped[num2 - 1] !== mapped[num2]) {
            mapped[num3] = mapped[num2];
            sum = num3 + 1;
          }
          num2 = num2 + 1;
          num3 = sum;
          num4 = sum;
        } while (num2 < mapped.length);
      }
      mapped.length = num4;
    }
    if (1 === mapped.length) {
      let first = mapped[0];
    } else if (2 === mapped.length) {
      let str3 = " or ";
      first = `${arr[0]} or ${arr[1]}`;
    } else {
      const substr = mapped.slice(0, -1);
      let str = ", ";
      let str2 = ", or ";
      first = `${obj.join(", ")}, or ${arr[arr.length - 1]}`;
    }
    let str4 = "end of input";
    let text = `Expected ${tmp5}`;
    if (arg1) {
      let str5 = "\"";
      str4 = `${"\"" + literalEscape(arg1)}"`;
    }
    return text + " but " + str4 + " found.";
  }
}
function peg$padEnd(arg0, length, arg2) {
  if (arg0.length > length) {
    return arg0;
  } else {
    const diff = length - arg0.length;
    const sum = obj + obj.repeat(diff);
    return arg0 + sum.slice(0, diff);
  }
}
let tmp = peg$subclass(peg$SyntaxError, Error);
let obj = {
  StartRules: ["start"],
  SyntaxError: peg$SyntaxError,
  parse: function peg$parse(str, arg1) {
    let regex;
    let regex2;
    let regex3;
    let regex4;
    let obj = arg1;
    pegSyntaxError = str;
    function text() {
      return str.substring(closure_51, closure_50);
    }
    function peg$literalExpectation(text, arg1) {
      return { type: "literal", text, ignoreCase: false };
    }
    function peg$classExpectation(items, arg1, arg2) {
      return { type: "class", parts: items, inverted: false, ignoreCase: false };
    }
    function peg$otherExpectation(matrix) {
      return { type: "other", description: matrix };
    }
    function peg$computePosDetails(arg0) {
      if (items1[arg0]) {
        return items1[arg0];
      } else {
        let diff;
        if (arg0 >= items1.length) {
          diff = items1.length - 1;
        } else {
          const diff1 = arg0 - 1;
          let tmp5 = diff1;
          diff = diff1;
          if (!items1[diff1]) {
            const diff2 = tmp5 - 1;
            tmp5 = diff2;
            diff = diff2;
          }
        }
        const obj = {};
        ({ line: obj.line, column: obj.column } = items1[diff]);
        if (diff < arg0) {
          do {
            if (str.charCodeAt(diff) === 10) {
              obj.line = obj.line + 1;
              obj.column = 1;
            } else {
              obj.column = obj.column + 1;
            }
            diff = diff + 1;
          } while (diff < arg0);
        }
        items1[arg0] = obj;
        return obj;
      }
    }
    function peg$computeLocation(offset, offset2, arg2) {
      peg$computePosDetails(offset);
      peg$computePosDetails(offset2);
      return { source: grammarSource, start: obj2, end: obj3 };
    }
    function peg$fail(arg0) {
      if (closure_50 >= closure_53) {
        if (closure_50 > closure_53) {
          closure_53 = closure_50;
          closure_54 = [];
        }
        closure_54.push(arg0);
      }
    }
    function peg$parsestart() {
      closure_55 = closure_55 + 1;
      const tmp = peg$parsetransformFunctions();
      closure_55 = closure_55 - 1;
      if (tmp === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_16);
        }
      }
      return tmp;
    }
    function peg$parsetransformFunctions() {
      let tmp19;
      let tmp3;
      closure_55 = closure_55 + 1;
      const tmp2 = peg$parsefunction();
      if (tmp2 !== obj2) {
        let tmp10;
        const items = [];
        const tmp6 = peg$parse_();
        const tmp8 = peg$parsefunction();
        const tmp4 = closure_50;
        if (tmp8 !== obj2) {
          items1 = [tmp6, tmp8];
          tmp10 = items1;
        } else {
          closure_50 = tmp4;
          tmp10 = obj2;
        }
        if (tmp10 !== obj2) {
          do {
            let arr = items.push(tmp10);
            let tmp13 = closure_50;
            let tmp15 = peg$parse_();
            let tmp17 = peg$parsefunction();
            if (tmp17 !== obj2) {
              let items2 = [tmp15, tmp17];
              tmp19 = items2;
            } else {
              closure_50 = tmp13;
              tmp19 = obj2;
            }
            tmp10 = tmp19;
          } while (tmp19 !== obj2);
        }
        closure_51 = tmp;
        tmp3 = peg$f0(tmp2, items);
      } else {
        closure_50 = tmp;
        tmp3 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp3 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_17);
        }
      }
      return tmp3;
    }
    function peg$parsefunction() {
      closure_55 = closure_55 + 1;
      let tmp = peg$parsematrix();
      if (tmp === obj2) {
        tmp = peg$parsetranslate();
        if (tmp === obj2) {
          tmp = peg$parsescale();
          if (tmp === obj2) {
            tmp = peg$parserotate();
            if (tmp === obj2) {
              tmp = peg$parseskewX();
              if (tmp === obj2) {
                tmp = peg$parseskewY();
              }
            }
          }
        }
      }
      closure_55 = closure_55 - 1;
      if (tmp === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_18);
        }
      }
      return tmp;
    }
    function peg$parsematrix() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 7) === c3) {
        tmp5 = c3;
        closure_50 = closure_50 + 7;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_20);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          peg$parsespaceOrComma();
          const tmp19 = peg$parseNUM();
          if (tmp19 !== obj2) {
            peg$parsespaceOrComma();
            const tmp24 = peg$parseNUM();
            if (tmp24 !== obj2) {
              peg$parsespaceOrComma();
              const tmp29 = peg$parseNUM();
              if (tmp29 !== obj2) {
                peg$parsespaceOrComma();
                const tmp34 = peg$parseNUM();
                if (tmp34 !== obj2) {
                  peg$parsespaceOrComma();
                  const tmp39 = peg$parseNUM();
                  if (tmp39 !== obj2) {
                    peg$parsespaceOrComma();
                    const tmp44 = peg$parseNUM();
                    if (tmp44 !== obj2) {
                      peg$parsespaceOrComma();
                      const tmp49 = peg$parseNUM();
                      if (tmp49 !== obj2) {
                        peg$parsespaceOrComma();
                        const tmp54 = peg$parseNUM();
                        if (tmp54 !== obj2) {
                          let tmp62;
                          peg$parse_();
                          if (str.charCodeAt(closure_50) === 41) {
                            tmp62 = c4;
                            closure_50 = closure_50 + 1;
                          } else {
                            tmp62 = obj2;
                            if (closure_55 === 0) {
                              peg$fail(closure_21);
                              tmp62 = tmp60;
                            }
                          }
                          if (tmp62 !== obj2) {
                            peg$parse_();
                            closure_51 = tmp;
                            tmp10 = peg$f1(tmp14, tmp19, tmp24, tmp29, tmp34, tmp39, tmp44, tmp49, tmp54);
                          } else {
                            closure_50 = tmp;
                            tmp10 = obj2;
                          }
                        } else {
                          closure_50 = tmp;
                          tmp10 = obj2;
                        }
                      } else {
                        closure_50 = tmp;
                        tmp10 = obj2;
                      }
                    } else {
                      closure_50 = tmp;
                      tmp10 = obj2;
                    }
                  } else {
                    closure_50 = tmp;
                    tmp10 = obj2;
                  }
                } else {
                  closure_50 = tmp;
                  tmp10 = obj2;
                }
              } else {
                closure_50 = tmp;
                tmp10 = obj2;
              }
            } else {
              closure_50 = tmp;
              tmp10 = obj2;
            }
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_19);
        }
      }
      return tmp10;
    }
    function peg$parsetranslate() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 10) === c5) {
        tmp5 = c5;
        closure_50 = closure_50 + 10;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_23);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          let tmp27;
          peg$parsespaceOrComma();
          let tmp19 = peg$parseNUM();
          if (tmp19 === obj2) {
            tmp19 = null;
          }
          peg$parse_();
          if (str.charCodeAt(closure_50) === 41) {
            tmp27 = c4;
            closure_50 = closure_50 + 1;
          } else {
            tmp27 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_21);
              tmp27 = tmp25;
            }
          }
          if (tmp27 !== obj2) {
            peg$parse_();
            closure_51 = tmp;
            tmp10 = peg$f2(tmp14, tmp19);
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_22);
        }
      }
      return tmp10;
    }
    function peg$parsescale() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 6) === c6) {
        tmp5 = c6;
        closure_50 = closure_50 + 6;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_25);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          let tmp27;
          peg$parsespaceOrComma();
          let tmp19 = peg$parseNUM();
          if (tmp19 === obj2) {
            tmp19 = null;
          }
          peg$parse_();
          if (str.charCodeAt(closure_50) === 41) {
            tmp27 = c4;
            closure_50 = closure_50 + 1;
          } else {
            tmp27 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_21);
              tmp27 = tmp25;
            }
          }
          if (tmp27 !== obj2) {
            peg$parse_();
            closure_51 = tmp;
            tmp10 = peg$f3(tmp14, tmp19);
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_24);
        }
      }
      return tmp10;
    }
    function peg$parserotate() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 7) === c7) {
        tmp5 = c7;
        closure_50 = closure_50 + 7;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_27);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          let tmp25;
          let tmp17 = peg$parsetwoNumbers();
          if (tmp17 === obj2) {
            tmp17 = null;
          }
          peg$parse_();
          if (str.charCodeAt(closure_50) === 41) {
            tmp25 = c4;
            closure_50 = closure_50 + 1;
          } else {
            tmp25 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_21);
              tmp25 = tmp23;
            }
          }
          if (tmp25 !== obj2) {
            peg$parse_();
            closure_51 = tmp;
            tmp10 = peg$f4(tmp14, tmp17);
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_26);
        }
      }
      return tmp10;
    }
    function peg$parsetwoNumbers() {
      let tmp4;
      closure_55 = closure_55 + 1;
      peg$parsespaceOrComma();
      const tmp3 = peg$parseNUM();
      if (tmp3 !== obj2) {
        peg$parsespaceOrComma();
        const tmp8 = peg$parseNUM();
        if (tmp8 !== obj2) {
          closure_51 = tmp;
          tmp4 = peg$f5(tmp3, tmp8);
        } else {
          closure_50 = tmp;
          tmp4 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp4 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp4 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_28);
        }
      }
      return tmp4;
    }
    function peg$parseskewX() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 6) === c8) {
        tmp5 = c8;
        closure_50 = closure_50 + 6;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_30);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          let tmp22;
          peg$parse_();
          if (str.charCodeAt(closure_50) === 41) {
            tmp22 = c4;
            closure_50 = closure_50 + 1;
          } else {
            tmp22 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_21);
              tmp22 = tmp20;
            }
          }
          if (tmp22 !== obj2) {
            peg$parse_();
            closure_51 = tmp;
            tmp10 = peg$f6(tmp14);
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_29);
        }
      }
      return tmp10;
    }
    function peg$parseskewY() {
      let tmp10;
      let tmp5;
      closure_55 = closure_55 + 1;
      peg$parse_();
      if (str.substr(closure_50, 6) === c9) {
        tmp5 = c9;
        closure_50 = closure_50 + 6;
      } else {
        tmp5 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_32);
          tmp5 = tmp3;
        }
      }
      if (tmp5 !== obj2) {
        peg$parse_();
        const tmp14 = peg$parseNUM();
        if (tmp14 !== obj2) {
          let tmp22;
          peg$parse_();
          if (str.charCodeAt(closure_50) === 41) {
            tmp22 = c4;
            closure_50 = closure_50 + 1;
          } else {
            tmp22 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_21);
              tmp22 = tmp20;
            }
          }
          if (tmp22 !== obj2) {
            peg$parse_();
            closure_51 = tmp;
            tmp10 = peg$f7(tmp14);
          } else {
            closure_50 = tmp;
            tmp10 = obj2;
          }
        } else {
          closure_50 = tmp;
          tmp10 = obj2;
        }
      } else {
        closure_50 = tmp;
        tmp10 = obj2;
      }
      closure_55 = closure_55 - 1;
      if (tmp10 === obj2) {
        if (closure_55 === 0) {
          peg$fail(closure_31);
        }
      }
      return tmp10;
    }
    function peg$parsespaceOrComma() {
      let diff;
      let tmp16;
      let tmp4;
      diff = diff + 1;
      const items = [];
      const charAtResult = str.charAt(closure_50);
      if (regex.test(charAtResult)) {
        closure_50 = closure_50 + 1;
        tmp4 = charAtResult;
      } else {
        tmp4 = obj2;
        if (diff === 0) {
          peg$fail(closure_34);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        do {
          let arr = items.push(tmp4);
          let charAtResult1 = str.charAt(closure_50);
          if (regex.test(charAtResult1)) {
            closure_50 = closure_50 + 1;
            tmp16 = charAtResult1;
          } else {
            tmp16 = obj2;
            if (diff === 0) {
              let tmp19 = peg$fail(closure_34);
              tmp16 = tmp14;
            }
          }
          tmp4 = tmp16;
        } while (tmp16 !== obj2);
      }
      diff = diff - 1;
      if (diff === 0) {
        peg$fail(closure_33);
      }
      return items;
    }
    function peg$parse_() {
      let diff;
      let tmp16;
      let tmp4;
      diff = diff + 1;
      const items = [];
      const charAtResult = str.charAt(closure_50);
      if (regex2.test(charAtResult)) {
        closure_50 = closure_50 + 1;
        tmp4 = charAtResult;
      } else {
        tmp4 = obj2;
        if (diff === 0) {
          peg$fail(closure_36);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        do {
          let arr = items.push(tmp4);
          let charAtResult1 = str.charAt(closure_50);
          if (regex2.test(charAtResult1)) {
            closure_50 = closure_50 + 1;
            tmp16 = charAtResult1;
          } else {
            tmp16 = obj2;
            if (diff === 0) {
              let tmp19 = peg$fail(closure_36);
              tmp16 = tmp14;
            }
          }
          tmp4 = tmp16;
        } while (tmp16 !== obj2);
      }
      diff = diff - 1;
      if (diff === 0) {
        peg$fail(closure_35);
      }
      return items;
    }
    function peg$parseNUM() {
      let tmp11;
      let tmp132;
      let tmp23;
      let tmp31;
      let tmp36;
      let tmp58;
      let tmp81;
      let tmp87;
      if (regex3.test(str.charAt(closure_50))) {
        closure_50 = closure_50 + 1;
      } else if (closure_55 === 0) {
        peg$fail(closure_37);
      }
      const items = [];
      const charAtResult = str.charAt(closure_50);
      if (regex4.test(charAtResult)) {
        closure_50 = closure_50 + 1;
        tmp11 = charAtResult;
      } else {
        tmp11 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_38);
          tmp11 = tmp9;
        }
      }
      if (tmp11 !== obj2) {
        do {
          let arr = items.push(tmp11);
          let charAtResult1 = str.charAt(closure_50);
          if (regex4.test(charAtResult1)) {
            closure_50 = closure_50 + 1;
            tmp23 = charAtResult1;
          } else {
            tmp23 = obj2;
            if (closure_55 === 0) {
              let tmp26 = peg$fail(closure_38);
              tmp23 = tmp21;
            }
          }
          tmp11 = tmp23;
        } while (tmp23 !== obj2);
      }
      if (str.charCodeAt(closure_50) === 46) {
        tmp31 = c10;
        closure_50 = closure_50 + 1;
      } else {
        tmp31 = obj2;
        if (closure_55 === 0) {
          peg$fail(closure_39);
          tmp31 = tmp29;
        }
      }
      if (tmp31 !== obj2) {
        let tmp43;
        let tmp49;
        items1 = [];
        const charAtResult2 = str.charAt(closure_50);
        if (regex4.test(charAtResult2)) {
          closure_50 = closure_50 + 1;
          tmp43 = charAtResult2;
        } else {
          tmp43 = obj2;
          if (closure_55 === 0) {
            peg$fail(closure_38);
            tmp43 = tmp41;
          }
        }
        if (tmp43 !== obj2) {
          tmp49 = items1;
          if (tmp43 !== obj2) {
            do {
              let arr2 = items1.push(tmp43);
              let charAtResult3 = str.charAt(closure_50);
              if (regex4.test(charAtResult3)) {
                closure_50 = closure_50 + 1;
                tmp58 = charAtResult3;
              } else {
                tmp58 = obj2;
                if (closure_55 === 0) {
                  let tmp61 = peg$fail(closure_38);
                  tmp58 = tmp56;
                }
              }
              tmp43 = tmp58;
              tmp49 = items1;
            } while (tmp58 !== obj2);
          }
        } else {
          tmp49 = obj2;
        }
        if (tmp49 !== obj2) {
          const items2 = [items, tmp31, tmp49];
          tmp36 = items2;
        } else {
          closure_50 = tmp7;
          tmp36 = obj2;
        }
      } else {
        closure_50 = tmp7;
        tmp36 = obj2;
      }
      if (tmp36 === obj2) {
        let tmp67;
        const items3 = [];
        const charAtResult4 = str.charAt(closure_50);
        if (regex4.test(charAtResult4)) {
          closure_50 = closure_50 + 1;
          tmp67 = charAtResult4;
        } else {
          tmp67 = obj2;
          if (closure_55 === 0) {
            peg$fail(closure_38);
            tmp67 = tmp65;
          }
        }
        if (tmp67 !== obj2) {
          tmp36 = items3;
          if (tmp67 !== obj2) {
            do {
              let arr3 = items3.push(tmp67);
              let charAtResult5 = str.charAt(closure_50);
              if (regex4.test(charAtResult5)) {
                closure_50 = closure_50 + 1;
                tmp81 = charAtResult5;
              } else {
                tmp81 = obj2;
                if (closure_55 === 0) {
                  let tmp84 = peg$fail(closure_38);
                  tmp81 = tmp79;
                }
              }
              tmp67 = tmp81;
              tmp36 = items3;
            } while (tmp81 !== obj2);
          }
        } else {
          tmp36 = obj2;
        }
      }
      if (tmp36 !== obj2) {
        let tmp93;
        if (str.charCodeAt(closure_50) === 101) {
          tmp93 = closure_11;
          closure_50 = closure_50 + 1;
        } else {
          tmp93 = obj2;
          if (closure_55 === 0) {
            peg$fail(closure_40);
            tmp93 = tmp91;
          }
        }
        if (tmp93 !== obj2) {
          let tmp105;
          let tmp117;
          let tmp123;
          const charAtResult6 = str.charAt(closure_50);
          if (regex3.test(charAtResult6)) {
            closure_50 = closure_50 + 1;
            tmp105 = charAtResult6;
          } else {
            tmp105 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_37);
              tmp105 = tmp103;
            }
          }
          if (tmp105 === obj2) {
            tmp105 = null;
          }
          const items4 = [];
          const charAtResult7 = str.charAt(closure_50);
          if (regex4.test(charAtResult7)) {
            closure_50 = closure_50 + 1;
            tmp117 = charAtResult7;
          } else {
            tmp117 = obj2;
            if (closure_55 === 0) {
              peg$fail(closure_38);
              tmp117 = tmp115;
            }
          }
          if (tmp117 !== obj2) {
            tmp123 = items4;
            if (tmp117 !== obj2) {
              do {
                let arr4 = items4.push(tmp117);
                let charAtResult8 = str.charAt(closure_50);
                if (regex4.test(charAtResult8)) {
                  closure_50 = closure_50 + 1;
                  tmp132 = charAtResult8;
                } else {
                  tmp132 = obj2;
                  if (closure_55 === 0) {
                    let tmp135 = peg$fail(closure_38);
                    tmp132 = tmp130;
                  }
                }
                tmp117 = tmp132;
                tmp123 = items4;
              } while (tmp132 !== obj2);
            }
          } else {
            tmp123 = obj2;
          }
          if (tmp123 !== obj2) {
            const items5 = [tmp93, tmp105, tmp123];
          } else {
            closure_50 = tmp88;
          }
        } else {
          closure_50 = tmp88;
        }
        closure_51 = tmp;
        tmp87 = peg$f8();
      } else {
        closure_50 = tmp;
        tmp87 = obj2;
      }
      return tmp87;
    }
    if (arg1 === undefined) {
      obj = {};
    }
    let obj2 = {};
    const grammarSource = obj.grammarSource;
    let obj3 = { start: peg$parsestart };
    let c3 = "matrix(";
    let c4 = ")";
    let c5 = "translate(";
    let c6 = "scale(";
    let c7 = "rotate(";
    let c8 = "skewX(";
    let c9 = "skewY(";
    let c10 = ".";
    let closure_11 = "e";
    const re12 = /^[ \t\n\r,]/;
    const re13 = /^[ \t\n\r]/;
    const re14 = /^[+\-]/;
    const re15 = /^[0-9]/;
    let closure_16 = peg$otherExpectation("transform functions");
    let closure_17 = peg$otherExpectation("transformFunctions");
    let closure_18 = peg$otherExpectation("transform function");
    let closure_19 = peg$otherExpectation("matrix");
    let closure_20 = peg$literalExpectation("matrix(", false);
    let closure_21 = peg$literalExpectation(")", false);
    let closure_22 = peg$otherExpectation("translate");
    let closure_23 = peg$literalExpectation("translate(", false);
    let closure_24 = peg$otherExpectation("scale");
    let closure_25 = peg$literalExpectation("scale(", false);
    let closure_26 = peg$otherExpectation("rotate");
    let closure_27 = peg$literalExpectation("rotate(", false);
    let closure_28 = peg$otherExpectation("x, y");
    let closure_29 = peg$otherExpectation("skewX");
    let closure_30 = peg$literalExpectation("skewX(", false);
    let closure_31 = peg$otherExpectation("skewY");
    let closure_32 = peg$literalExpectation("skewY(", false);
    let closure_33 = peg$otherExpectation("space or comma");
    let closure_34 = peg$classExpectation([" ", "\t", "\n", "\r", ","], false, false);
    let closure_35 = peg$otherExpectation("whitespace");
    let closure_36 = peg$classExpectation([" ", "\t", "\n", "\r"], false, false);
    let closure_37 = peg$classExpectation(["+", "-"], false, false);
    let items = [["0", "9"]];
    let closure_38 = peg$classExpectation(items, false, false);
    let closure_39 = peg$literalExpectation(".", false);
    let closure_40 = peg$literalExpectation("e", false);
    function peg$f0(arg0, items) {
      let tmp = arg0;
      if (!Array.isArray(arg0)) {
        items = [arg0];
        tmp = items;
      }
      items = tmp;
      const item = items.forEach((item) => {
        const push = items.push;
        if (Array.isArray(item[1])) {
          items = [];
          HermesBuiltin.arraySpread(items, item[1], 0);
          HermesBuiltin.apply(push, items, items);
        } else {
          push(item[1]);
        }
      });
      return tmp;
    }
    function peg$f1(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      const matrix = [arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8];
      return { matrix };
    }
    function peg$f2(translate, arg1) {
      let items;
      if (arg1 == undefined) {
        return { translate };
      } else {
        const obj = { translate: items };
        items = [translate, arg1];
        return obj;
      }
    }
    function peg$f3(scale, scaleY) {
      if (scaleY == undefined) {
        return { scale };
      } else {
        const items = [{ scaleX: scale }, ];
        const obj = { scaleX: scale };
        const obj3 = { scaleY };
        items[1] = obj3;
        return items;
      }
    }
    function peg$f4(c5, arg1) {
      if (arg1 !== null) {
        const _HermesInternal2 = HermesInternal;
        obj2 = { rotate: "" + c5 + "deg" };
        return obj2;
      } else {
        const _HermesInternal = HermesInternal;
        const items = [{ rotate: "" + c5 + "deg" }];
        const obj = { rotate: "" + c5 + "deg" };
        return items;
      }
    }
    function peg$f5(arg0, arg1) {
      const items = [arg0, arg1];
      return items;
    }
    function peg$f6(c5) {
      const items = [{ skewX: "" + c5 + "deg" }];
      ({ skewX: "" + c5 + "deg" });
      return items;
    }
    function peg$f7(c5) {
      const items = [{ skewY: "" + c5 + "deg" }];
      ({ skewY: "" + c5 + "deg" });
      return items;
    }
    function peg$f8() {
      return parseFloat(text());
    }
    let tmp = obj.peg$currPos | 0;
    pegcurrPos = tmp;
    let closure_51 = tmp;
    let items1 = [{ line: 1, column: 1 }];
    pegmaxFailPos = pegcurrPos;
    pegmaxFailExpected = obj.peg$maxFailExpected || [];
    let closure_55 = obj.peg$silentFails | 0;
    if (obj.startRule) {
      if (obj.startRule in obj3) {
        peg$parsestart = obj3[obj.startRule];
      } else {
        let tmp2 = globalThis;
        const _Error = Error;
        str = "Can't start parsing from rule \"";
        const self = this;
        const self2 = this;
        const error = new Error("Can't start parsing from rule \"" + obj.startRule + "\".");
        let tmp4 = error;
        throw error;
      }
    }
    const result = peg$parsestart();
    if (obj.peg$library) {
      let tmp24 = pegcurrPos;
      let tmp25 = pegmaxFailExpected;
      let tmp26 = pegmaxFailPos;
      return { peg$result: result, peg$currPos: pegcurrPos, peg$FAILED: obj2, peg$maxFailExpected: pegmaxFailExpected, peg$maxFailPos: pegmaxFailPos };
    } else {
      let result2;
      let tmp6 = result !== obj2;
      if (tmp6) {
        const tmp7 = pegcurrPos;
        if (pegcurrPos === str.length) {
          return result;
        }
      }
      if (tmp6) {
        let tmp8 = pegcurrPos;
        if (pegcurrPos < str.length) {
          const obj5 = { type: "end" };
          const result1 = peg$fail(obj5);
        }
      }
      let tmp10 = pegmaxFailExpected;
      let tmp11 = pegmaxFailPos;
      let charAtResult = null;
      if (pegmaxFailPos < str.length) {
        let tmp13 = pegmaxFailPos;
        charAtResult = str.charAt(pegmaxFailPos);
      }
      let tmp14 = pegmaxFailPos;
      if (pegmaxFailPos < str.length) {
        let tmp17 = pegmaxFailPos;
        result2 = peg$computeLocation(pegmaxFailPos, pegmaxFailPos + 1);
      } else {
        let tmp15 = pegmaxFailPos;
        result2 = peg$computeLocation(pegmaxFailPos, pegmaxFailPos);
      }
      let tmp18 = pegSyntaxError;
      const prototype2 = pegSyntaxError.prototype;
      const self3 = this;
      const self4 = this;
      let tmp19 = tmp10;
      let tmp20 = charAtResult;
      let tmp21 = result2;
      let tmp22 = new pegSyntaxError(pegSyntaxError.buildMessage(tmp10, charAtResult), tmp10, charAtResult, result2);
      let tmp23 = tmp22;
      throw tmp22;
    }
  }
};

export default obj;
