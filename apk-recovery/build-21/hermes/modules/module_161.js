// Module ID: 161
// Function ID: 2012
// Dependencies: []

// Module 161
function deepDiffer(name, name2) {
  let tmp;
  let num = -1;
  let num2 = -1;
  if (arguments.length > 2) {
    num2 = num;
    if (arguments[2] !== undefined) {
      num2 = arguments[2];
    }
  }
  if (arguments.length > 3) {
    tmp = arguments[3];
  }
  let tmp3 = num2;
  if (typeof num2 === "number") {
    tmp3 = tmp;
  }
  if (typeof num2 === "number") {
    num = num2;
  }
  if (num === 0) {
    return true;
  } else if (name === name2) {
    return false;
  } else {
    if (typeof name === "function") {
      if (typeof name2 === "function") {
        let flag8;
        if (tmp3 != null) {
          flag8 = tmp3.unsafelyIgnoreFunctions;
        }
        if (flag8 == null) {
          flag8 = true;
          if (closure_0) {
            flag8 = true;
            if (closure_0.onDifferentFunctionsIgnored) {
              if (!tmp3) {
                const result = closure_0.onDifferentFunctionsIgnored(name.name, name2.name);
                flag8 = true;
              } else {
                flag8 = true;
              }
            }
          }
        }
        return !flag8;
      }
    }
    if (typeof name === "object") {
      if (name !== null) {
        if (typeof name2 === "object") {
          if (name2 !== null) {
            if (name.constructor !== name2.constructor) {
              return true;
            } else {
              const _Array = Array;
              if (Array.isArray(name)) {
                if (name2.length !== name.length) {
                  return true;
                } else {
                  let num5 = 0;
                  if (0 < name.length) {
                    while (!deepDiffer(name[num5], name2[num5], num - 1, tmp3)) {
                      num5 = num5 + 1;
                    }
                    return true;
                  }
                }
              } else {
                for (const key10024 in name) {
                  if (!deepDiffer(name[key10024], name2[key10024], num - 1, tmp3)) {
                    continue;
                  } else {
                    let flag = true;
                    return true;
                  }
                }
                for (const key10028 in name2) {
                  if (name[key10028] !== undefined) {
                    continue;
                  } else if (name2[key10028] === undefined) {
                    continue;
                  } else {
                    let flag2 = true;
                    return true;
                  }
                  continue;
                }
              }
              return false;
            }
          }
        }
        return true;
      }
    }
    return name !== name2;
  }
}
deepDiffer.unstable_setLogListeners = function unstable_setLogListeners(arg0) {
  let closure_0 = arg0;
};

export default deepDiffer;
