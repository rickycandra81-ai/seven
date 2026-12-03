// Module ID: 87
// Function ID: 1465
// Dependencies: [38, 88]

// Module 87
import _mod88 from "module_88" /* 88 */;
import _slicedToArray_mod from "_slicedToArray" /* 38 */;

let tmp4;
function processBackgroundImage(str) {
  let items = [];
  if (str == null) {
    return items;
  } else {
    if (typeof str === "string") {
      items = parseBackgroundImageCSSString(str.replace(/\n/g, " "));
    } else {
      const _Array = Array;
      if (Array.isArray(str)) {
        const iter = str[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp4 = nextResult;
          let tmp6 = processColorStops(nextResult);
          let tmp7 = tmp6;
          if (tmp6 == null) {
            iter.return();
            return [];
          } else {
            if (tmp4.type === "linear-gradient") {
              let tmp27 = closure_4;
              let formatted = null;
              if (tmp4.direction != null) {
                let str11 = tmp4.direction;
                formatted = str11.toLowerCase();
              }
              let tmp31 = formatted;
              if (formatted != null) {
                if (regex2.test(tmp31)) {
                  let tmp40 = getAngleInDegrees(tmp31);
                  if (tmp40 != null) {
                    let obj2 = { type: "angle", value: tmp41 };
                    tmp27 = obj2;
                  } else {
                    iter.return();
                    return [];
                  }
                } else if (regex.test(tmp31)) {
                  let tmp36 = getDirectionForKeyword(tmp31);
                  if (tmp36 != null) {
                    tmp27 = tmp36;
                  } else {
                    iter.return();
                    return [];
                  }
                } else {
                  iter.return();
                  return [];
                }
              }
              let obj3 = { type: "linear-gradient", direction: tmp27, colorStops: tmp7 };
              items = items.concat(obj3);
            } else if (tmp4.type === "radial-gradient") {
              let shape = ellipse;
              let size = c6;
              let obj4 = {};
              let merged = Object.assign(closure_7);
              let position = obj4;
              if (tmp4.shape != null) {
                if (tmp4.shape !== "circle") {
                  if (tmp4.shape !== "ellipse") {
                    iter.return();
                    return [];
                  }
                }
                shape = tmp4.shape;
              }
              if (tmp4.size != null) {
                if (typeof tmp4.size !== "string") {
                  if (typeof tmp4.size === "object") {
                    if (tmp4.size.x != null) {
                      if (tmp4.size.y != null) {
                        let obj = { x: tmp4.size.x, y: tmp4.size.y };
                        size = obj;
                      }
                    }
                  }
                  iter.return();
                  return [];
                } else {
                  if (tmp4.size !== "closest-side") {
                    if (tmp4.size !== "closest-corner") {
                    }
                  }
                  size = tmp4.size;
                }
              }
              if (tmp4.position != null) {
                position = tmp4.position;
              }
              let obj5 = { type: "radial-gradient", shape, size, position, colorStops: tmp7 };
              items = items.concat(obj5);
            }
            continue;
          }
        }
      }
    }
    return items;
  }
}
function processColorStops(nextResult) {
  const items = [];
  let num = 0;
  if (0 < nextResult.colorStops.length) {
    while (true) {
      let tmp;
      let tmp11;
      let tmp2 = nextResult.colorStops[num];
      let positions = tmp2.positions;
      if (tmp2.color == null) {
        let _Array = Array;
        if (Array.isArray(positions)) {
          if (positions.length === 1) {
            let first = positions[0];
            let tmp19 = typeof first;
            if (tmp19 !== "number") {
              return null;
            }
            let obj4 = { color: null, position: first };
            let arr = items.push(obj4);
            tmp11 = first;
            num = num + 1;
            tmp = tmp11;
          }
        }
      }
      let tmp6 = closure_1(tmp2.color);
      let tmp7 = tmp6;
      if (tmp6 == null) {
        break;
      } else {
        if (positions != null) {
          if (positions.length > 0) {
            tmp11 = tmp;
            for (const item10040 of positions) {
              let obj3 = item10040;
              if (typeof item10040 !== "number") {
                obj2.return();
                return null;
              }
              let obj5 = { color: tmp7, position: obj3 };
              let arr2 = items.push(obj5);
              continue;
            }
          }
        }
        let obj = { color: tmp7, position: null };
        let arr5 = items.push(obj);
        tmp11 = tmp;
      }
    }
    return null;
  }
  return items;
}
function parseBackgroundImageCSSString(arg0) {
  const items = [];
  const tmp = splitGradients(arg0);
  const iter = tmp[Symbol.iterator]();
  const str = iter.next();
  while (iter !== undefined) {
    let obj = /^(linear|radial)-gradient\(((?:\([^)]*\)|[^()])*)\)/;
    let match = obj.exec(str.toLowerCase());
    if (match) {
      let tmp10;
      let defaultResult = _slicedToArray.default(tmp3, 3);
      let str2 = defaultResult[1];
      let tmp7 = defaultResult[2];
      if (str2.toLowerCase() === "radial") {
        tmp10 = parseRadialGradientCSSString(tmp7);
      } else {
        tmp10 = parseLinearGradientCSSString(tmp7);
      }
      if (tmp10 != null) {
        let arr = items.push(tmp13);
      }
    }
    continue;
  }
  return items;
}
function parseRadialGradientCSSString(str) {
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp = ellipse;
  let tmp2 = c6;
  const obj = {};
  const merged = Object.assign(closure_7);
  const parts = str.split(/,(?![^(]*\))/);
  const items = [...parts];
  str = parts[0];
  const str2 = str.trim();
  const parts1 = str2.split(/\s+/);
  let flag = false;
  let flag2 = false;
  let flag3 = false;
  let tmp8 = ellipse;
  let tmp9 = c6;
  let tmp10 = obj;
  let flag4 = false;
  let flag5 = false;
  let flag6 = false;
  if (parts1.length > 0) {
    while (true) {
      let str3 = parts1.shift();
      let tmp16 = tmp5;
      let tmp19 = tmp;
      let tmp20 = tmp2;
      let flag7 = flag;
      let flag8 = flag2;
      let tmp21 = flag3;
      let tmp22 = tmp6;
      let tmp23 = tmp7;
      if (str3 == null) {
        tmp = tmp19;
        tmp2 = tmp20;
        flag = flag7;
        flag2 = flag8;
        flag3 = tmp21;
        tmp5 = tmp16;
        tmp6 = tmp22;
        tmp7 = tmp23;
        tmp8 = tmp19;
        tmp9 = tmp20;
        tmp10 = obj;
        flag4 = flag7;
        flag5 = flag8;
        flag6 = tmp21;
      } else {
        let str44 = str3.toLowerCase();
        let trimmed = str44.trim();
        let tmp48 = trimmed === "circle";
        if (!tmp48) {
          let tmp24;
          let tmp25;
          let flag9;
          let flag10;
          let flag11;
          let tmp26;
          let tmp27;
          let tmp28;
          if (trimmed !== "ellipse") {
            tmp24 = tmp;
            tmp25 = trimmed;
            flag9 = true;
            flag10 = flag2;
            flag11 = flag3;
            tmp26 = trimmed;
            tmp27 = tmp6;
            tmp28 = tmp7;
            if (trimmed !== "closest-corner") {
              tmp24 = tmp;
              tmp25 = trimmed;
              flag9 = true;
              flag10 = flag2;
              flag11 = flag3;
              tmp26 = trimmed;
              tmp27 = tmp6;
              tmp28 = tmp7;
              if (trimmed !== "farthest-corner") {
                tmp24 = tmp;
                tmp25 = trimmed;
                flag9 = true;
                flag10 = flag2;
                flag11 = flag3;
                tmp26 = trimmed;
                tmp27 = tmp6;
                tmp28 = tmp7;
                if (trimmed !== "closest-side") {
                  tmp24 = tmp;
                  tmp25 = trimmed;
                  flag9 = true;
                  flag10 = flag2;
                  flag11 = flag3;
                  tmp26 = trimmed;
                  tmp27 = tmp6;
                  tmp28 = tmp7;
                  if (trimmed !== "farthest-side") {
                    if (!trimmed.endsWith("px")) {
                      if (!trimmed.endsWith("%")) {
                        tmp24 = tmp;
                        tmp25 = tmp2;
                        flag9 = flag;
                        flag10 = flag2;
                        flag11 = flag3;
                        tmp26 = trimmed;
                        tmp27 = tmp6;
                        tmp28 = tmp7;
                        if (trimmed === "at") {
                          break;
                        }
                      }
                    }
                    let tmp42 = getPositionFromCSSValue(trimmed);
                    if (tmp42 == null) {
                      return null;
                    } else {
                      if (typeof tmp42 === "number") {
                        if (tmp42 < 0) {
                          return null;
                        }
                      }
                      let obj2 = { x: tmp42, y: tmp42 };
                      let str39 = parts1.shift();
                      tmp19 = tmp;
                      tmp20 = obj2;
                      flag7 = true;
                      flag8 = true;
                      tmp21 = flag3;
                      tmp16 = trimmed;
                      tmp22 = tmp42;
                      tmp23 = tmp7;
                      if (str39 != null) {
                        let str40 = str39.toLowerCase();
                        let trimmed1 = str40.trim();
                        if (trimmed1.endsWith("px")) {
                          let tmp44 = getPositionFromCSSValue(trimmed1);
                          if (tmp44 == null) {
                            return null;
                          } else {
                            if (typeof tmp44 === "number") {
                              if (tmp44 < 0) {
                                return null;
                              }
                            }
                            let obj3 = { x: tmp42, y: tmp44 };
                            tmp24 = tmp;
                            tmp25 = obj3;
                            flag9 = true;
                            flag10 = flag2;
                            flag11 = flag3;
                            tmp26 = trimmed1;
                            tmp27 = tmp42;
                            tmp28 = tmp44;
                          }
                        } else {
                          tmp24 = tmp;
                          tmp25 = obj2;
                          flag9 = true;
                          flag10 = true;
                          flag11 = flag3;
                          tmp26 = trimmed1;
                          tmp27 = tmp42;
                          tmp28 = tmp7;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          tmp19 = tmp24;
          tmp20 = tmp25;
          flag7 = flag9;
          flag8 = flag10;
          tmp21 = flag11;
          tmp16 = tmp26;
          tmp22 = tmp27;
          tmp23 = tmp28;
          tmp8 = tmp24;
          tmp9 = tmp25;
          tmp10 = obj;
          flag5 = flag10;
          flag6 = flag11;
          flag4 = flag9;
        }
        let str41 = "ellipse";
        if (tmp48) {
          str41 = "circle";
        }
        tmp24 = str41;
        tmp25 = tmp2;
        flag9 = true;
        flag10 = flag2;
        flag11 = true;
        tmp26 = trimmed;
        tmp27 = tmp6;
        tmp28 = tmp7;
      }
    }
    if (parts1.length === 0) {
      return null;
    } else {
      let tmp35;
      let str5;
      let str6;
      if (parts1.length === 1) {
        const str45 = parts1.shift();
        if (str45 == null) {
          return null;
        } else {
          const str46 = str45.toLowerCase();
          const trimmed2 = str46.trim();
          str5 = "50%";
          str6 = "0%";
          if (trimmed2 !== "left") {
            str5 = "50%";
            str6 = "50%";
            if (trimmed2 !== "center") {
              str5 = "50%";
              str6 = "100%";
              if (trimmed2 !== "right") {
                str5 = "0%";
                str6 = "50%";
                if (trimmed2 !== "top") {
                  str5 = "100%";
                  str6 = "50%";
                  if (trimmed2 !== "bottom") {
                    if (trimmed2.endsWith("px")) {
                      const tmp30 = getPositionFromCSSValue(trimmed2);
                      str5 = "50%";
                      str6 = tmp30;
                      if (tmp30 == null) {
                        return null;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (parts1.length === 2) {
        const str50 = parts1.shift();
        const str51 = parts1.shift();
        if (str50 != null) {
          if (str51 != null) {
            const str52 = str50.toLowerCase();
            const trimmed3 = str52.trim();
            const str53 = str51.toLowerCase();
            const trimmed4 = str53.trim();
            const items1 = ["left", "center", "right"];
            const items2 = ["top", "center", "bottom"];
            if (items1.includes(trimmed3)) {
              if (items2.includes(trimmed4)) {
                let str25 = "0%";
                let str27 = "0%";
                if (trimmed3 !== "left") {
                  let str28 = "100%";
                  if (trimmed3 === "center") {
                    str28 = "50%";
                  }
                  str27 = str28;
                }
                if (trimmed4 !== "top") {
                  let str31 = "100%";
                  if (trimmed4 === "center") {
                    str31 = "50%";
                  }
                  str25 = str31;
                }
                str5 = str25;
                str6 = str27;
              }
            }
            if (items2.includes(trimmed3)) {
              if (items1.includes(trimmed4)) {
                let str17 = "0%";
                let str19 = "0%";
                if (trimmed4 !== "left") {
                  let str20 = "100%";
                  if (trimmed4 === "center") {
                    str20 = "50%";
                  }
                  str19 = str20;
                }
                if (trimmed3 !== "top") {
                  let str23 = "100%";
                  if (trimmed3 === "center") {
                    str23 = "50%";
                  }
                  str17 = str23;
                }
                str5 = str17;
                str6 = str19;
              }
            }
            let str13 = "0%";
            if (trimmed3 !== "left") {
              str13 = "50%";
              if (trimmed3 !== "center") {
                str13 = "100%";
                if (trimmed3 !== "right") {
                  if (!trimmed3.endsWith("px")) {
                    if (!trimmed3.endsWith("%")) {
                      return null;
                    }
                  }
                  str13 = getPositionFromCSSValue(trimmed3);
                  if (str13 == null) {
                    return null;
                  }
                }
              }
            }
            str5 = "0%";
            str6 = str13;
            if (trimmed4 !== "top") {
              str5 = "50%";
              str6 = str13;
              if (trimmed4 !== "center") {
                str5 = "100%";
                str6 = str13;
                if (trimmed4 !== "bottom") {
                  if (!trimmed4.endsWith("px")) {
                    if (!trimmed4.endsWith("%")) {
                      return null;
                    }
                  }
                  str5 = getPositionFromCSSValue(trimmed4);
                  str6 = str13;
                  if (str5 == null) {
                    return null;
                  }
                }
              }
            }
          }
        }
        return null;
      }
      let tmp33 = str5;
      let tmp34 = str6;
      let tmp36;
      if (parts1.length === 4) {
        const str56 = parts1.shift();
        const str57 = parts1.shift();
        const str58 = parts1.shift();
        const str59 = parts1.shift();
        if (str56 != null) {
          if (str57 != null) {
            if (str58 != null) {
              if (str59 != null) {
                const str60 = str56.toLowerCase();
                const trimmed5 = str60.trim();
                const str61 = str57.toLowerCase();
                const trimmed6 = str61.trim();
                const str62 = str58.toLowerCase();
                const trimmed7 = str62.trim();
                const str63 = str59.toLowerCase();
                const trimmed8 = str63.trim();
                const tmp54 = getPositionFromCSSValue(trimmed6);
                const tmp55 = getPositionFromCSSValue(trimmed8);
                if (tmp54 != null) {
                  if (tmp55 != null) {
                    let tmp37 = str5;
                    let tmp38 = tmp54;
                    let tmp39;
                    let tmp40;
                    if (trimmed5 !== "left") {
                      tmp37 = str5;
                      tmp38 = str6;
                      tmp39 = tmp54;
                      if (trimmed5 !== "right") {
                        tmp37 = tmp54;
                        tmp38 = str6;
                        if (trimmed5 !== "top") {
                          tmp37 = str5;
                          tmp38 = str6;
                          tmp40 = tmp54;
                          if (trimmed5 !== "bottom") {
                            return null;
                          }
                        }
                      }
                    }
                    tmp33 = tmp37;
                    tmp34 = tmp55;
                    tmp35 = tmp39;
                    tmp36 = tmp40;
                    if (trimmed7 !== "left") {
                      tmp33 = tmp37;
                      tmp34 = tmp38;
                      tmp35 = tmp55;
                      tmp36 = tmp40;
                      if (trimmed7 !== "right") {
                        tmp33 = tmp55;
                        tmp34 = tmp38;
                        tmp35 = tmp39;
                        tmp36 = tmp40;
                        if (trimmed7 !== "top") {
                          tmp33 = tmp37;
                          tmp34 = tmp38;
                          tmp35 = tmp39;
                          tmp36 = tmp55;
                          if (trimmed7 !== "bottom") {
                            return null;
                          }
                        }
                      }
                    }
                  }
                }
                return null;
              }
            }
          }
        }
        return null;
      }
      if (tmp33 != null) {
        if (tmp34 != null) {
          tmp8 = tmp;
          tmp9 = tmp2;
          tmp10 = { top: tmp33, left: tmp34 };
          flag4 = true;
          flag5 = flag2;
          flag6 = flag3;
          const obj4 = { top: tmp33, left: tmp34 };
        }
      }
      if (tmp36 != null) {
        if (tmp35 != null) {
          tmp8 = tmp;
          tmp9 = tmp2;
          tmp10 = { bottom: tmp36, right: tmp35 };
          flag4 = true;
          flag5 = flag2;
          flag6 = flag3;
          const obj5 = { bottom: tmp36, right: tmp35 };
        }
      }
      if (tmp33 != null) {
        if (tmp35 != null) {
          tmp8 = tmp;
          tmp9 = tmp2;
          tmp10 = { top: tmp33, right: tmp35 };
          flag4 = true;
          flag5 = flag2;
          flag6 = flag3;
          const obj6 = { top: tmp33, right: tmp35 };
        }
      }
      if (tmp36 != null) {
        if (tmp34 != null) {
          tmp8 = tmp;
          tmp9 = tmp2;
          tmp10 = { bottom: tmp36, left: tmp34 };
          flag4 = true;
          flag5 = flag2;
          flag6 = flag3;
          const obj7 = { bottom: tmp36, left: tmp34 };
        }
      }
      return null;
    }
  }
  let tmp45 = tmp8;
  if (flag4) {
    items.shift();
    let str42 = tmp8;
    if (!flag6) {
      str42 = tmp8;
      if (flag5) {
        str42 = "circle";
      }
    }
    tmp45 = str42;
    if (flag5) {
      tmp45 = str42;
      if (flag6) {
        tmp45 = str42;
        if (str42 === "ellipse") {
          return null;
        }
      }
    }
  }
  const tmp47 = parseColorStopsCSSString(items);
  if (tmp47 == null) {
    return null;
  } else {
    return { type: "radial-gradient", shape: tmp45, size: tmp9, position: tmp10, colorStops: tmp47 };
  }
}
function parseLinearGradientCSSString(str) {
  const parts = str.split(",");
  let tmp = closure_4;
  str = parts[0];
  const str2 = str.trim();
  const formatted = str2.toLowerCase();
  if (regex2.test(formatted)) {
    const tmp9 = getAngleInDegrees(formatted);
    if (tmp9 != null) {
      const obj = { type: "angle", value: tmp9 };
      parts.shift();
      tmp = obj;
    } else {
      return null;
    }
  } else if (regex.test(formatted)) {
    const tmp5 = getDirectionForKeyword(formatted);
    if (tmp5 != null) {
      parts.shift();
      tmp = tmp5;
    } else {
      return null;
    }
  }
  const tmp12 = parseColorStopsCSSString(parts);
  if (tmp12 == null) {
    return null;
  } else {
    return { type: "linear-gradient", direction: tmp, colorStops: tmp12 };
  }
}
function parseColorStopsCSSString(items) {
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  items = [];
  const str = items.join(",");
  const parts = str.split(/,(?![^(]*\))/);
  let tmp = null;
  let num = 0;
  if (0 < parts.length) {
    const str2 = parts[num];
    const str3 = str2.trim();
    const str4 = str3.toLowerCase();
    const match = str4.match(/\S+\([^)]*\)|\S+/g);
    while (match != null) {
      let tmp23;
      let tmp24;
      let tmp25;
      let tmp26;
      let tmp27;
      let tmp28;
      let tmp21;
      if (match.length === 3) {
        let first = match[0];
        let tmp39 = getPositionFromCSSValue(match[1]);
        let tmp40 = getPositionFromCSSValue(match[2]);
        let tmp42 = closure_1(first);
        if (tmp42 == null) {
          return null;
        } else {
          if (tmp39 != null) {
            if (tmp40 != null) {
              let obj2 = { color: tmp42, position: tmp39 };
              let arr = items.push(obj2);
              let obj3 = { color: tmp42, position: tmp40 };
              let arr2 = items.push(obj3);
              tmp23 = tmp39;
              tmp24 = tmp40;
              tmp25 = tmp42;
              tmp26 = tmp5;
              tmp27 = tmp6;
              tmp28 = tmp7;
              tmp21 = tmp8;
            }
          }
          return null;
        }
      } else if (match.length === 2) {
        let first1 = match[0];
        let tmp33 = getPositionFromCSSValue(match[1]);
        let tmp35 = closure_1(first1);
        if (tmp35 == null) {
          return null;
        } else if (tmp33 == null) {
          return null;
        } else {
          let obj4 = { color: tmp35, position: tmp33 };
          let arr3 = items.push(obj4);
          tmp23 = tmp2;
          tmp24 = tmp3;
          tmp25 = tmp4;
          tmp26 = tmp33;
          tmp27 = tmp35;
          tmp28 = tmp7;
          tmp21 = tmp8;
        }
      } else if (match.length === 1) {
        let tmp19 = getPositionFromCSSValue(match[0]);
        if (tmp19 != null) {
          if (tmp != null) {
            return null;
          }
          if (num !== parts.length - 1) {
            if (num !== 0) {
              let obj5 = { color: null, position: tmp19 };
              let arr8 = items.push(obj5);
              tmp23 = tmp2;
              tmp24 = tmp3;
              tmp25 = tmp4;
              tmp26 = tmp5;
              tmp27 = tmp6;
              tmp28 = tmp19;
              tmp21 = tmp8;
            }
          }
        } else {
          tmp21 = closure_1(match[0]);
          if (tmp21 == null) {
            return null;
          } else {
            let obj = { color: tmp21, position: null };
            let arr9 = items.push(obj);
            tmp23 = tmp2;
            tmp24 = tmp3;
            tmp25 = tmp4;
            tmp26 = tmp5;
            tmp27 = tmp6;
            tmp28 = tmp19;
          }
        }
      } else {
        return null;
      }
      num = num + 1;
      tmp2 = tmp23;
      tmp3 = tmp24;
      tmp4 = tmp25;
      tmp5 = tmp26;
      tmp6 = tmp27;
      tmp7 = tmp28;
      tmp8 = tmp21;
      tmp = match;
    }
    return null;
  }
  return items;
}
function getDirectionForKeyword(formatted) {
  if (formatted == null) {
    return null;
  } else {
    const str10 = formatted.replace(/\s+/g, " ");
    formatted = str10.toLowerCase();
    if ("to top" === formatted) {
      return { type: "angle", value: 0 };
    } else if ("to right" === formatted) {
      return { type: "angle", value: 90 };
    } else if ("to bottom" === formatted) {
      return { type: "angle", value: 180 };
    } else if ("to left" === formatted) {
      return { type: "angle", value: 270 };
    } else {
      if ("to top right" !== formatted) {
        if ("to right top" !== formatted) {
          if ("to bottom right" !== formatted) {
            if ("to right bottom" !== formatted) {
              if ("to top left" !== formatted) {
                if ("to left top" !== formatted) {
                  if ("to bottom left" !== formatted) {
                    if ("to left bottom" !== formatted) {
                      return null;
                    }
                  }
                  return { type: "keyword", value: "to bottom left" };
                }
              }
              return { type: "keyword", value: "to top left" };
            }
          }
          return { type: "keyword", value: "to bottom right" };
        }
      }
      return { type: "keyword", value: "to top right" };
    }
  }
}
function getAngleInDegrees(formatted) {
  if (formatted == null) {
    return null;
  } else {
    const match = formatted.match(closure_3);
    if (match) {
      const defaultResult = _slicedToArray.default(match, 3);
      const _parseFloat = parseFloat;
      const parsed = parseFloat(defaultResult[1]);
      if ("deg" === defaultResult[2]) {
        return parsed;
      } else if ("grad" === defaultResult[2]) {
        return parsed * 0.9;
      } else if ("rad" === defaultResult[2]) {
        const _Math = Math;
        return parsed * 180 / Math.PI;
      } else if ("turn" === defaultResult[2]) {
        return parsed * 360;
      } else {
        return null;
      }
    } else {
      return null;
    }
  }
}
function getPositionFromCSSValue(match) {
  if (match.endsWith("px")) {
    const _parseFloat = parseFloat;
    return parseFloat(match);
  } else if (match.endsWith("%")) {
    return match;
  }
}
function splitGradients(arg0) {
  const items = [];
  let str = "";
  let num = 0;
  let num2 = 0;
  let str2 = "";
  if (0 < arg0.length) {
    while (true) {
      let sum;
      let tmp = arg0[num2];
      if (tmp === "(") {
        sum = num + 1;
      } else if (tmp === ")") {
        sum = num - 1;
      } else {
        sum = num;
        if (tmp === ",") {
          let str3;
          let tmp7;
          sum = num;
          if (num === 0) {
            let arr = items.push(``.trim());
            str3 = "";
            tmp7 = num;
          }
          num2 = num2 + 1;
          str = str3;
          num = tmp7;
          str2 = str3;
          if (num2 >= arg0.length) {
            break;
          }
        }
      }
      str3 = str + tmp;
      tmp7 = sum;
    }
  }
  if (str2.trim() !== "") {
    items.push(str2.trim());
  }
  return items;
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj2 = { default: _slicedToArray };
  tmp4 = obj2;
} else {
  tmp4 = _slicedToArray;
}
_slicedToArray = tmp4;
let closure_1 = _mod88.default;
const re2 = /^to\s+(?:top|bottom|left|right)(?:\s+(?:top|bottom|left|right))?/i;
const re3 = /^([+-]?\d*\.?\d+)(deg|grad|rad|turn)$/i;
let closure_4 = { type: "angle", value: 180 };
const ellipse = "ellipse";
let c6 = "farthest-corner";
let closure_7 = { top: "50%", left: "50%" };

export default processBackgroundImage;
