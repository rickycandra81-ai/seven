// Module ID: 598
// Function ID: 7122
// Name: P
// Dependencies: [38, 599, 600, 593, 601, 618]
// Exports: bestLine, bodyView, busyOther, canLevelUp, clampIdx, clampLevel, clearDay, curIdx, dedupeProg, e1rmLine, getLoad, heavyCount, holdStats, isHeavyBlocked, kgChart, kgKeys, lastLine, learnOrder, lockFocusIndex, migrateLoads, nextFours, nextOpenDay, nextPending, pace, repsVal, rowName, setsTotal, stepIdx, substitutions, suggestion, viewOnly, volBars, weekStartOf

// Module 598 (P)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import module_599_mod from "module_599" /* 599 */;
import module_600 from "module_600" /* 600 */;
import module_593 from "module_593" /* 593 */;
import module_601 from "module_601" /* 601 */;
import module_618 from "module_618" /* 618 */;

let tmp10;
class P {
  constructor(arg0, arg1) {
    return arg0.prog[arg1] || {};
  }
}
function isMain(day, idx) {
  let tmp3 = !(!module_593.DAYS[day - 1].exs[idx]) && !tmp.k;
  if (tmp3) {
    tmp3 = tmp.g !== "LEGS";
  }
  if (tmp3) {
    tmp3 = tmp.g !== "CORE";
  }
  if (tmp3) {
    tmp3 = tmp.g !== "BICEP";
  }
  if (tmp3) {
    tmp3 = tmp.g !== "TRICEP";
  }
  if (tmp3) {
    tmp3 = tmp.n !== "Pull up";
  }
  return tmp3;
}
function eligibleHeavy(day, idx) {
  if (isMain(day, idx)) {
    return !tmp2 || module_593.DAYS[day - 1].exs[idx].g === tmp2;
  } else {
    return false;
  }
}
function defaultFours(day) {
  let closure_0 = day;
  const items = [];
  const exs = module_593.DAYS[day - 1].exs;
  const item = exs.forEach((h, index) => {
    if (h.h) {
      if (eligibleHeavy(closure_0, index)) {
        items.push(index);
      }
    }
  });
  return items;
}
function autoHeavy(day) {
  return day >= 5;
}
function fours(state, day) {
  let closure_0 = day;
  if (autoHeavy(day)) {
    const items = [];
    const exs = module_593.DAYS[day - 1].exs;
    const item = exs.forEach((item, index) => {
      if (eligibleHeavy(closure_0, index)) {
        items.push(index);
      }
    });
    return items.slice(0, 2);
  } else {
    let arr = state.fours && state.fours[day];
    if (!arr) {
      arr = defaultFours(day);
    }
    return arr.filter((item) => eligibleHeavy(closure_0, item));
  }
}
function setsFor(state, day, idx) {
  let num = 3;
  if (isMain(day, idx)) {
    num = 3;
    const arr = fours(state, day);
    if (arr.indexOf(idx) !== -1) {
      num = 4;
    }
  }
  return num;
}
function loadKey(defaultResult) {
  return module_593.CANON(defaultResult);
}
function takenElsewhere(prog, defaultResult, defaultResult2) {
  let closure_0 = prog;
  let closure_1 = defaultResult;
  let closure_2 = defaultResult2;
  const obj = {};
  const exs = obj.DAYS[defaultResult - 1].exs;
  const item = exs.forEach((item, index) => {
    if (index !== closure_2) {
      if (item.k !== "hold") {
        const CANON = obj.CANON;
        obj[CANON(closure_1_18(closure_0, id(closure_1, index)).sub || item.n)] = 1;
        closure_1_18(closure_0, id(closure_1, index)).sub || item.n;
      }
    }
  });
  return obj;
}
function ranked(state, day, idx, defaultResult) {
  let items;
  const g = items.LIB[defaultResult].g;
  const tmp = takenElsewhere(state, day, idx);
  let closure_0 = tmp;
  const CANONResult = items.CANON(defaultResult);
  module_599 = CANONResult;
  const tmp3 = items.POOL[g] || {};
  let closure_2 = tmp3;
  if (tmp[CANONResult]) {
    items = [];
  } else {
    let obj = { n: defaultResult, p: items.LIB[defaultResult].p, base: true };
    items = [obj];
  }
  const keys = Object.keys(tmp3);
  const item = keys.forEach((item) => {
    if (item !== closure_1) {
      if (!closure_0[item]) {
        const obj = { n: item, p: closure_2[item] };
        items.push(obj);
      }
    }
  });
  return items.sort((p, p2) => p2.p - p.p);
}
function doneOf(state, day, idx) {
  const tmp = P(state, id(day, idx)).sets || 0;
  return tmp >= setsFor(state, day, idx);
}
function countDone(state, day) {
  let num = 0;
  let num2 = 0;
  let num3 = 0;
  if (0 < module_593.DAYS[day - 1].exs.length) {
    do {
      let sum = num2;
      if (doneOf(state, day, num3)) {
        sum = num2 + 1;
      }
      num3 = num3 + 1;
      num2 = sum;
      num = sum;
    } while (num3 < module_593.DAYS[day - 1].exs.length);
  }
  return num;
}
function rowOrder(state, day) {
  const arr = (state.order || {})[day];
  if (arr) {
    if (arr.length === module_593.DAYS[day - 1].exs.length) {
      const substr = arr.slice();
      const sorted = substr.sort((arg0, arg1) => arg0 - arg1);
      if (sorted.every((item, index) => item === index)) {
        return arr;
      }
    }
  }
  return Array.from({ length: module_593.DAYS[day - 1].exs.length }, (arg0, arg1) => arg1);
}
function midIdx(state, day) {
  let num = 0;
  if (0 < module_593.DAYS[day - 1].exs.length) {
    while (true) {
      let num2 = P(state, id(day, num)).sets;
      if (!num2) {
        num2 = 0;
      }
      if (num2 > 0) {
        if (num2 < setsFor(state, day, num)) {
          break;
        }
      }
      num = num + 1;
    }
    return num;
  }
  return -1;
}
function lv(state, L) {
  let skillLv = state.skillLv;
  const _Math = Math;
  if (!skillLv) {
    skillLv = {};
  }
  const tmp = skillLv[L] || 0;
  return min(tmp, module_601.SK[L].steps.length - 1);
}
function fitLoad(item, result) {
  let num = 0.5;
  if (!module_593.isFreeWeight(item)) {
    num = c11;
  }
  const bound = Math.max(0, Math.round(result / num) * num);
  const tmp2 = module_593.MAX_KG[module_593.CANON(undefined, item)];
  let bound1 = bound;
  if (tmp2 !== undefined) {
    const _Math = Math;
    bound1 = Math.min(tmp2, bound);
  }
  return bound1;
}
function stepLoad(CANONResult, kg, arg2) {
  if (module_593.isFreeWeight(CANONResult)) {
    return fitLoad(CANONResult, kg + arg2);
  } else {
    let sum;
    const tmp2 = fitLoad;
    if (arg2 > 0) {
      const _Math2 = Math;
      sum = Math.floor(kg / tmp + 0.000000001) * tmp + tmp;
    } else {
      const _Math = Math;
      sum = Math.ceil(kg / tmp - 0.000000001) * tmp - tmp;
    }
    return tmp2(CANONResult, sum);
  }
}
function whenLabel(arg0) {
  const date = new Date(arg0);
  String(date.getHours());
  const text = `${obj2.padStart(2, "0")}:`;
  String(date.getMinutes());
  const text1 = `${obj2.padStart(2, "0")}:${obj3.padStart(2, "0")}`;
  const date1 = new Date();
  const setHoursResult = date1.setHours(0, 0, 0, 0);
  const date2 = new Date(arg0);
  const roundResult = round((setHoursResult - date2.setHours(0, 0, 0, 0)) / 86400000);
  let str = "TODAY";
  if (roundResult > 0) {
    let str2 = "YESTERDAY";
    if (roundResult !== 1) {
      str2 = `${tmp4} DAYS AGO`;
    }
    str = str2;
  }
  return str + " " + text1;
}
function bestMovesFor(arg0) {
  let constants;
  let closure_0 = arg0;
  let items = [];
  let keys = Object.keys(module_593.POOL);
  const item = keys.forEach((item) => {
    closure_0 = item;
    const keys = Object.keys(constants.POOL[item]);
    return keys.forEach((item) => {
      const breakdownForResult = module_600.breakdownFor(item, closure_0);
      const found = breakdownForResult.filter((item) => {
        const first = closure_0.default(item, 1)[0];
        return (items.MUS_REGION[first] || first) === closure_0;
      });
      const reduced = found.reduce((acc, item) => acc + closure_0.default(item, 2)[1], 0);
      if (reduced > 0) {
        items = [item, reduced + constants.POOL[closure_0][item] / 1000];
        closure_1_1.push(items);
      }
    });
  });
  const sorted = items.sort((arg0, arg1) => arg1[1] - arg0[1]);
  const set = new Set(sorted.map((item) => closure_0.default(item, 1)[0]));
  const fromResult = from(set);
  return fromResult.slice(0, 3);
}
function weeklyMuscles(hist) {
  let closure_0 = hist;
  const constants = Date.now() - 604800000;
  const obj = {};
  function add(arg0, arg1) {
    let num = obj[tmp];
    const tmp2 = obj;
    if (!num) {
      num = 0;
    }
    tmp2[constants.MUS_REGION[arg0] || arg0] = num + arg1;
  }
  const arr = hist.hist || [];
  let item = arr.forEach((item) => {
    if (item.t >= closure_1) {
      if (item.mus) {
        const _Object = Object;
        const keys = Object.keys(item.mus);
        item = keys.forEach((item) => {
          add(item, item.mus[item]);
        });
      }
    }
  });
  const day = hist.day;
  let tmp2 = hist.doneDays || {};
  if (!tmp2[day]) {
    let num = 1;
    const exs = add.DAYS[day - 1].exs;
    const item1 = exs.forEach((item, index) => {
      const tmp = closure_1_18(closure_0, id(day, index));
      closure_0 = tmp.sets || 0;
      const tmp2 = tmp.sets || 0;
      if (closure_0) {
        let n = tmp.sub;
        const breakdownFor = obj.breakdownFor;
        if (!n) {
          n = item.n;
        }
        const breakdownForResult = breakdownFor(n, item.g);
        item = breakdownForResult.forEach((item) => {
          const defaultResult = hist.default(item, 2);
          add(defaultResult[0], hist * defaultResult[1] / 100);
        });
      }
    });
  }
  return obj;
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  tmp10 = { default: _slicedToArray };
  const obj8 = { default: _slicedToArray };
} else {
  tmp10 = _slicedToArray;
}
_slicedToArray = tmp10;
let module_599 = module_599_mod;
function id(day, idx) {
  return "" + day + "-" + idx;
}
let closure_7 = { 5: "SHOULDER", 6: "BACK", 7: "CHEST" };
function E1RM(load, repsValResult) {
  let rounded = load;
  if (repsValResult > 1) {
    const _Math = Math;
    rounded = Math.round(load * (1 + repsValResult / 30));
  }
  return rounded;
}
function posOf(state, day, midIdxResult) {
  const arr = rowOrder(state, day);
  return arr.indexOf(midIdxResult);
}
function clampReps(arg0) {
  return Math.max(1, Math.min(50, arg0));
}
let c11 = 5;
function loadStep(CANONResult) {
  let num = 1;
  if (!module_593.isFreeWeight(CANONResult)) {
    num = c11;
  }
  return num;
}
function conv(arg0, arg1) {
  let result = arg0;
  if (arg1 !== "kg") {
    const _Math = Math;
    result = Math.round(arg0 * 2.20462 * 10) / 10;
  }
  return result;
}
function fmt(bound) {
  const text = `${Math.floor(bound / 60)}:`;
  const StringResult = String(bound % 60);
  return `${Math.floor(bound / 60)}:` + StringResult.padStart(2, "0");
}
let c15 = 300;
let c16 = 100;
let closure_17 = { Chest: "Chest", Obliques: "Abs \u00B7 sides of the waist", "Rectus Abdominis": "Abs \u00B7 six-pack", Biceps: "Arm \u00B7 front of the upper arm", Triceps: "Arm \u00B7 back of the upper arm", Forearms: "Arm \u00B7 forearm", Traps: "Back \u00B7 upper back and neck", Lats: "Back \u00B7 sides, under the armpits", Rhomboids: "Back \u00B7 between the shoulder blades", Erectors: "Back \u00B7 lower back, along the spine", "Front Delts": "Shoulder \u00B7 front", "Side Delts": "Shoulder \u00B7 side", "Rear Delts": "Shoulder \u00B7 back", Quads: "Leg \u00B7 front of the thigh", Hamstrings: "Leg \u00B7 back of the thigh", Adductors: "Leg \u00B7 inner thigh", "Hip Flexors": "Hip \u00B7 front", Glutes: "Glutes \u00B7 seat", "Glute Medius": "Glutes \u00B7 side of the hip", Calves: "Leg \u00B7 calf" };

export { id };
export { P };
export { isMain };
export { eligibleHeavy };
export { defaultFours };
export { autoHeavy };
export { fours };
export function heavyCount(day) {
  let closure_0 = day;
  let c1 = 0;
  const exs = module_593.DAYS[day - 1].exs;
  const item = exs.forEach((item, index) => {
    if (isMain(closure_0, index)) {
      closure_1 = closure_1 + 1;
    }
  });
  return c1;
}
export { setsFor };
export function nextFours(fours, day, idx, arg3) {
  let closure_0 = idx;
  const arr = fours(fours, day);
  const tmp = arg3;
  if (tmp) {
    if (arr.indexOf(idx) === -1) {
      if (eligibleHeavy(day, idx)) {
        if (arr.length < 2) {
          const items = [idx];
          return arr.concat(items);
        }
      }
    }
    return arr;
  } else {
    return arr.filter((item) => item !== closure_0);
  }
}
export function isHeavyBlocked(state, day, idx) {
  if (setsFor(state, day, idx) === 4) {
    return false;
  } else {
    return fours(state, day).length >= 2;
  }
}
export { loadKey };
export function getLoad(state, defaultResult) {
  let num = 0;
  if (arguments.length > 2) {
    num = 0;
    if (arguments[2] !== undefined) {
      num = arguments[2];
    }
  }
  let tmp = state.loads[loadKey(undefined, defaultResult)];
  if (tmp === undefined) {
    tmp = num;
  }
  return tmp;
}
export function migrateLoads(loads) {
  let constants;
  const obj = {};
  const keys = Object.keys(loads);
  const item = keys.forEach((item) => {
    const match = item.match(/^\d+\|(.+)$/);
    let tmp2 = item;
    const CANON = constants.CANON;
    if (match) {
      tmp2 = match[1];
    }
    const CANONResult = CANON(tmp2);
    if (obj[CANONResult] === undefined) {
      obj[CANONResult] = loads[item];
    }
  });
  return obj;
}
export { takenElsewhere };
export { ranked };
export { doneOf };
export { countDone };
export { E1RM };
export function dedupeProg(prog) {
  const DAYS = module_593.DAYS;
  let item = DAYS.forEach((exs, index) => {
    let obj = exs;
    let closure_1 = index + 1;
    function eff(arg0) {
      const CANON = module_593.CANON;
      const n = closure_2_18(obj, id(closure_1, arg0)).sub || obj.exs[arg0].n;
      return CANON(n);
    }
    exs = exs.exs;
    const item = exs.forEach((item, index) => {
      let tmp = index;
      if (!item.k) {
        const exs = index.exs;
        const findIndexResult = exs.findIndex((item, index) => {
          let tmp = index !== closure_0 && !item.k;
          if (tmp) {
            const tmp4 = eff(index);
            tmp = tmp4 === eff(closure_0);
          }
          return tmp;
        });
        if (findIndexResult >= 0) {
          const items = [tmp, findIndexResult];
          const found = items.filter((item) => {
            const tmp = closure_3_18(obj, id(found1, item)).sets || 0;
            return !tmp;
          });
          if (found.length) {
            let found1 = found.find((item) => closure_3_18(obj, id(found1, item)).sub);
            if (found1 == null) {
              found1 = found[0];
            }
            if (found1 === tmp) {
              tmp = findIndexResult;
            }
            eff = tmp;
            const arr = ranked(obj, found1, found1, index.exs[found1].n);
            function muscle(item) {
              return module_600.breakdownFor(item, index.exs[found1].g)[0][0];
            }
            let found2 = arr.find((item) => {
              const CANONResult = module_593.CANON(item.n);
              return CANONResult === module_593.CANON(index.exs[closure_2].n);
            });
            if (found2 == null) {
              found2 = arr.find((item) => {
                const tmp = muscle(item.n);
                return tmp === muscle(index.exs[found1].n);
              });
            }
            if (found2 == null) {
              found2 = arr[0];
            }
            if (found2) {
              let n = null;
              if (!found2.base) {
                n = found2.n;
              }
              obj = {};
              const merged = Object.assign(obj);
              const obj2 = {};
              const merged1 = Object.assign(obj.prog);
              const obj3 = {};
              const tmp21 = id(found1, found1);
              const merged2 = Object.assign(closure_2_18(obj, id(found1, found1)));
              obj3["sub"] = n;
              obj2[tmp21] = obj3;
              obj["prog"] = obj2;
            }
          }
        }
      }
    });
  });
  return prog.prog;
}
export { rowOrder };
export { posOf };
export function learnOrder(state, day) {
  let at;
  let closure_0 = state;
  let closure_1 = day;
  const exs = at.DAYS[day - 1].exs;
  const arr = rowOrder(state, day);
  at = function at(arg0) {
    const tmp = closure_1_18(closure_0, id(closure_1, arg0)).doneAt || 0;
    return tmp;
  };
  const found = arr.filter((item) => item > 0 && exs[item].k !== "hold");
  const found1 = found.filter((item) => at(item));
  const sorted = found1.sort((arg0, arg1) => {
    const tmp = at(arg0);
    return tmp - at(arg1);
  });
  const found2 = found.filter((item) => !at(item));
  const items = [0, ...found2, ...arr.filter((item) => exs[item].k === "hold")];
  return items;
}
export { midIdx };
export function curIdx(state) {
  const day = state.day;
  if (state.curId) {
    const str = state.curId;
    if (+str.split("-")[0] === day) {
      const str3 = state.curId;
      const tmp6 = +str3.split("-")[1];
      if (tmp6 < tmp2) {
        return tmp6;
      }
    }
  }
  const tmp7 = midIdx(state, day);
  if (tmp7 >= 0) {
    return tmp7;
  } else {
    const tmp11 = rowOrder(state, day);
    for (const item10041 of tmp11) {
      let tmp13 = item10041;
      if (doneOf(state, tmp, item10041)) {
        continue;
      } else {
        obj.return();
        return tmp13;
      }
    }
    return tmp11[0];
  }
}
export function stepIdx(state, day, idx, arg3) {
  const arr = rowOrder(state, day);
  const diff = arr.length - 1;
  return arr[Math.max(Math, 0, Math.min(Math, diff, arr.indexOf(arr, idx) + arg3))];
}
export function clampIdx(day, arg1) {
  return Math.max(0, Math.min(module_593.DAYS[day - 1].exs.length - 1, arg1));
}
export { lv };
export function rowName(state, day, curIdxResult) {
  if (module_593.DAYS[day - 1].exs[curIdxResult].k === "hold") {
    if (module_593.DAYS[day - 1].exs[curIdxResult].L) {
      return module_601.SK[module_593.DAYS[day - 1].exs[curIdxResult].L].steps[lv(undefined, state, module_593.DAYS[day - 1].exs[curIdxResult].L)][0];
    }
  }
  const tmp2 = P(state, id(day, curIdxResult)).sub || module_593.DAYS[day - 1].exs[curIdxResult].n;
  return tmp2;
}
export function clampLevel(arg0, arg1) {
  return Math.max(0, Math.min(module_601.SK[arg0].steps.length - 1, arg1));
}
export function canLevelUp(state, day, idx) {
  if (module_593.DAYS[day - 1].exs[idx].k) {
    if (module_593.DAYS[day - 1].exs[idx].L) {
      const tmp3 = lv(state, module_593.DAYS[day - 1].exs[idx].L);
      if (tmp3 >= module_601.SK[module_593.DAYS[day - 1].exs[idx].L].steps.length - 1) {
        return false;
      } else {
        const tmp10 = P(state, id(day, idx));
        if (doneOf(state, day, idx)) {
          if (tmp10.lv === tmp3) {
            const arr = tmp10.secs || [];
            let closure_0 = module_601.SK[tmp.L].steps[tmp3][1];
            const tmp7 = arr.length >= setsFor(state, day, idx) && arr.every((item) => item >= closure_0);
            return tmp7;
          }
        }
        return false;
      }
    }
  }
  return false;
}
export function repsVal(state, idResult) {
  let repTarget = state.repsSel[idResult];
  if (repTarget == null) {
    repTarget = module_618.SETTINGS.repTarget;
  }
  return repTarget;
}
export { clampReps };
export { loadStep };
export { fitLoad };
export { stepLoad };
export function suggestion(state, CANONResult, setsForResult, load, arg4) {
  let constants;
  let everyResult = !(!state.lastLog[CANONResult]);
  if (everyResult) {
    everyResult = tmp.kg > 0;
  }
  if (everyResult) {
    everyResult = tmp.reps;
  }
  if (everyResult) {
    everyResult = tmp.reps.length >= setsForResult;
  }
  if (everyResult) {
    const reps = tmp.reps;
    everyResult = reps.every((item) => item >= constants.SETTINGS.repTarget);
  }
  let num2 = 0;
  if (everyResult) {
    num2 = stepLoad(CANONResult, tmp.kg, 1);
  }
  const obj = { show: everyResult, kg: num2 };
  if (everyResult) {
    everyResult = num2 > tmp.kg;
  }
  if (everyResult) {
    everyResult = arg4 === 0;
  }
  if (everyResult) {
    everyResult = load <= tmp.kg;
  }
  return obj;
}
export function lastLine(state, CANONResult, str) {
  let closure_0 = str;
  let closure_1 = tmp;
  if (closure_1) {
    const formatted = str.toUpperCase();
    const items = [];
    if (state.lastLog[CANONResult].kgs) {
      if (state.lastLog[CANONResult].kgs.length) {
        if (state.lastLog[CANONResult].reps) {
          const reps1 = tmp.reps;
          const push = items.push;
          const mapped = reps1.map((item, index) => {
            str = "";
            if (closure_1.kgs[index]) {
              str = `${closure_1_13(closure_1.kgs[index], closure_0)}×`;
            }
            return str + item;
          });
          const kgs = tmp.kgs;
          const joined = mapped.join(" \u00B7 ");
          let str6 = " REPS";
          if (kgs.some((item) => item)) {
            str6 = ` ${tmp2}`;
          }
          push(joined + str6);
        }
        const text = `LAST  ${arr.join(" ")}`;
        return `LAST  ${arr.join(" ")}` + "  \u00B7  " + whenLabel(state.lastLog[CANONResult].t);
      }
    }
    if (state.lastLog[CANONResult].kg) {
      items.push(`${conv(state.lastLog[CANONResult].kg, str)} ${tmp2}`);
    }
    if (state.lastLog[CANONResult].reps) {
      if (state.lastLog[CANONResult].reps.length) {
        const reps = tmp.reps;
        items.push(`× ${reps.join(" \u00B7 ")}`);
      }
    }
  } else {
    str = "";
    return "";
  }
}
export function bestLine(state, CANONResult, arg2) {
  if (state.pr[CANONResult]) {
    let text1;
    if (state.pr[CANONResult].kg) {
      const text = `${conv(tmp.kg, arg2)} `;
      text1 = `${`${conv(tmp.kg, arg2)} `}${arg2.toUpperCase()} × ${tmp.reps}`;
    } else {
      text1 = `${tmp.reps} REPS`;
    }
    return "BEST  " + text1 + "  \u00B7  " + whenLabel(state.pr[CANONResult].t);
  } else {
    return "";
  }
}
export function e1rmLine(state, CANONResult, load, repsValResult, str) {
  let closure_0 = tmp;
  let c1 = 0;
  if (state.lastLog[CANONResult]) {
    if (state.lastLog[CANONResult].reps) {
      const reps = tmp.reps;
      const item = reps.forEach((item, index) => {
        const kg = closure_0.kgs && closure_0.kgs[index] || closure_0.kg;
        if (kg > 0) {
          if (item) {
            const _Math = Math;
            closure_1 = Math.max(closure_1, E1RM(kg, item));
          }
        }
      });
    }
  }
  const tmp3 = c1;
  if (tmp3) {
    const formatted = str.toUpperCase();
    let num = 0;
    if (load > 0) {
      num = E1RM(load, repsValResult);
    }
    let str4 = "";
    const text = `EST. 1RM  ${conv(c1, str)} ${tmp4}`;
    if (num > 0) {
      str4 = `  ·  THIS SET ≈ ${conv(num, str)} ${tmp4}`;
    }
    return text + str4;
  } else {
    return "";
  }
}
export function pace(state, day) {
  let str;
  let str10;
  let str5;
  const sessionStart = state.sessionStart;
  function off(stale) {
    return { show: false, clock: "", short: "", label: "", text: "", state: "on", frac: 0, stale };
  }
  if (sessionStart) {
    const _Date = Date;
    if (Date.now() - sessionStart <= 10800000) {
      const _Date2 = Date;
      const self = this;
      const self2 = this;
      const _Date3 = Date;
      const prototype2 = Date.prototype;
      const self3 = this;
      const self4 = this;
      const date = new Date(sessionStart);
      const toDateStringResult = date.toDateString();
      const date1 = new Date();
      if (toDateStringResult === date1.toDateString()) {
        const _Math4 = Math;
        const _Math5 = Math;
        const _Date4 = Date;
        const bound = Math.max(0, Math.floor((Date.now() - sessionStart) / 1000));
        const result = module_618.SETTINGS.sessionMinutes * 60;
        const obj = { show: true, clock: fmt(bound), short: str, label: `${`${fmt(tmp10)} / `}${Math.round(tmp12 / 60)}:00`, text: str5, state: str10, frac: Math.min(1, bound / result), stale: false };
        str = "OVER";
        if (bound <= result) {
          let str2 = "ON PACE";
          if (!tmp15 && tmp14 < -1) {
            str2 = "BEHIND";
          }
          str = str2;
        }
        const _Math = Math;
        const text = `${fmt(tmp10)} / `;
        str5 = "OVER TIME";
        if (bound <= result) {
          let str6 = "ON PACE";
          if (!tmp15 && tmp14 < -1) {
            const _Math2 = Math;
            str6 = `${"BEHIND \u00B7 SHOULD BE " + Math.floor(tmp10 / (tmp12 / length)) + "/" + length} BY NOW`;
          }
          str5 = str6;
        }
        str10 = "over";
        if (bound <= result) {
          let str11 = "on";
          if (!tmp15 && tmp14 < -1) {
            str11 = "behind";
          }
          str10 = str11;
        }
        const _Math3 = Math;
        return obj;
      }
    }
    return off(true);
  } else {
    return off(false);
  }
}
export function busyOther(state, defaultResult, defaultResult2) {
  let closure_0 = state;
  let closure_1 = defaultResult;
  let closure_2 = defaultResult2;
  const exs = module_593.DAYS[defaultResult - 1].exs;
  return exs.some((item, index) => {
    if (index === closure_2) {
      return false;
    } else {
      const tmp5 = closure_1_18(closure_0, id(closure_1, index)).sets || 0;
      const tmp6 = tmp5 > 0 && tmp5 < setsFor(closure_0, closure_1, index);
      return tmp6;
    }
  });
}
export function nextPending(state, day, arg2) {
  const exs = module_593.DAYS[day - 1].exs;
  const arr = rowOrder(state, day);
  const substr = arr.slice(arr.indexOf(arg2) + 1);
  const iter = substr[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (exs[nextResult].k === "hold") {
      continue;
    } else {
      let tmp10 = P(state, id(day, tmp3)).sets || 0;
      if (tmp10 < setsFor(state, day, tmp3)) {
        iter.return();
        return tmp3;
      }
    }
    continue;
  }
  return -1;
}
export function lockFocusIndex(lockIdx, day) {
  lockIdx = lockIdx.lockIdx;
  let num = lockIdx;
  if (lockIdx != null) {
    return num;
  }
  num = -1;
  const tmp7 = rowOrder(lockIdx, day);
  for (const item10029 of tmp7) {
    if (doneOf(lockIdx, day, item10029)) {
      continue;
    } else {
      num = item10029;
      obj.return();
      break;
    }
    break;
  }
}
export function volBars(state) {
  const arr = state.hist || [];
  const substr = arr.slice(-10);
  const items = [1, ...substr.map((vol) => vol.vol)];
  let closure_1 = Math.max.apply(items);
  return substr.map((vol, index) => {
    let text;
    const obj = { frac: Math.max(0.04, vol.vol / closure_1), label: `D${vol.day}`, val: text, current: index === substr.length - 1 };
    if (vol.vol >= 1000) {
      const result = vol.vol / 1000;
      text = `${obj2.toFixed(1)}t`;
    } else {
      const _String = String;
      const _Math = Math;
      text = String(Math.round(vol.vol));
    }
    return obj;
  });
}
export function kgKeys(state) {
  const tmp = state.kgHist || {};
  let closure_0 = tmp;
  const keys = Object.keys(tmp);
  return keys.sort((arg0, arg1) => {
    const pts = closure_0[arg0].pts;
    const pts1 = closure_0[arg1].pts;
    return pts1[pts1.length - 1][0] - pts[pts.length - 1][0];
  });
}
export const CHART_W = c15;
export const CHART_H = c16;
export function kgChart(state, chartEx) {
  let str3;
  const tmp3 = (state.kgHist || {})[chartEx];
  if (tmp3) {
    if (tmp3.pts.length) {
      let mapped;
      if (state.chartMode === "1rm") {
        const pts = tmp3.pts;
        const found = pts.filter((item) => item[2]);
        mapped = found.map((item) => {
          const items = [item[0], item[2]];
          return items;
        });
      } else {
        const pts1 = tmp3.pts;
        mapped = pts1.map((item) => {
          const items = [item[0], item[1]];
          return items;
        });
      }
      if (mapped.length) {
        const mapped1 = mapped.map((item) => item[1]);
        const _Math = Math;
        let items = [];
        let num = 0;
        HermesBuiltin.arraySpread(items, mapped1, 0);
        const _Math2 = Math;
        const applyResult = HermesBuiltin.apply(min, items, Math);
        module_599 = applyResult;
        const _Math3 = Math;
        const items1 = [];
        HermesBuiltin.arraySpread(items1, mapped1, 0);
        const _Math4 = Math;
        const applyResult1 = HermesBuiltin.apply(max, items1, Math);
        let closure_3 = applyResult1 - applyResult || 1;
        let num4 = 1;
        const diff = mapped1[mapped1.length - 1] - mapped1[0];
        const obj = {
          name: tmp3.n,
          pts: mapped,
          xy: mapped.map((item, index) => {
                  let num = 150;
                  if (mapped.length !== 1) {
                    num = 8 + index * (284 / (mapped.length - 1));
                  }
                  const items = [num, ];
                  let num4 = 50;
                  if (applyResult1 !== closure_1) {
                    num4 = 88 - (item[1] - closure_1) / closure_3 * 76;
                  }
                  items[1] = num4;
                  return items;
                }),
          first: `${arr5[0]} kg`,
          last: `${arr5[arr5.length - 1]} kg`,
          delta: `${str3}${tmp18} kg`,
          rising: num4,
          max: String(applyResult1),
          min: String(applyResult),
          sessions: `${arr2.length} SESSIONS`
        };
        str3 = "";
        if (diff > 0) {
          str3 = "+";
        }
        if (diff <= 0) {
          let num5 = 0;
          if (diff < 0) {
            num5 = -1;
          }
          num4 = num5;
        }
        const _String = String;
        const _String2 = String;
        return obj;
      } else {
        return null;
      }
    }
  }
  return null;
}
export function substitutions(state) {
  let constants;
  let items = [];
  const keys = Object.keys(state.prog);
  const item = keys.forEach((item) => {
    let str4;
    let sub;
    sub = sub.prog[item].sub;
    if (sub) {
      const tmp3 = +state.default(item.split("-"), 2)[0];
      const diff = tmp3 - 1;
      const tmp7 = constants.DAYS[diff] && constants.DAYS[diff].exs[tmp4];
      if (tmp7) {
        if (tmp7.k !== "hold") {
          const p = constants.LIB[tmp7.n].p;
          const a = constants.LIB[tmp7.n].a;
          let first = a.filter((item) => item[0] === sub)[0];
          if (!first) {
            items = [null, p];
            first = items;
          }
          const obj = { day: tmp3, line: `${tmp7.n} → ${sub}`, delta: `${str4}${first[1] - p}%`, better: first[1] >= p };
          str4 = "";
          const push = items.push;
          if (first[1] - p >= 0) {
            str4 = "+";
          }
          push(obj);
        }
      }
    }
  });
  return items.sort((day, day2) => day.day - day2.day);
}
export function holdStats(state) {
  let constants;
  const keys = Object.keys(module_601.SK);
  return keys.map((item) => {
    let str;
    const tmp2 = lv(state, item);
    const tmp4 = state.holdBest[constants.SK[item].steps[tmp2][0]] || 0;
    const obj = { name: constants.SK[item].steps[tmp2][0], best: str, frac: (tmp2 + Math.min(1, tmp4 / constants.SK[item].steps[tmp2][1])) / constants.SK[item].steps.length, goal: `${constants.SK[item].label} · LEVEL ${tmp2}${1} OF ${constants.SK[item].steps.length} · TARGET 3 × ${constants.SK[item].steps[tmp2][1]}S` };
    str = "\u2014";
    if (tmp4) {
      str = `${tmp4}s`;
    }
    return obj;
  });
}
export function bodyView(state) {
  let substr;
  let closure_0 = weeklyMuscles(state);
  function sum(str) {
    const parts = str.split("|");
    return parts.reduce((acc, item) => acc + (closure_1_0[item] || 0), 0);
  }
  function band(arg0) {
    let num = 0;
    if (arg0) {
      let num3 = 1;
      if (arg0 >= 4) {
        let num5 = 3;
        if (arg0 < 9) {
          num5 = 2;
        }
        num3 = num5;
      }
      num = num3;
    }
    return num;
  }
  function map(BODY_BACK) {
    let items = [];
    const item = BODY_BACK.forEach((item) => {
      let navigation;
      const defaultResult = items.default(item, 2);
      items = defaultResult[0];
      const arr = defaultResult[1];
      return arr.forEach((pts) => {
        let num;
        const obj = { pts, level: num };
        num = -1;
        const push = navigation.push;
        if (navigation) {
          num = band(sum(navigation));
        }
        return push(obj);
      });
    });
    return items;
  }
  const BODY_MUSCLES = sum.BODY_MUSCLES;
  const found = BODY_MUSCLES.filter((item) => (closure_0[item] || 0) >= 1);
  const BODY_MUSCLES1 = sum.BODY_MUSCLES;
  const found1 = BODY_MUSCLES1.filter((item) => (closure_0[item] || 0) < 1);
  let obj = {
    missingTips: found1.map((muscle) => {
      const obj = { muscle, area: tmp, moves: bestMovesFor(muscle) };
      return obj;
    }),
    front: map(sum.BODY_FRONT),
    back: map(sum.BODY_BACK),
    top: substr.map((item) => {
      const obj = { name: item.toUpperCase(), value: `${Math.round(closure_0[item] * 10) / 10} SETS` };
      return obj;
    }),
    missing: found1
  };
  const sorted = found.sort((arg0, arg1) => closure_0[arg1] - closure_0[arg0]);
  substr = sorted.slice(0, 4);
  return obj;
}
export function setsTotal(state) {
  let c1 = 0;
  const keys = Object.keys(state.prog);
  const item = keys.forEach((item) => {
    let num = state.prog[item].sets;
    const tmp = closure_1;
    if (!num) {
      num = 0;
    }
    closure_1 = tmp + num;
  });
  return c1;
}
export function weekStartOf(applyResult) {
  const date = new Date(applyResult);
  date.setHours(0, 0, 0, 0);
  const setDate = date.setDate;
  const date1 = date.getDate();
  setDate(date1 - (date.getDay() + 6) % 7);
  return date.getTime();
}
export function viewOnly(state, defaultResult) {
  let constants;
  let tmp2;
  function _loop(c5) {
    state = c5;
    if (c5 !== closure_1) {
      let tmp = state;
      const tmp2 = state.doneDays || {};
      if (!tmp2[c5]) {
        const exs = constants.DAYS[c5 - 1].exs;
        if (exs.some((item, index) => {
          const tmp = closure_2_18(closure_0, id(closure_0, index)).sets || 0;
          return tmp > 0;
        })) {
          const _HermesInternal = HermesInternal;
          const obj = { v: "DAY " + c5 + " IN PROGRESS" };
          return obj;
        }
      }
    }
    return 0;
  }
  let closure_1 = defaultResult;
  let tmp = state.doneDays || {};
  if (tmp[defaultResult]) {
    let _HermesInternal = HermesInternal;
    return "DAY " + defaultResult + " DONE";
  } else {
    let num = 1;
    while (true) {
      tmp2 = _loop(num);
      if (tmp2 !== 0) {
        if (tmp2) {
          break;
        }
      }
      num = num + 1;
      if (num <= 7) {
        continue;
      } else {
        let str = "";
        return "";
      }
    }
    return tmp2.v;
  }
}
export function nextOpenDay(state, day) {
  let sum;
  let num = 1;
  while (true) {
    sum = (day - 1 + num) % 7 + 1;
    let doneDays = state.doneDays;
    if (!doneDays) {
      doneDays = {};
    }
    if (!doneDays[sum]) {
      break;
    } else {
      num = num + 1;
      if (num <= 7) {
        continue;
      } else {
        return null;
      }
    }
  }
  return sum;
}
export function clearDay(prog, day) {
  const obj = {};
  const merged = Object.assign(prog);
  let num = 0;
  if (0 < module_593.DAYS[day - 1].exs.length) {
    do {
      let tmp3 = id(day, num);
      let sub = obj[tmp3];
      if (sub) {
        sub = obj[tmp3].sub;
      }
      if (sub) {
        let obj2 = { sub };
        obj[tmp3] = obj2;
      } else {
        delete obj[tmp3];
      }
      num = num + 1;
    } while (num < module_593.DAYS[day - 1].exs.length);
  }
  return obj;
}
