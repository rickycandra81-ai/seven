// Module ID: 800
// Function ID: 8969
// Name: transformsArrayToProps
// Dependencies: [801, 802, 803]
// Exports: extractTransformSvgView

// Module 800 (transformsArrayToProps)
import reset from "reset" /* 801 */;
import module_802 from "module_802" /* 802 */;
import module_803 from "module_803" /* 803 */;

function appendTransformProps(arg0) {
  let originX;
  let originY;
  ({ originX, originY } = arg0);
  reset.appendTransform(arg0.x + originX, arg0.y + originY, arg0.scaleX, arg0.scaleY, arg0.rotation, arg0.skewX, arg0.skewY, originX, originY);
}
function universal2axis(origin, originX, originY, arg3) {
  let num = origin;
  let num2 = origin;
  if (typeof origin !== "number") {
    if (typeof origin === "string") {
      const parts = origin.split(/\s*,\s*/);
      if (parts.length === 2) {
        num = +parts[0];
        num2 = +parts[1];
      } else if (parts.length === 1) {
        num = +parts[0];
        num2 = num;
      }
    } else {
      const _Array = Array;
      if (Array.isArray(origin)) {
        if (origin.length === 2) {
          num = +origin[0];
          num2 = +origin[1];
        } else if (origin.length === 1) {
          num = +origin[0];
          num2 = num;
        }
      }
    }
  }
  if (!isNaN(+originX)) {
    num = tmp3;
  }
  if (!isNaN(+originY)) {
    num2 = tmp4;
  }
  if (!num) {
    num = arg3;
  }
  if (!num) {
    num = 0;
  }
  const items = [num, ];
  if (!num2) {
    num2 = arg3;
  }
  if (!num2) {
    num2 = 0;
  }
  items[1] = num2;
  return items;
}
function transformsArrayToProps(arr) {
  const obj = {};
  if (arr != null) {
    const item = arr.forEach((item) => {
      const keys = Object.keys(item);
      if (keys.length !== 1) {
        const _console = console;
        console.error("You must specify exactly one property per transform object.");
      }
      const first = keys[0];
      obj[first] = item[first];
    });
  }
  return obj;
}
function props2transform(transform) {
  let num6;
  let origin;
  let originX;
  let originY;
  let rotation;
  let scale;
  let scaleX;
  let scaleY;
  let skew;
  let skewX;
  let skewY;
  let translate;
  let translateX;
  let translateY;
  let x;
  let y;
  const tmp = transform;
  if (tmp) {
    ({ rotation, translate, translateX, translateY, origin, originX, originY, scale, scaleX, scaleY, skew, skewX, skewY, x, y } = transform);
    if (rotation == null) {
      if (translate == null) {
        if (translateX == null) {
          if (translateY == null) {
            if (origin == null) {
              if (originX == null) {
                if (originY == null) {
                  if (scale == null) {
                    if (scaleX == null) {
                      if (scaleY == null) {
                        if (skew == null) {
                          if (skewX == null) {
                            if (skewY == null) {
                              if (x == null) {
                                if (y == null) {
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
              }
            }
          }
        }
      }
    }
    const _Array = Array;
    if (Array.isArray(x)) {
      const _console = console;
      console.warn("Passing SvgLengthList to x or y attribute where SvgLength expected");
    } else {
      const _Array2 = Array;
    }
    const tmp6 = universal2axis;
    if (!translateX) {
      const _Array3 = Array;
      let first = x;
      if (Array.isArray(x)) {
        first = x[0];
      }
      translateX = first;
    }
    if (!translateY) {
      const _Array4 = Array;
      let first1 = y;
      if (Array.isArray(y)) {
        first1 = y[0];
      }
      translateY = first1;
    }
    const tmp6Result = tmp6(translate, translateX, translateY);
    const tmp11 = universal2axis(origin, originX, originY);
    const obj = { rotation: num6 };
    num6 = 0;
    const tmp15 = universal2axis(scale, scaleX, scaleY, 1);
    const tmp16 = universal2axis(skew, skewX, skewY);
    if (rotation != null) {
      num6 = +rotation || 0;
    }
    [obj.originX, obj.originY] = tmp11;
    [obj.scaleX, obj.scaleY] = tmp15;
    [obj.skewX, obj.skewY] = tmp16;
    [obj.x, obj.y] = tmp6Result;
    return obj;
  } else {
    return null;
  }
}
function transformToMatrix(arg0, arr) {
  if (!arg0) {
    const tmp = arr;
    if (!tmp) {
      return null;
    }
  }
  reset.reset();
  if (arg0) {
    appendTransformProps(arg0);
  }
  const tmp6 = arr;
  if (tmp6) {
    const _Array = Array;
    if (Array.isArray(arr)) {
      if (typeof arr[0] === "number") {
        reset.append(arr[0], arr[1], arr[2], arr[3], arr[4], arr[5]);
      } else {
        const tmp25 = props2transform(transformsArrayToProps(arr));
        if (tmp25) {
          appendTransformProps(tmp25);
        }
      }
    } else if (typeof arr === "string") {
      try {
        const parsed = module_802.parse(arr);
        reset.append(parsed[0], parsed[3], parsed[1], parsed[4], parsed[2], parsed[5]);
      } catch (tmp20) {
        const _console = console;
        console.error(tmp20);
      }
    } else {
      const tmp12 = props2transform(arr);
      if (tmp12) {
        appendTransformProps(tmp12);
      }
    }
  }
  return reset.toArray();
}
function extractTransform(transform) {
  if (Array.isArray(transform)) {
    if (typeof transform[0] === "number") {
      return transform;
    }
  }
  if (typeof transform === "string") {
    try {
      const parsed = module_802.parse(transform);
      const items = [parsed[0], parsed[3], parsed[1], parsed[4], parsed[2], parsed[5]];
      return items;
    } catch (tmp11) {
      const _console = console;
      console.error(tmp11);
      return reset.identity;
    }
  } else {
    transform = undefined;
    const tmp3 = transformToMatrix;
    const tmp5 = props2transform(transform);
    if (transform != null) {
      transform = transform.transform;
    }
    return tmp3(tmp5, transform);
  }
}

export default extractTransform;
export { transformsArrayToProps };
export { props2transform };
export { transformToMatrix };
export function extractTransformSvgView(defaultResult) {
  if (typeof defaultResult.transform === "string") {
    return module_803.parse(defaultResult.transform);
  } else {
    return defaultResult.transform;
  }
}
