// Module ID: 40
// Function ID: 1043
// Name: _iterableToArrayLimit
// Dependencies: []

// Module 40 (_iterableToArrayLimit)

export default function _iterableToArrayLimit(iterable, arg1) {
  let tmp2 = null;
  if (null != iterable) {
    const _Symbol = Symbol;
    let prop = "undefined" !== typeof Symbol;
    if (prop) {
      const _Symbol2 = Symbol;
      prop = iterable[Symbol.iterator];
    }
    if (!prop) {
      prop = iterable[Symbol.iterator];
    }
    tmp2 = prop;
  }
  let obj = tmp2;
  if (null != tmp2) {
    const items = [];
    let flag = true;
    try {
      const iter = obj.call(iterable);
      obj = iter;
      const next = iter.next;
      if (0 === arg1) {
        const _Object = Object;
        if (Object(obj) !== obj) {
          try {
            const tmp21 = flag;
            if (!tmp21) {
              if (null != obj.return) {
                const returnResult = obj.return();
                const _Object2 = Object;
                if (Object(returnResult) !== returnResult) {
                  if (false) {
                    throw tmp;
                  }
                }
              }
            }
            if (false) {
              throw tmp;
            }
          } catch (tmp29) {
            if (false) {
              throw tmp;
            } else {
              throw tmp29;
            }
          }
        } else {
          flag = false;
        }
      } else {
        flag = next.call(obj).done;
        const iter4 = next.call(obj);
        if (!flag) {
          items.push(iter5.value);
          if (items.length !== arg1) {
            const iter2 = next.call(obj);
            const done = iter2.done;
            flag = done;
            while (!done) {
              let arr3 = items.push(iter3.value);
              if (items.length !== arg1) {
                continue;
              } else {
                break;
              }
              break;
            }
          }
        }
      }
      try {
        const tmp32 = flag;
        if (!tmp32) {
          if (null != obj.return) {
            const returnResult1 = obj.return();
            const _Object3 = Object;
            if (Object(returnResult1) !== returnResult1) {
              if (false) {
                throw tmp;
              }
            }
          }
        }
        if (false) {
          throw tmp;
        } else {
          return items;
        }
      } catch (tmp41) {
        if (false) {
          throw tmp;
        } else {
          throw tmp41;
        }
      }
    } catch (tmp44) {
      try {
        if (!flag) {
          if (null != obj.return) {
            const returnResult2 = obj.return();
            const _Object4 = Object;
            if (Object(returnResult2) !== returnResult2) {
              if (false) {
                throw tmp;
              }
            }
          }
        }
        if (false) {
          throw tmp;
        } else {
          throw tmp44;
        }
      } catch (tmp53) {
        if (false) {
          throw tmp;
        } else {
          throw tmp53;
        }
      }
    }
  }
};
