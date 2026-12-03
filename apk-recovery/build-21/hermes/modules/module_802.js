// Module ID: 802
// Function ID: 8985
// Dependencies: []

// Module 802
let closure_50, closure_52, pegSyntaxError;

function peg$subclass(peg$SyntaxError, Error) {
  pegSyntaxError = peg$SyntaxError;
  class ctor {
    constructor() {
      this.constructor = closure_0;
      return;
    }
  }
  ctor.prototype = Error.prototype;
  const ctor1 = new ctor();
  peg$SyntaxError.prototype = ctor1;
}
function peg$SyntaxError(message, expected, found, location) {
  this.message = message;
  this.expected = expected;
  this.found = found;
  this.location = location;
  this.name = "SyntaxError";
  if (typeof Error.captureStackTrace === "function") {
    const _Error = Error;
    Error.captureStackTrace(tmp, peg$SyntaxError);
  }
}
let tmp = peg$subclass(peg$SyntaxError, Error);
peg$SyntaxError.buildMessage = (arg0, arg1) => {
  let length;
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
      let str = "";
      let str2 = "";
      let num = 0;
      let str3 = "";
      if (0 < parts.parts.length) {
        do {
          let text1;
          let _Array = Array;
          let tmp = classEscape;
          let tmp2 = parts.parts[num];
          if (parts.parts[num] instanceof Array) {
            let text = `${tmp(tmp2[0])}-`;
            text1 = `${tmp(tmp2[0])}-${tmp(parts.parts[num][1])}`;
          } else {
            text1 = tmp(tmp2);
          }
          str2 = str2 + text1;
          num = num + 1;
          str3 = str2;
        } while (num < parts.parts.length);
      }
      if (parts.inverted) {
        str = "^";
      }
      return "[" + str + str3 + "]";
    },
    any(arg0) {
      return "any character";
    },
    end(arg0) {
      return "end of input";
    },
    other(description) {
      return description.description;
    }
  };
  function describeExpectation(arg0) {
    return closure_0[arg0.type](arg0);
  }
  const arr = new Array(arg0.length);
  let num = 0;
  if (0 < arg0.length) {
    do {
      arr[num] = describeExpectation(arg0[num]);
      num = num + 1;
      length = arg0.length;
    } while (num < length);
  }
  const sorted = arr.sort();
  if (arr.length > 0) {
    let num3 = 1;
    let num4 = 1;
    let num5 = 1;
    if (1 < arr.length) {
      do {
        let tmp2 = num3;
        let tmp3 = num4;
        let sum = num4;
        if (arr[num3 - 1] !== arr[num3]) {
          arr[num4] = arr[num3];
          sum = num4 + 1;
        }
        num3 = num3 + 1;
        num4 = sum;
        num5 = sum;
      } while (num3 < arr.length);
    }
    arr.length = num5;
  }
  if (1 === arr.length) {
    let first = arr[0];
  } else if (2 === arr.length) {
    let str3 = " or ";
    first = `${arr[0]} or ${arr[1]}`;
  } else {
    const substr = arr.slice(0, -1);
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
};
let obj = {
  SyntaxError: peg$SyntaxError,
  parse: function peg$parse(str, arg1) {
    let regex;
    let regex2;
    let regex3;
    let regex4;
    let result2;
    let obj = arg1;
    pegSyntaxError = str;
    function peg$literalExpectation(matrix, arg1) {
      return { type: "literal", text: matrix, ignoreCase: false };
    }
    function peg$classExpectation(items, arg1, arg2) {
      return { type: "class", parts: items, inverted: false, ignoreCase: false };
    }
    function peg$computePosDetails(arg0) {
      let tmp8;
      if (items1[arg0]) {
        return items1[arg0];
      } else {
        const diff = arg0 - 1;
        let tmp4 = diff;
        let sum = diff;
        if (!items1[diff]) {
          do {
            let diff1 = tmp4 - 1;
            tmp4 = diff1;
            sum = diff1;
            tmp8 = items1[diff1];
          } while (!tmp8);
        }
        const obj = {};
        ({ line: obj.line, column: obj.column } = items1[sum]);
        if (sum < arg0) {
          do {
            if (str.charCodeAt(sum) === 10) {
              obj.line = obj.line + 1;
              obj.column = 1;
            } else {
              obj.column = obj.column + 1;
            }
            sum = sum + 1;
          } while (sum < arg0);
        }
        items1[arg0] = obj;
        return obj;
      }
    }
    function peg$computeLocation(c50, c502) {
      const tmp = peg$computePosDetails(c50);
      const tmp2 = peg$computePosDetails(c502);
      const start = { offset: c50, line: tmp.line, column: tmp.column };
      return { start, end: { offset: c502, line: tmp2.line, column: tmp2.column } };
    }
    function peg$fail(arg0) {
      if (c48 >= closure_50) {
        if (c48 > closure_50) {
          closure_50 = c48;
          closure_51 = [];
        }
        closure_51.push(arg0);
      }
    }
    function peg$parsetransformList() {
      let tmp6;
      const items = [];
      let tmp2 = peg$parsewsp();
      if (tmp2 !== obj2) {
        do {
          let arr = items.push(tmp2);
          tmp2 = peg$parsewsp();
        } while (tmp2 !== obj2);
      }
      if (items !== obj2) {
        let tmp8 = peg$parsetransforms();
        if (tmp8 === obj2) {
          tmp8 = null;
        }
        if (tmp8 !== obj2) {
          items1 = [];
          let tmp12 = peg$parsewsp();
          if (tmp12 !== obj2) {
            do {
              let arr2 = items1.push(tmp12);
              tmp12 = peg$parsewsp();
            } while (tmp12 !== obj2);
          }
          if (items1 !== obj2) {
            tmp6 = peg$c0(tmp8);
          } else {
            let closure_48 = tmp;
            tmp6 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp6 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp6 = obj2;
      }
      return tmp6;
    }
    function peg$parsetransforms() {
      let tmp3;
      const tmp2 = peg$parsetransform();
      if (tmp2 !== obj2) {
        const items = [];
        let tmp5 = peg$parsecommaWsp();
        if (tmp5 !== obj2) {
          do {
            let arr = items.push(tmp5);
            tmp5 = peg$parsecommaWsp();
          } while (tmp5 !== obj2);
        }
        if (items !== obj2) {
          const tmp12 = peg$parsetransforms();
          if (tmp12 !== obj2) {
            tmp3 = peg$c1(tmp2, tmp12);
          } else {
            let closure_48 = tmp;
            tmp3 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp3 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp3 = obj2;
      }
      if (tmp3 === obj2) {
        tmp3 = peg$parsetransform();
      }
      return tmp3;
    }
    function peg$parsetransform() {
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
      return tmp;
    }
    function peg$parsematrix() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 6) === matrix) {
        tmp4 = matrix;
        closure_48 = closure_48 + 6;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_5);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                if (peg$parsecommaWsp() !== obj2) {
                  const tmp40 = peg$parsenumber();
                  if (tmp40 !== obj2) {
                    if (peg$parsecommaWsp() !== obj2) {
                      const tmp45 = peg$parsenumber();
                      if (tmp45 !== obj2) {
                        if (peg$parsecommaWsp() !== obj2) {
                          const tmp50 = peg$parsenumber();
                          if (tmp50 !== obj2) {
                            if (peg$parsecommaWsp() !== obj2) {
                              const tmp55 = peg$parsenumber();
                              if (tmp55 !== obj2) {
                                if (peg$parsecommaWsp() !== obj2) {
                                  const tmp60 = peg$parsenumber();
                                  if (tmp60 !== obj2) {
                                    const items2 = [];
                                    let tmp63 = peg$parsewsp();
                                    if (tmp63 !== obj2) {
                                      do {
                                        let arr3 = items2.push(tmp63);
                                        tmp63 = peg$parsewsp();
                                      } while (tmp63 !== obj2);
                                    }
                                    if (items2 !== obj2) {
                                      let tmp73;
                                      if (str.charCodeAt(closure_48) === 41) {
                                        tmp73 = c8;
                                        closure_48 = closure_48 + 1;
                                      } else {
                                        tmp73 = obj2;
                                        if (c52 === 0) {
                                          peg$fail(closure_9);
                                          tmp73 = tmp71;
                                        }
                                      }
                                      if (tmp73 !== obj2) {
                                        tmp9 = peg$c8(tmp35, tmp40, tmp45, tmp50, tmp55, tmp60);
                                      } else {
                                        closure_48 = tmp;
                                        tmp9 = obj2;
                                      }
                                    } else {
                                      closure_48 = tmp;
                                      tmp9 = obj2;
                                    }
                                  } else {
                                    closure_48 = tmp;
                                    tmp9 = obj2;
                                  }
                                } else {
                                  closure_48 = tmp;
                                  tmp9 = obj2;
                                }
                              } else {
                                closure_48 = tmp;
                                tmp9 = obj2;
                              }
                            } else {
                              closure_48 = tmp;
                              tmp9 = obj2;
                            }
                          } else {
                            closure_48 = tmp;
                            tmp9 = obj2;
                          }
                        } else {
                          closure_48 = tmp;
                          tmp9 = obj2;
                        }
                      } else {
                        closure_48 = tmp;
                        tmp9 = obj2;
                      }
                    } else {
                      closure_48 = tmp;
                      tmp9 = obj2;
                    }
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parsetranslate() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 9) === translate) {
        tmp4 = translate;
        closure_48 = closure_48 + 9;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_12);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                let tmp38 = peg$parsecommaWspNumber();
                if (tmp38 === obj2) {
                  tmp38 = null;
                }
                if (tmp38 !== obj2) {
                  const items2 = [];
                  let tmp42 = peg$parsewsp();
                  if (tmp42 !== obj2) {
                    do {
                      let arr3 = items2.push(tmp42);
                      tmp42 = peg$parsewsp();
                    } while (tmp42 !== obj2);
                  }
                  if (items2 !== obj2) {
                    let tmp52;
                    if (str.charCodeAt(closure_48) === 41) {
                      tmp52 = c8;
                      closure_48 = closure_48 + 1;
                    } else {
                      tmp52 = obj2;
                      if (c52 === 0) {
                        peg$fail(closure_9);
                        tmp52 = tmp50;
                      }
                    }
                    if (tmp52 !== obj2) {
                      tmp9 = peg$c11(tmp35, tmp38);
                    } else {
                      closure_48 = tmp;
                      tmp9 = obj2;
                    }
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parsescale() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 5) === scale) {
        tmp4 = scale;
        closure_48 = closure_48 + 5;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_15);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                let tmp38 = peg$parsecommaWspNumber();
                if (tmp38 === obj2) {
                  tmp38 = null;
                }
                if (tmp38 !== obj2) {
                  const items2 = [];
                  let tmp42 = peg$parsewsp();
                  if (tmp42 !== obj2) {
                    do {
                      let arr3 = items2.push(tmp42);
                      tmp42 = peg$parsewsp();
                    } while (tmp42 !== obj2);
                  }
                  if (items2 !== obj2) {
                    let tmp52;
                    if (str.charCodeAt(closure_48) === 41) {
                      tmp52 = c8;
                      closure_48 = closure_48 + 1;
                    } else {
                      tmp52 = obj2;
                      if (c52 === 0) {
                        peg$fail(closure_9);
                        tmp52 = tmp50;
                      }
                    }
                    if (tmp52 !== obj2) {
                      tmp9 = peg$c14(tmp35, tmp38);
                    } else {
                      closure_48 = tmp;
                      tmp9 = obj2;
                    }
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parserotate() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 6) === rotate) {
        tmp4 = rotate;
        closure_48 = closure_48 + 6;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_18);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                let tmp38 = peg$parsecommaWspTwoNumbers();
                if (tmp38 === obj2) {
                  tmp38 = null;
                }
                if (tmp38 !== obj2) {
                  const items2 = [];
                  let tmp42 = peg$parsewsp();
                  if (tmp42 !== obj2) {
                    do {
                      let arr3 = items2.push(tmp42);
                      tmp42 = peg$parsewsp();
                    } while (tmp42 !== obj2);
                  }
                  if (items2 !== obj2) {
                    let tmp52;
                    if (str.charCodeAt(closure_48) === 41) {
                      tmp52 = c8;
                      closure_48 = closure_48 + 1;
                    } else {
                      tmp52 = obj2;
                      if (c52 === 0) {
                        peg$fail(closure_9);
                        tmp52 = tmp50;
                      }
                    }
                    if (tmp52 !== obj2) {
                      tmp9 = peg$c17(tmp35, tmp38);
                    } else {
                      closure_48 = tmp;
                      tmp9 = obj2;
                    }
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parseskewX() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 5) === skewX) {
        tmp4 = skewX;
        closure_48 = closure_48 + 5;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_21);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                const items2 = [];
                let tmp38 = peg$parsewsp();
                if (tmp38 !== obj2) {
                  do {
                    let arr3 = items2.push(tmp38);
                    tmp38 = peg$parsewsp();
                  } while (tmp38 !== obj2);
                }
                if (items2 !== obj2) {
                  let tmp48;
                  if (str.charCodeAt(closure_48) === 41) {
                    tmp48 = c8;
                    closure_48 = closure_48 + 1;
                  } else {
                    tmp48 = obj2;
                    if (c52 === 0) {
                      peg$fail(closure_9);
                      tmp48 = tmp46;
                    }
                  }
                  if (tmp48 !== obj2) {
                    tmp9 = peg$c20(tmp35);
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parseskewY() {
      let tmp4;
      let tmp9;
      if (str.substr(closure_48, 5) === skewY) {
        tmp4 = skewY;
        closure_48 = closure_48 + 5;
      } else {
        tmp4 = obj2;
        if (c52 === 0) {
          peg$fail(closure_24);
          tmp4 = tmp2;
        }
      }
      if (tmp4 !== obj2) {
        const items = [];
        let tmp11 = peg$parsewsp();
        if (tmp11 !== obj2) {
          do {
            let arr = items.push(tmp11);
            tmp11 = peg$parsewsp();
          } while (tmp11 !== obj2);
        }
        if (items !== obj2) {
          let tmp21;
          if (str.charCodeAt(closure_48) === 40) {
            tmp21 = c6;
            closure_48 = closure_48 + 1;
          } else {
            tmp21 = obj2;
            if (c52 === 0) {
              peg$fail(closure_7);
              tmp21 = tmp19;
            }
          }
          if (tmp21 !== obj2) {
            items1 = [];
            let tmp28 = peg$parsewsp();
            if (tmp28 !== obj2) {
              do {
                let arr2 = items1.push(tmp28);
                tmp28 = peg$parsewsp();
              } while (tmp28 !== obj2);
            }
            if (items1 !== obj2) {
              const tmp35 = peg$parsenumber();
              if (tmp35 !== obj2) {
                const items2 = [];
                let tmp38 = peg$parsewsp();
                if (tmp38 !== obj2) {
                  do {
                    let arr3 = items2.push(tmp38);
                    tmp38 = peg$parsewsp();
                  } while (tmp38 !== obj2);
                }
                if (items2 !== obj2) {
                  let tmp48;
                  if (str.charCodeAt(closure_48) === 41) {
                    tmp48 = c8;
                    closure_48 = closure_48 + 1;
                  } else {
                    tmp48 = obj2;
                    if (c52 === 0) {
                      peg$fail(closure_9);
                      tmp48 = tmp46;
                    }
                  }
                  if (tmp48 !== obj2) {
                    tmp9 = peg$c23(tmp35);
                  } else {
                    closure_48 = tmp;
                    tmp9 = obj2;
                  }
                } else {
                  closure_48 = tmp;
                  tmp9 = obj2;
                }
              } else {
                closure_48 = tmp;
                tmp9 = obj2;
              }
            } else {
              closure_48 = tmp;
              tmp9 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp9 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp9 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp9 = obj2;
      }
      return tmp9;
    }
    function peg$parsenumber() {
      let tmp3;
      let tmp2 = peg$parsesign();
      if (tmp2 === obj2) {
        tmp2 = null;
      }
      if (tmp2 !== obj2) {
        const tmp5 = peg$parsefloatingPointConstant();
        if (tmp5 !== obj2) {
          const items = [tmp2, tmp5];
          tmp3 = items;
        } else {
          let closure_48 = tmp;
          tmp3 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp3 = obj2;
      }
      let tmp7 = tmp3;
      if (tmp3 !== obj2) {
        tmp7 = peg$c24(tmp3);
      }
      if (tmp7 === obj2) {
        let tmp14;
        let tmp11 = peg$parsesign();
        if (tmp11 === obj2) {
          tmp11 = null;
        }
        if (tmp11 !== obj2) {
          const tmp16 = peg$parseintegerConstant();
          if (tmp16 !== obj2) {
            items1 = [tmp11, tmp16];
            tmp14 = items1;
          } else {
            closure_48 = tmp9;
            tmp14 = obj2;
          }
        } else {
          closure_48 = tmp9;
          tmp14 = obj2;
        }
        let tmp19 = tmp14;
        if (tmp14 !== obj2) {
          tmp19 = peg$c25(tmp14);
        }
        tmp7 = tmp19;
      }
      return tmp7;
    }
    function peg$parsecommaWspNumber() {
      let tmp2;
      if (peg$parsecommaWsp() !== obj2) {
        const tmp4 = peg$parsenumber();
        if (tmp4 !== obj2) {
          tmp2 = peg$c26(tmp4);
        } else {
          let closure_48 = tmp;
          tmp2 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp2 = obj2;
      }
      return tmp2;
    }
    function peg$parsecommaWspTwoNumbers() {
      let tmp2;
      if (peg$parsecommaWsp() !== obj2) {
        const tmp4 = peg$parsenumber();
        if (tmp4 !== obj2) {
          if (peg$parsecommaWsp() !== obj2) {
            const tmp9 = peg$parsenumber();
            if (tmp9 !== obj2) {
              tmp2 = peg$c27(tmp4, tmp9);
            } else {
              let closure_48 = tmp;
              tmp2 = obj2;
            }
          } else {
            closure_48 = tmp;
            tmp2 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp2 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp2 = obj2;
      }
      return tmp2;
    }
    function peg$parsecommaWsp() {
      let tmp3;
      let tmp8;
      const items = [];
      let tmp2 = peg$parsewsp();
      if (tmp2 !== obj2) {
        tmp3 = items;
        if (tmp2 !== obj2) {
          do {
            let arr = items.push(tmp2);
            tmp2 = peg$parsewsp();
            tmp3 = items;
          } while (tmp2 !== obj2);
        }
      } else {
        tmp3 = obj2;
      }
      if (tmp3 !== obj2) {
        let tmp10 = peg$parsecomma();
        if (tmp10 === obj2) {
          tmp10 = null;
        }
        if (tmp10 !== obj2) {
          items1 = [];
          let tmp14 = peg$parsewsp();
          if (tmp14 !== obj2) {
            do {
              let arr2 = items1.push(tmp14);
              tmp14 = peg$parsewsp();
            } while (tmp14 !== obj2);
          }
          if (items1 !== obj2) {
            const items2 = [tmp3, tmp10, items1];
            tmp8 = items2;
          } else {
            let closure_48 = tmp;
            tmp8 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp8 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp8 = obj2;
      }
      if (tmp8 === obj2) {
        const tmp22 = peg$parsecomma();
        if (tmp22 !== obj2) {
          const items3 = [];
          let tmp25 = peg$parsewsp();
          if (tmp25 !== obj2) {
            do {
              let arr3 = items3.push(tmp25);
              tmp25 = peg$parsewsp();
            } while (tmp25 !== obj2);
          }
          if (items3 !== obj2) {
            const items4 = [tmp22, items3];
            tmp8 = items4;
          } else {
            closure_48 = tmp20;
            tmp8 = obj2;
          }
        } else {
          closure_48 = tmp20;
          tmp8 = obj2;
        }
      }
      return tmp8;
    }
    function peg$parsecomma() {
      let tmp3;
      if (str.charCodeAt(closure_48) === 44) {
        tmp3 = c30;
        closure_48 = closure_48 + 1;
      } else {
        tmp3 = obj2;
        if (c52 === 0) {
          peg$fail(closure_31);
          tmp3 = tmp;
        }
      }
      return tmp3;
    }
    function peg$parseintegerConstant() {
      const tmp = peg$parsedigitSequence();
      let tmp2 = tmp;
      if (tmp !== obj2) {
        tmp2 = peg$c30(tmp);
      }
      return tmp2;
    }
    function peg$parsefloatingPointConstant() {
      let tmp3;
      const tmp2 = peg$parsefractionalConstant();
      if (tmp2 !== obj2) {
        let tmp5 = peg$parseexponent();
        if (tmp5 === obj2) {
          tmp5 = null;
        }
        if (tmp5 !== obj2) {
          const items = [tmp2, tmp5];
          tmp3 = items;
        } else {
          let closure_48 = tmp;
          tmp3 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp3 = obj2;
      }
      let tmp8 = tmp3;
      if (tmp3 !== obj2) {
        tmp8 = peg$c31(tmp3);
      }
      if (tmp8 === obj2) {
        let tmp14;
        const tmp12 = peg$parsedigitSequence();
        if (tmp12 !== obj2) {
          const tmp16 = peg$parseexponent();
          if (tmp16 !== obj2) {
            items1 = [tmp12, tmp16];
            tmp14 = items1;
          } else {
            closure_48 = tmp10;
            tmp14 = obj2;
          }
        } else {
          closure_48 = tmp10;
          tmp14 = obj2;
        }
        let tmp19 = tmp14;
        if (tmp14 !== obj2) {
          tmp19 = peg$c32(tmp14);
        }
        tmp8 = tmp19;
      }
      return tmp8;
    }
    function peg$parsefractionalConstant() {
      let tmp3;
      closure_52 = closure_52 + 1;
      let tmp2 = peg$parsedigitSequence();
      if (tmp2 === obj2) {
        tmp2 = null;
      }
      if (tmp2 !== obj2) {
        let tmp8;
        if (str.charCodeAt(closure_48) === 46) {
          tmp8 = c36;
          closure_48 = closure_48 + 1;
        } else {
          tmp8 = obj2;
          if (closure_52 === 0) {
            peg$fail(closure_37);
            tmp8 = tmp6;
          }
        }
        if (tmp8 !== obj2) {
          const tmp15 = peg$parsedigitSequence();
          if (tmp15 !== obj2) {
            tmp3 = peg$c36(tmp2, tmp15);
          } else {
            closure_48 = tmp;
            tmp3 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp3 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp3 = obj2;
      }
      if (tmp3 === obj2) {
        const tmp35 = peg$parsedigitSequence();
        if (tmp35 !== obj2) {
          let tmp22;
          if (str.charCodeAt(closure_48) === 46) {
            tmp22 = c36;
            closure_48 = closure_48 + 1;
          } else {
            tmp22 = obj2;
            if (closure_52 === 0) {
              peg$fail(closure_37);
              tmp22 = tmp20;
            }
          }
          if (tmp22 !== obj2) {
            tmp3 = peg$c32(tmp35);
          } else {
            closure_48 = tmp33;
            tmp3 = obj2;
          }
        } else {
          closure_48 = tmp33;
          tmp3 = obj2;
        }
      }
      closure_52 = closure_52 - 1;
      if (tmp3 === obj2) {
        if (closure_52 === 0) {
          peg$fail(closure_35);
        }
      }
      return tmp3;
    }
    function peg$parseexponent() {
      let charAtResult;
      let tmp11;
      if (regex.test(str.charAt(closure_48))) {
        charAtResult = str.charAt(closure_48);
        closure_48 = closure_48 + 1;
      } else {
        charAtResult = obj2;
        if (c52 === 0) {
          peg$fail(closure_40);
          charAtResult = tmp2;
        }
      }
      if (charAtResult !== obj2) {
        let tmp13 = peg$parsesign();
        if (tmp13 === obj2) {
          tmp13 = null;
        }
        if (tmp13 !== obj2) {
          const tmp17 = peg$parsedigitSequence();
          if (tmp17 !== obj2) {
            const items = [charAtResult, tmp13, tmp17];
            tmp11 = items;
          } else {
            closure_48 = tmp;
            tmp11 = obj2;
          }
        } else {
          closure_48 = tmp;
          tmp11 = obj2;
        }
      } else {
        closure_48 = tmp;
        tmp11 = obj2;
      }
      let tmp19 = tmp11;
      if (tmp11 !== obj2) {
        tmp19 = peg$c39(tmp11);
      }
      return tmp19;
    }
    function peg$parsesign() {
      let charAtResult;
      if (regex2.test(str.charAt(closure_48))) {
        charAtResult = str.charAt(closure_48);
        closure_48 = closure_48 + 1;
      } else {
        charAtResult = obj2;
        if (c52 === 0) {
          peg$fail(closure_43);
          charAtResult = tmp;
        }
      }
      return charAtResult;
    }
    function peg$parsedigitSequence() {
      let tmp2;
      const items = [];
      let tmp = peg$parsedigit();
      if (tmp !== obj2) {
        tmp2 = items;
        if (tmp !== obj2) {
          do {
            let arr = items.push(tmp);
            tmp = peg$parsedigit();
            tmp2 = items;
          } while (tmp !== obj2);
        }
      } else {
        tmp2 = obj2;
      }
      return tmp2;
    }
    function peg$parsedigit() {
      let charAtResult;
      if (regex3.test(str.charAt(closure_48))) {
        charAtResult = str.charAt(closure_48);
        closure_48 = closure_48 + 1;
      } else {
        charAtResult = obj2;
        if (c52 === 0) {
          peg$fail(closure_45);
          charAtResult = tmp;
        }
      }
      return charAtResult;
    }
    function peg$parsewsp() {
      let charAtResult;
      if (regex4.test(str.charAt(closure_48))) {
        charAtResult = str.charAt(closure_48);
        closure_48 = closure_48 + 1;
      } else {
        charAtResult = obj2;
        if (c52 === 0) {
          peg$fail(closure_47);
          charAtResult = tmp;
        }
      }
      return charAtResult;
    }
    function multiply_matrices(arg0, arg1) {
      let tmp10;
      let tmp5;
      let tmp6;
      let tmp7;
      let tmp8;
      let tmp9;
      const first = arg0[0];
      [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = arg1;
      const items = [first * tmp5 + arg0[1] * tmp8, first * tmp6 + arg0[1] * tmp9, first * tmp7 + arg0[1] * tmp10 + arg0[2], arg0[3] * tmp5 + arg0[4] * tmp8, arg0[3] * tmp6 + arg0[4] * tmp9, arg0[3] * tmp7 + arg0[4] * tmp10 + arg0[5]];
      return items;
    }
    if (arg1 === undefined) {
      obj = {};
    }
    const obj2 = {};
    const obj3 = { transformList: peg$parsetransformList };
    function peg$c0(arg0) {
      return arg0;
    }
    function peg$c1(arg0, arg1) {
      return multiply_matrices(arg0, arg1);
    }
    const matrix = "matrix";
    let closure_5 = peg$literalExpectation("matrix", false);
    let c6 = "(";
    let closure_7 = peg$literalExpectation("(", false);
    let c8 = ")";
    let closure_9 = peg$literalExpectation(")", false);
    function peg$c8(arg0, arg1, arg2, arg3, arg4, arg5) {
      const items = [arg0, arg2, arg4, arg1, arg3, arg5];
      return items;
    }
    const translate = "translate";
    let closure_12 = peg$literalExpectation("translate", false);
    function peg$c11(arg0, arg1) {
      let num = arg1;
      const items = [1, 0, arg0, 0, 1];
      if (!arg1) {
        num = 0;
      }
      items[5] = num;
      return items;
    }
    const scale = "scale";
    let closure_15 = peg$literalExpectation("scale", false);
    function peg$c14(arg0, arg1) {
      let tmp = arg1;
      const items = [arg0, 0, 0, 0, , ];
      if (arg1 === null) {
        tmp = arg0;
      }
      items[4] = tmp;
      items[5] = 0;
      return items;
    }
    const rotate = "rotate";
    let closure_18 = peg$literalExpectation("rotate", false);
    function peg$c17(arg0, arg1) {
      const cosResult = Math.cos(closure_53 * arg0);
      const sinResult = Math.sin(closure_53 * arg0);
      if (arg1 !== null) {
        const first = arg1[0];
        const items = [cosResult, -sinResult, cosResult * -first + -sinResult * -arg1[1] + first, sinResult, cosResult, sinResult * -first + cosResult * -arg1[1] + arg1[1]];
        return items;
      } else {
        items1 = [cosResult, -sinResult, 0, sinResult, cosResult, 0];
        return items1;
      }
    }
    const skewX = "skewX";
    let closure_21 = peg$literalExpectation("skewX", false);
    function peg$c20(arg0) {
      const items = [1, Math.tan(closure_53 * arg0), 0, 0, 1, 0];
      return items;
    }
    const skewY = "skewY";
    let closure_24 = peg$literalExpectation("skewY", false);
    function peg$c23(arg0) {
      const items = [1, 0, 0, Math.tan(closure_53 * arg0), 1, 0];
      return items;
    }
    function peg$c24(join) {
      return parseFloat(join.join(""));
    }
    function peg$c25(join) {
      return parseInt(join.join(""));
    }
    function peg$c26(arg0) {
      return arg0;
    }
    function peg$c27(arg0, arg1) {
      const items = [arg0, arg1];
      return items;
    }
    let c30 = ",";
    let closure_31 = peg$literalExpectation(",", false);
    function peg$c30(join) {
      return join.join("");
    }
    function peg$c31(join) {
      return join.join("");
    }
    function peg$c32(join) {
      return join.join("");
    }
    let closure_35 = { type: "other", description: "fractionalConstant" };
    let c36 = ".";
    let closure_37 = peg$literalExpectation(".", false);
    function peg$c36(join, join2) {
      let joined = null;
      if (join) {
        joined = join.join("");
      }
      const items = [joined, ".", join2.join("")];
      return items.join("");
    }
    const re39 = /^[eE]/;
    let closure_40 = peg$classExpectation(["e", "E"], false, false);
    function peg$c39(arg0) {
      const items = [arg0[0], arg0[1], ];
      const obj = arg0[2];
      items[2] = obj.join("");
      return items.join("");
    }
    const re42 = /^[+\-]/;
    let closure_43 = peg$classExpectation(["+", "-"], false, false);
    const re44 = /^[0-9]/;
    let items = [["0", "9"]];
    let closure_45 = peg$classExpectation(items, false, false);
    const re46 = /^[ \t\r\n]/;
    let closure_47 = peg$classExpectation([" ", "\t", "\r", "\n"], false, false);
    let c48 = 0;
    let items1 = [{ line: 1, column: 1 }];
    let c50 = 0;
    let closure_51 = [];
    let c52 = 0;
    if ("startRule" in obj) {
      if (obj.startRule in obj3) {
        peg$parsetransformList = obj3[obj.startRule];
      } else {
        let tmp = globalThis;
        const _Error = Error;
        str = "Can't start parsing from rule \"";
        const self = this;
        const self2 = this;
        const error = new Error("Can't start parsing from rule \"" + obj.startRule + "\".");
        let tmp3 = error;
        throw error;
      }
    }
    let closure_53 = Math.PI / 180;
    const result = peg$parsetransformList();
    let tmp5 = result !== obj2;
    if (tmp5) {
      let tmp6 = c48;
      if (c48 === str.length) {
        return result;
      }
    }
    if (tmp5) {
      let tmp7 = c48;
      if (c48 < str.length) {
        const obj4 = { type: "end" };
        const result1 = peg$fail(obj4);
      }
    }
    let tmp9 = closure_51;
    let charAtResult = null;
    if (c50 < str.length) {
      let tmp11 = c50;
      charAtResult = str.charAt(c50);
    }
    if (c50 < str.length) {
      let tmp14 = c50;
      result2 = peg$computeLocation(c50, c50 + 1);
    } else {
      let tmp12 = c50;
      result2 = peg$computeLocation(c50, c50);
    }
    let tmp15 = new pegSyntaxError(pegSyntaxError.buildMessage(tmp9, charAtResult), tmp9, charAtResult, result2);
    throw tmp15;
  }
};

export default obj;
