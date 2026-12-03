// Module ID: 619
// Function ID: 7301
// Name: restRemaining
// Dependencies: [67, 38, 620, 626, 114, 74, 642, 600, 593, 598, 601, 645, 618, 288]
// Exports: StoreProvider, restRemaining, useStore

// Module 619 (restRemaining)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod620 from "module_620" /* 620 */;
import notificationAsync2 from "notificationAsync" /* 642 */;
import module_626 from "module_626" /* 626 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_600 from "module_600" /* 600 */;
import module_593 from "module_593" /* 593 */;
import closure_9 from "P" /* 598 */;
import module_601 from "module_601" /* 601 */;
import requestNotificationPermission from "requestNotificationPermission" /* 645 */;
import module_618 from "module_618" /* 618 */;
import Fragment from "Fragment" /* 288 */;

let closure_1, closure_4, sets, vol;

function restDone(state) {
  let tmp2 = !(!state.restId);
  if (tmp2) {
    const _Date = Date;
    let num = state.restEndAt;
    const timestamp = Date.now();
    if (!num) {
      num = 0;
    }
    tmp2 = timestamp >= num;
  }
  return tmp2;
}
function saveBlob(day) {
  return { day: day.day, prog: day.prog, holdBest: day.holdBest, doneDays: day.doneDays, weekStart: day.weekStart, order: day.order, streak: day.streak, fours: day.fours, loads: day.loads, hist: day.hist, kgHist: day.kgHist, skillLv: day.skillLv, sessionStart: day.sessionStart, lastLog: day.lastLog, pr: day.pr };
}
function tidy(prog) {
  const dedupeProgResult = closure_9.dedupeProg(prog);
  let tmp2 = prog;
  if (dedupeProgResult !== prog.prog) {
    const obj = {};
    const merged = Object.assign(prog);
    obj["prog"] = dedupeProgResult;
    tmp2 = obj;
  }
  return tmp2;
}
function rollWeek(weekStart) {
  let closure_0 = weekStart;
  const weekStartOfResult = closure_9.weekStartOf(Date.now());
  if (weekStart.weekStart === weekStartOfResult) {
    return weekStart;
  } else {
    weekStart = weekStart.weekStart;
    if (!weekStart) {
      const _Math = Math;
      const items = [0];
      const tmp3 = weekStart.sessionStart || 0;
      items[1] = tmp3;
      const arr2 = weekStart.hist || [];
      let lastLog = weekStart.lastLog;
      const _Object = Object;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, arr2.map((item) => item.t), 2);
      if (!lastLog) {
        lastLog = {};
      }
      const values2 = values(lastLog);
      HermesBuiltin.arraySpread(items, values2.map((item) => item.t), arraySpreadResult);
      const applyResult = HermesBuiltin.apply(max, items, _Math);
      let weekStartOfResult1 = weekStartOfResult;
      if (applyResult) {
        weekStartOfResult1 = closure_9.weekStartOf(applyResult);
      }
      weekStart = weekStartOfResult1;
    }
    if (weekStart >= weekStartOfResult) {
      const obj = {};
      const merged = Object.assign(weekStart);
      obj["weekStart"] = weekStartOfResult;
      return obj;
    } else {
      const prog = weekStart.prog;
      const obj2 = {};
      const obj3 = {};
      const DAYS = module_593.DAYS;
      const item = DAYS.forEach((item, index) => {
        const sum = index + 1;
        obj3[sum] = closure_1_9.learnOrder(closure_0, index + 1);
        closure_1 = closure_1_9.clearDay(closure_1, index + 1);
        obj2[index + 1] = [];
      });
      if (weekStart.restId) {
        requestNotificationPermission.disarmRest();
      }
      const obj4 = {};
      const merged1 = Object.assign(weekStart);
      obj4["weekStart"] = weekStartOfResult;
      obj4["order"] = obj3;
      obj4["day"] = 1;
      obj4["prog"] = prog;
      obj4["doneDays"] = {};
      obj4["fours"] = obj2;
      obj4["sessionStart"] = null;
      obj4["open"] = null;
      obj4["altsOpen"] = null;
      obj4["curId"] = null;
      obj4["repsSel"] = {};
      obj4["restId"] = null;
      obj4["restEndAt"] = null;
      obj4["restExpired"] = false;
      obj4["restBetween"] = false;
      obj4["timerId"] = null;
      obj4["timerStartAt"] = null;
      obj4["elapsed"] = 0;
      obj4["celebrate"] = false;
      return obj4;
    }
  }
}
function commitTyped(loadText) {
  const keys = Object.keys(loadText.loadText);
  if (keys.length) {
    const weightUnit = loadText.unit || module_618.SETTINGS.weightUnit;
    const obj = {};
    let tmp2 = obj;
    const merged = Object.assign(loadText.loads);
    const item = keys.forEach((item) => {
      const parsed = parseFloat(loadText.loadText[item]);
      if (!isNaN(parsed)) {
        if (parsed >= 0) {
          let result = parsed;
          fitLoad = fitLoad.fitLoad;
          const tmp2 = obj;
          if (weightUnit !== "kg") {
            result = parsed / 2.20462;
          }
          tmp2[item] = fitLoad(item, result);
        }
      }
    });
    const obj2 = {};
    const merged1 = Object.assign(loadText);
    obj2["loads"] = obj;
    obj2["loadText"] = {};
    return obj2;
  } else {
    return loadText;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
let _slicedToArray = _interopDefault(_slicedToArray2);
const module_620 = _interopDefault(_mod620);
const notificationAsync = _interopNamespace(notificationAsync2);
const redux = react.createContext(null);

export function restRemaining(state) {
  if (state.restId) {
    let num2 = state.restEndAt;
    const _Math = Math;
    const _Math2 = Math;
    if (!num2) {
      num2 = 0;
    }
    const _Date = Date;
    return max(0, ceil((num2 - Date.now()) / 1000));
  } else {
    return 0;
  }
}
export { restDone };
export { saveBlob };
export function StoreProvider(children) {
  let constants;
  let constants2;
  let ref;
  children = children.children;
  let defaultResult = _slicedToArray.default(ref.useState(module_618.INITIAL_STATE), 2);
  let state = defaultResult[0];
  _slicedToArray = defaultResult[1];
  const defaultResult1 = _slicedToArray.default(ref.useState(false), 2);
  const first1 = defaultResult1[0];
  let closure_3 = defaultResult1[1];
  ref = ref.useRef(state);
  ref.current = state;
  const effect = ref.useEffect(() => {
    let tmp = state.default(async () => {
      let tmp12;
      let closure_0;
      try {
        let tmp = first1;
        let tmp2 = constants2;
        const _default = first1.default;
        const tmp3 = await _default.getItem(closure_3_12.STORAGE_KEY);
        let tmp4 = tmp3;
        if (tmp4) {
          let tmp7 = globalThis;
          const _JSON = JSON;
          closure_0 = JSON.parse(tmp3);
          let tmp8 = closure_2_1;
          let tmp9 = closure_2_1((defaultResult) => {
            const obj = {};
            const merged = Object.assign(defaultResult);
            const tmp4 = closure_0.weekStart || null;
            obj["weekStart"] = tmp4;
            const tmp5 = closure_0.order || {};
            obj["order"] = tmp5;
            const tmp6 = closure_0.day || 1;
            obj["day"] = tmp6;
            const tmp7 = closure_0.prog || {};
            obj["prog"] = tmp7;
            const tmp8 = closure_0.doneDays || {};
            obj["doneDays"] = tmp8;
            const tmp9 = closure_0.streak || 0;
            obj["streak"] = tmp9;
            const tmp10 = closure_0.fours || null;
            obj["fours"] = tmp10;
            let loads = closure_0.loads;
            const migrateLoads = closure_4_9.migrateLoads;
            const tmp = tidy;
            const tmp2 = rollWeek;
            if (!loads) {
              loads = {};
            }
            obj["loads"] = migrateLoads(loads);
            const tmp11 = closure_0.hist || [];
            obj["hist"] = tmp11;
            const tmp12 = closure_0.kgHist || {};
            obj["kgHist"] = tmp12;
            const tmp13 = closure_0.skillLv || {};
            obj["skillLv"] = tmp13;
            const tmp14 = closure_0.holdBest || {};
            obj["holdBest"] = tmp14;
            const tmp15 = closure_0.lastLog || {};
            obj["lastLog"] = tmp15;
            const tmp16 = closure_0.pr || {};
            obj["pr"] = tmp16;
            const tmp17 = closure_0.sessionStart || null;
            obj["sessionStart"] = tmp17;
            return tmp(tmp2(obj));
          });
        } else {
          let tmp5 = closure_2_1;
          let tmp6 = closure_2_1((arg0) => rollWeek(arg0));
        }
        let tmp10 = closure_2_3;
        let tmp11 = closure_2_3(true);
      } catch (tmp12) {
        let tmp13 = closure_2_3;
        let tmp14 = closure_2_3(true);
        throw tmp12;
      }
    })();
    const notificationPermission = requestNotificationPermission.requestNotificationPermission();
  }, []);
  let items = [first1, , , , , , , , , , , , , , ];
  ({ day: arr[1], prog: arr[2], doneDays: arr[3], weekStart: arr[4], streak: arr[5], fours: arr[6], loads: arr[7], hist: arr[8], kgHist: arr[9], skillLv: arr[10], holdBest: arr[11], lastLog: arr[12], pr: arr[13], sessionStart: arr[14] } = state);
  const effect1 = ref.useEffect(() => {
    const tmp = first1;
    if (tmp) {
      const _JSON = JSON;
      const _default = first1.default;
      const result = _default.setItem(constants2.STORAGE_KEY, JSON.stringify(saveBlob(state)));
      result.catch(() => {

      });
    }
  }, items);
  let items1 = [state.timerId];
  const effect2 = ref.useEffect(() => {
    let tick;
    if (tick.timerId) {
      tick = function tick() {
        return closure_1((timerId) => {
          let tmp = timerId;
          if (timerId.timerId) {
            tmp = timerId;
            if (timerId.timerStartAt) {
              const obj = {};
              const merged = Object.assign(timerId);
              const _Math = Math;
              const _Date = Date;
              obj["elapsed"] = Math.floor((Date.now() - timerId.timerStartAt) / 1000);
              tmp = obj;
            }
          }
          return tmp;
        });
      };
      let tmp = globalThis;
      const _setInterval = setInterval;
      const interval = setInterval(tick, 1000);
      const AppState = afterSet.AppState;
      let closure_2 = AppState.addEventListener("change", (event) => {
        if (event === "active") {
          tick();
        }
      });
      return () => {
        clearInterval(closure_1);
        closure_2.remove();
      };
    }
  }, items1);
  let items2 = [first1, , ];
  ({ sessionStart: arr3[1], day: arr3[2] } = state);
  const effect3 = ref.useEffect(() => {
    const tmp = first1;
    if (tmp) {
      if (state.sessionStart) {
        if (closure_1_9.pace(state, state.day).stale) {
          closure_1((defaultResult) => {
            const obj = {};
            const merged = Object.assign(defaultResult);
            obj["sessionStart"] = null;
            return obj;
          });
        }
      }
    }
  }, items2);
  const items3 = [, , , ];
  ({ sessionStart: arr4[0], restId: arr4[1], restExpired: arr4[2], timerId: arr4[3] } = state);
  const effect4 = ref.useEffect(() => {
    let tick;
    if (tick.sessionStart) {
      if (!tick.restId) {
        if (!tick.timerId) {
          tick = function tick() {
            return closure_1((sessionStart) => {
              if (sessionStart.sessionStart) {
                let obj;
                if (closure_3_9.pace(sessionStart, sessionStart.day).stale) {
                  const obj2 = {};
                  const merged = Object.assign(sessionStart);
                  obj2["sessionStart"] = null;
                  obj = obj2;
                }
                return obj;
              }
              obj = {};
              const merged1 = Object.assign(sessionStart);
            });
          };
          const _setInterval = setInterval;
          const interval = setInterval(tick, 1000);
          const AppState = afterSet.AppState;
          let closure_2 = AppState.addEventListener("change", (event) => {
            if (event === "active") {
              tick();
            }
          });
          return () => {
            clearInterval(closure_1);
            closure_2.remove();
          };
        }
      }
    }
  }, items3);
  const items4 = [first1];
  const effect5 = ref.useEffect(() => {
    if (closure_2) {
      function check() {
        return closure_1((arg0) => rollWeek(arg0));
      }
      const _setInterval = setInterval;
      const interval = setInterval(check, 60000);
      const AppState = afterSet.AppState;
      closure_2 = AppState.addEventListener("change", (event) => {
        if (event === "active") {
          check();
        }
      });
      return () => {
        clearInterval(closure_1);
        closure_2.remove();
      };
    }
  }, items4);
  const items5 = [state.toast];
  const effect6 = ref.useEffect(() => {
    let closure_0;
    if (state.toast) {
      const _setTimeout = setTimeout;
      state = setTimeout(() => closure_1_1((defaultResult) => {
        const obj = {};
        const merged = Object.assign(defaultResult);
        obj["toast"] = null;
        return obj;
      }), 3500);
      return () => clearTimeout(closure_0);
    }
  }, items5);
  const items6 = [, ];
  ({ restId: arr7[0], restExpired: arr7[1] } = state);
  const effect7 = ref.useEffect(() => {
    let tick;
    if (tick.restId) {
      if (!tick.restExpired) {
        tick = function tick() {
          closure_1((restId) => {
            if (restId.restId) {
              if (!restId.restExpired) {
                const _Date = Date;
                let num = restId.restEndAt;
                const timestamp = Date.now();
                if (!num) {
                  num = 0;
                }
                if (timestamp >= num) {
                  requestNotificationPermission.notifyRestDone();
                  const obj2 = {};
                  const merged = Object.assign(restId);
                  obj2["restExpired"] = true;
                  return obj2;
                } else {
                  const obj = {};
                  const merged1 = Object.assign(restId);
                  return obj;
                }
              }
            }
            return restId;
          });
        };
        const _setInterval = setInterval;
        let num = 1000;
        const interval = setInterval(tick, 1000);
        const AppState = afterSet.AppState;
        let closure_2 = AppState.addEventListener("change", (event) => {
          if (event === "active") {
            tick();
          }
        });
        return () => {
          clearInterval(closure_1);
          closure_2.remove();
        };
      }
    }
  }, items6);
  const effect8 = ref.useEffect(() => requestNotificationPermission.onNotificationTap((arg0) => {
    if (arg0 === "seven-rest") {
      actions.jumpToRest();
    } else if (arg0 === "seven-hydrate") {
      actions.setTab("today");
    }
  }), []);
  function afterSet(sessionStart, idResult, arg2, arg3, arg4, arg5, setsForResult) {
    let tmp2 = sessionStart;
    if (!sessionStart.sessionStart) {
      tmp2 = sessionStart;
      if (arg4 > arg5) {
        const obj = {};
        const merged = Object.assign(sessionStart);
        const _Date = Date;
        obj["sessionStart"] = Date.now();
        tmp2 = obj;
      }
    }
    if (module_593.DAYS[arg2 - 1].exs[arg3].k) {
      return tmp2;
    } else {
      const PResult = closure_1_9.P(tmp2, idResult);
      const tmp9 = PResult.sub || module_593.DAYS[arg2 - 1].exs[arg3].n;
      const CANONResult = module_593.CANON(tmp9);
      const reps = PResult.reps || [];
      const _Math = Math;
      const substr = reps.slice(0, Math.min(arg5, arg4));
      const _Math2 = Math;
      const arr3 = PResult.kgs || [];
      const substr1 = arr3.slice(0, Math.min(arg5, arg4));
      const load = closure_1_9.getLoad(tmp2, tmp9);
      let tmp16 = tmp2;
      if (arg4 > arg5) {
        const repsValResult = closure_1_9.repsVal(tmp2, idResult);
        let sum = arg5;
        if (arg5 < arg4) {
          do {
            substr[sum] = repsValResult;
            substr1[sum] = load;
            sum = sum + 1;
          } while (sum < arg4);
        }
        if (tmp2.pr[CANONResult]) {
          if (load <= tmp2.pr[CANONResult].kg) {
            tmp16 = tmp2;
            if (load === tmp2.pr[CANONResult].kg) {
              tmp16 = tmp2;
            }
          }
        }
        const obj2 = {};
        const merged1 = Object.assign(tmp2);
        const obj3 = {};
        const merged2 = Object.assign(tmp2.pr);
        const _Date2 = Date;
        obj3[CANONResult] = { kg: load, reps: repsValResult, t: Date.now() };
        obj2["pr"] = obj3;
        tmp16 = obj2;
        const obj4 = { kg: load, reps: repsValResult, t: Date.now() };
        if (tmp2.pr[CANONResult]) {
          let str3 = "";
          if (load) {
            str3 = `${tmp15} kg × `;
          }
          const text = `${str3 + tmp48} reps`;
          const obj5 = {};
          const merged3 = Object.assign(obj2);
          const obj6 = { name: tmp9, line: text };
          obj5["toast"] = obj6;
          requestNotificationPermission.notifyPR(tmp9, `${str3 + tmp48} reps`);
          tmp16 = obj5;
        }
      }
      let tmp30;
      if (arg4 >= setsForResult) {
        let doneAt = (tmp16.prog[idResult] || {}).doneAt;
        if (!doneAt) {
          const _Date3 = Date;
          doneAt = Date.now();
        }
        tmp30 = doneAt;
      }
      const obj7 = {};
      const merged4 = Object.assign(tmp16);
      const obj8 = {};
      const merged5 = Object.assign(tmp16.prog);
      const obj9 = {};
      const tmp37 = tmp16.prog[idResult] || {};
      const merged6 = Object.assign(tmp37);
      obj9["reps"] = substr;
      obj9["kgs"] = substr1;
      obj9["doneAt"] = tmp30;
      obj8[idResult] = obj9;
      obj7["prog"] = obj8;
      let tmp41 = obj7;
      if (arg4 >= setsForResult) {
        tmp41 = obj7;
        if (arg4 > arg5) {
          const obj10 = {};
          const merged7 = Object.assign(obj7);
          const obj11 = {};
          const merged8 = Object.assign(obj7.lastLog);
          const _Date4 = Date;
          obj11[CANONResult] = { t: Date.now(), kg: load, reps: substr.slice(0, setsForResult), kgs: substr1.slice(0, setsForResult) };
          obj10["lastLog"] = obj11;
          tmp41 = obj10;
          const obj12 = { t: Date.now(), kg: load, reps: substr.slice(0, setsForResult), kgs: substr1.slice(0, setsForResult) };
        }
      }
      return tmp41;
    }
  }
  function commitSet(prog, idResult, arg2, arg3) {
    const defaultResult = closure_1.default(idResult.split("-"), 2);
    const setsForResult = closure_1_9.setsFor(prog, +defaultResult[0], +defaultResult[1]);
    if (arg3 < setsForResult) {
      if (arg2 >= setsForResult) {
        const sum = closure_1_9.countDone(prog, tmp2) + 1;
        if (sum % 2 === 0) {
          requestNotificationPermission.notifyHydrate(sum);
        }
      }
    }
    const obj = {};
    const merged = Object.assign(prog);
    const obj2 = {};
    const merged1 = Object.assign(prog.prog);
    const obj3 = {};
    const tmp11 = prog.prog[idResult] || {};
    const merged2 = Object.assign(tmp11);
    obj3["sets"] = arg2;
    obj2[idResult] = obj3;
    obj["prog"] = obj2;
    const tmp13 = afterSet(obj, idResult, +defaultResult[0], +defaultResult[1], arg2, arg3, setsForResult);
    if (arg2 >= setsForResult) {
      const obj4 = {};
      const merged3 = Object.assign(tmp13);
      let open = null;
      if (tmp13.open !== idResult) {
        open = tmp13.open;
      }
      obj4["open"] = open;
      let altsOpen = null;
      if (tmp13.altsOpen !== idResult) {
        altsOpen = tmp13.altsOpen;
      }
      obj4["altsOpen"] = altsOpen;
      const nextPendingResult = closure_1_9.nextPending(tmp13, +defaultResult[0], +defaultResult[1]);
      if (nextPendingResult >= 0) {
        const _Date2 = Date;
        const sum1 = Date.now() + constants2.SETTINGS.betweenRestSeconds * 1000;
        requestNotificationPermission.armRest(sum1, true);
        const obj5 = {};
        const merged4 = Object.assign(obj4);
        obj5["restId"] = closure_1_9.id(+defaultResult[0], nextPendingResult);
        obj5["restEndAt"] = sum1;
        obj5["restExpired"] = false;
        obj5["restBetween"] = true;
        return obj5;
      } else if (tmp13.restId === idResult) {
        requestNotificationPermission.disarmRest();
        const obj6 = {};
        const merged5 = Object.assign(obj4);
        obj6["restId"] = null;
        obj6["restEndAt"] = null;
        obj6["restExpired"] = false;
        obj6["restBetween"] = false;
        return obj6;
      } else {
        return obj4;
      }
    } else if (arg2 > arg3) {
      const _Date = Date;
      const sum2 = Date.now() + constants2.SETTINGS.restSeconds * 1000;
      requestNotificationPermission.armRest(sum2, false);
      const obj7 = {};
      const merged6 = Object.assign(tmp13);
      let altsOpen1 = null;
      if (tmp13.altsOpen !== idResult) {
        altsOpen1 = tmp13.altsOpen;
      }
      obj7["altsOpen"] = altsOpen1;
      obj7["restId"] = idResult;
      obj7["restEndAt"] = sum2;
      obj7["restExpired"] = false;
      obj7["restBetween"] = false;
      return obj7;
    } else if (tmp13.restId === idResult) {
      requestNotificationPermission.disarmRest();
      const obj8 = {};
      const merged7 = Object.assign(tmp13);
      obj8["restId"] = null;
      obj8["restEndAt"] = null;
      obj8["restExpired"] = false;
      obj8["restBetween"] = false;
      return obj8;
    } else {
      return tmp13;
    }
  }
  const actions = ref.useMemo(() => {
    let obj = {
      setTab(today) {
        let closure_0 = today;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["tab"] = closure_0;
          return obj;
        });
      },
      goToDay(arg0) {
        let closure_0 = arg0;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["tab"] = "today";
          obj["day"] = closure_0;
          obj["open"] = null;
          obj["altsOpen"] = null;
          obj["curId"] = null;
          return obj;
        });
      },
      swipeDay(arg0) {
        let closure_0 = arg0;
        return closure_1_1((day) => {
          const obj = {};
          const merged = Object.assign(day);
          obj["curId"] = closure_3_9.id(day.day, closure_3_9.stepIdx(day, day.day, closure_3_9.curIdx(day), closure_0));
          obj["altsOpen"] = null;
          return obj;
        });
      },
      jumpToRest() {
        return closure_1_1((restId) => {
          if (restId.restId) {
            const obj = {};
            const str = restId.restId;
            const first = closure_1.default(str.split("-"), 1)[0];
            const merged = Object.assign(restId);
            obj["tab"] = "today";
            obj["day"] = +first;
            obj["open"] = restId.restId;
            obj["altsOpen"] = null;
            return obj;
          } else {
            return restId;
          }
        });
      },
      toggleOpen(arg0) {
        let closure_0 = arg0;
        return closure_1_1((open) => {
          const obj = {};
          const merged = Object.assign(open);
          let tmp2 = null;
          if (open.open !== closure_0) {
            tmp2 = closure_0;
          }
          obj["open"] = tmp2;
          return obj;
        });
      },
      toggleAlts(arg0) {
        let closure_0 = arg0;
        return closure_1_1((altsOpen) => {
          const obj = {};
          const merged = Object.assign(altsOpen);
          let tmp2 = null;
          if (altsOpen.altsOpen !== closure_0) {
            tmp2 = closure_0;
          }
          obj["altsOpen"] = tmp2;
          return obj;
        });
      },
      setHeavy(day, idx, arg2) {
        let closure_0 = day;
        closure_1 = idx;
        let closure_2 = arg2;
        return closure_1_1((fours) => {
          if (!closure_3_9.autoHeavy(closure_0)) {
            if (!closure_3_9.viewOnly(fours, closure_0)) {
              const obj = {};
              const merged = Object.assign(fours);
              const obj2 = {};
              const tmp6 = fours.fours || {};
              const merged1 = Object.assign(tmp6);
              obj2[closure_0] = closure_3_9.nextFours(fours, closure_0, closure_1, closure_2);
              obj["fours"] = obj2;
              if (closure_2) {
                return obj;
              } else {
                const idResult = closure_3_9.id(closure_0, closure_1);
                if (fours.prog[idResult]) {
                  const tmp22 = fours.prog[idResult].sets || 0;
                  if (tmp22 > 3) {
                    const obj3 = {};
                    const merged2 = Object.assign(fours.prog);
                    const obj4 = {};
                    const merged3 = Object.assign(tmp21);
                    obj4["sets"] = 3;
                    obj3[idResult] = obj4;
                    obj.prog = obj3;
                  }
                }
                return obj;
              }
            }
          }
          return fours;
        });
      },
      tapSet(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((arg0) => {
          const tmp = commitTyped(arg0);
          const tmp2 = closure_3_9.P(tmp, closure_0).sets || 0;
          if (closure_1 !== tmp2) {
            return tmp;
          } else {
            const parts = closure_0.split("-");
            const _Number = Number;
            const defaultResult = closure_1.default(parts.map(Number), 2);
            const first = defaultResult[0];
            const tmp16 = defaultResult[1];
            if (closure_3_9.viewOnly(tmp, first)) {
              return tmp;
            } else {
              if (tmp2 === 0) {
                if (closure_3_9.busyOther(tmp, first, tmp16)) {
                  return tmp;
                }
              }
              if (tmp.restId === closure_0) {
                if (!restDone(tmp)) {
                  return tmp;
                }
              }
              return commitSet(tmp, closure_0, closure_1 + 1, tmp2);
            }
          }
        });
      },
      forceSet(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        const notificationAsyncResult = commitSet.notificationAsync(commitSet.NotificationFeedbackType.Warning);
        notificationAsyncResult.catch(() => {

        });
        let tmp2 = closure_1_1((arg0) => {
          const tmp = commitTyped(arg0);
          const tmp2 = closure_3_9.P(tmp, closure_0).sets || 0;
          const parts = closure_0.split("-");
          const defaultResult = closure_1.default(parts.map(Number), 2);
          const first = defaultResult[0];
          const tmp5 = defaultResult[1];
          if (closure_3_9.viewOnly(tmp, first)) {
            const obj2 = {};
            const merged = Object.assign(tmp);
            obj2["pressingId"] = null;
            return obj2;
          } else {
            let sum;
            if (tmp2 === 0) {
              if (closure_3_9.busyOther(tmp, first, tmp5)) {
                const obj3 = {};
                const merged1 = Object.assign(tmp);
                obj3["pressingId"] = null;
                return obj3;
              }
            }
            const obj = {};
            const tmp7 = commitSet;
            if (closure_1 < tmp2) {
              sum = closure_1;
            } else {
              sum = closure_1 + 1;
            }
            const merged2 = Object.assign(tmp7(tmp, tmp8, sum, tmp2));
            obj["pressingId"] = null;
            return obj;
          }
        });
      },
      bumpLoad(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((arg0) => {
          const tmp = commitTyped(arg0);
          const obj = {};
          const merged = Object.assign(tmp);
          const obj2 = {};
          const merged1 = Object.assign(tmp.loads);
          const key = closure_3_9.loadKey(closure_0);
          obj2[key] = closure_3_9.stepLoad(closure_0, closure_3_9.getLoad(tmp, closure_0), closure_1);
          obj["loads"] = obj2;
          return obj;
        });
      },
      toggleUnit() {
        return closure_1_1((unit) => {
          const obj = {};
          const merged = Object.assign(unit);
          const weightUnit = unit.unit || constants2.SETTINGS.weightUnit;
          let str = "kg";
          if (weightUnit === "kg") {
            str = "lb";
          }
          obj["unit"] = str;
          return obj;
        });
      },
      onLoadText(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((loadText) => {
          const obj = {};
          const merged = Object.assign(loadText);
          const obj2 = {};
          const merged1 = Object.assign(loadText.loadText);
          obj2[closure_0] = closure_1;
          obj["loadText"] = obj2;
          return obj;
        });
      },
      onLoadBlur(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((loadText) => {
          const obj = {};
          const merged = Object.assign(loadText.loadText);
          delete obj[closure_3_9.loadKey(undefined, closure_0)];
          if (closure_1 === "") {
            const obj2 = {};
            const merged1 = Object.assign(loadText);
            obj2["loadText"] = obj;
            return obj2;
          } else {
            const _parseFloat = parseFloat;
            const parsed = parseFloat(closure_1);
            const _isNaN = isNaN;
            if (!isNaN(parsed)) {
              if (parsed >= 0) {
                const weightUnit = loadText.unit || constants2.SETTINGS.weightUnit;
                let result = parsed;
                const fitLoad = closure_3_9.fitLoad;
                const tmp4 = closure_0;
                if (weightUnit !== "kg") {
                  result = parsed / 2.20462;
                }
                const obj3 = {};
                const fitLoadResult = fitLoad(tmp4, result);
                const merged2 = Object.assign(loadText);
                obj3["loadText"] = obj;
                const obj4 = {};
                const merged3 = Object.assign(loadText.loads);
                obj4[closure_3_9.loadKey(closure_0)] = fitLoadResult;
                obj3["loads"] = obj4;
                return obj3;
              }
            }
            const obj5 = {};
            const merged4 = Object.assign(loadText);
            obj5["loadText"] = obj;
            return obj5;
          }
        });
      },
      pick(arg0, arg1, arg2) {
        let closure_0 = arg0;
        closure_1 = arg1;
        let closure_2 = arg2;
        return closure_1_1((prog) => {
          const parts = closure_0.split("-");
          const defaultResult = closure_1.default(parts.map(Number), 2);
          const first = defaultResult[0];
          const tmp3 = defaultResult[1];
          const tmp4 = closure_3_9.P(prog, closure_0).sets || 0;
          if (tmp4 <= 0) {
            if (!closure_3_9.viewOnly(prog, first)) {
              const takenElsewhereResult = closure_3_9.takenElsewhere(prog, first, tmp3);
              if (takenElsewhereResult[module_593.CANON(undefined, closure_2)]) {
                return prog;
              } else {
                const obj = {};
                const merged = Object.assign(prog);
                const obj2 = {};
                const merged1 = Object.assign(prog.prog);
                const obj3 = {};
                let obj4 = prog.prog[closure_0];
                const tmp14 = closure_0;
                if (!obj4) {
                  obj4 = {};
                }
                const merged2 = Object.assign(obj4);
                let tmp20 = null;
                if (closure_2 !== closure_1) {
                  tmp20 = closure_2;
                }
                obj3["sub"] = tmp20;
                obj2[tmp14] = obj3;
                obj["prog"] = obj2;
                const obj5 = {};
                const merged3 = Object.assign(obj);
                let altsOpen = null;
                if (obj.altsOpen !== closure_0) {
                  altsOpen = obj.altsOpen;
                }
                obj5["altsOpen"] = altsOpen;
                obj5["open"] = closure_0;
                return obj5;
              }
            }
          }
          return prog;
        });
      },
      finish() {
        return closure_1_1((day) => {
          let c3;
          let c4;
          let closure_0 = day;
          day = day.day;
          if (!day.doneDays[day]) {
            let num = 1;
            if (closure_3_9.countDone(day, day) >= module_593.DAYS[day - 1].exs.length) {
              let tmp15 = globalThis;
              const _Date = Date;
              const timestamp = Date.now();
              let num3 = 0;
              vol = 0;
              sets = 0;
              let items = [];
              let obj2 = {};
              let tmp17 = module_593;
              const exs = module_593.DAYS[day - 1].exs;
              let item = exs.forEach((item, index) => {
                let num;
                const PResult = closure_4_9.P(num, closure_4_9.id(day, index));
                let tmp3 = PResult.sub || item.n;
                const load = closure_4_9.getLoad(num, tmp3);
                num = PResult.sets || 0;
                const arr = PResult.reps || [];
                const substr = arr.slice(0, num);
                const arr2 = PResult.kgs || [];
                let num2 = 0;
                let num3 = 0;
                let num4 = 0;
                if (0 < num) {
                  do {
                    let tmp8 = load;
                    if (arr2[num3] != null) {
                      tmp8 = arr2[num3];
                    }
                    let num5 = 1;
                    if (substr[num3] != null) {
                      num5 = substr[num3];
                    }
                    num2 = num2 + tmp8 * num5;
                    num3 = num3 + 1;
                    num4 = num2;
                  } while (num3 < num);
                }
                let result = num4;
                if (module_593.isPerSide(tmp3)) {
                  result = num4 * 2;
                }
                items = [load];
                const substr1 = arr2.slice(0, num);
                HermesBuiltin.arraySpread(items, substr1.filter((item) => item != null), 1);
                const applyResult = max.apply(items);
                let num7 = 0;
                let num8 = 0;
                let num9 = 0;
                if (0 < num) {
                  do {
                    let tmp14 = load;
                    if (arr2[num8] != null) {
                      tmp14 = arr2[num8];
                    }
                    let tmp15 = substr[num8];
                    let bound = num7;
                    if (tmp14 > 0) {
                      bound = num7;
                      if (tmp15) {
                        let _Math = Math;
                        bound = Math.max(num7, closure_4_9.E1RM(tmp14, tmp15));
                      }
                    }
                    num8 = num8 + 1;
                    num7 = bound;
                    num9 = bound;
                  } while (num8 < num);
                }
                const breakdownForResult = actions.breakdownFor(tmp3, item.g);
                item = breakdownForResult.forEach((item) => {
                  const defaultResult = closure_1.default(item, 2);
                  const first = defaultResult[0];
                  num = obj2[first];
                  const _Math = Math;
                  const tmp3 = defaultResult[1];
                  const tmp4 = obj2;
                  if (!num) {
                    num = 0;
                  }
                  tmp4[first] = round((num + num * tmp3 / 100) * 100) / 100;
                });
                closure_4 = closure_4 + num;
                closure_3 = closure_3 + result;
                if (applyResult > 0) {
                  const items1 = [tmp3, applyResult, num9];
                  items.push(items1);
                }
              });
              let obj = day.hist || [];
              let tmp3 = vol;
              let tmp4 = sets;
              let items1 = [{ t: timestamp, day, vol, sets, mus: obj2 }];
              const obj3 = { t: timestamp, day, vol, sets, mus: obj2 };
              let combined = obj.concat(items1);
              let num2 = -60;
              const obj4 = {};
              let tmp6 = obj4;
              let substr = combined.slice(-60);
              const merged = Object.assign(day.kgHist);
              const item1 = items.forEach((item) => {
                let combined;
                let items1;
                const defaultResult = day.default(item, 3);
                const first = defaultResult[0];
                const CANONResult = module_593.CANON(first);
                let tmp6 = obj4[CANONResult];
                if (!tmp6) {
                  tmp6 = { n: first, pts: [] };
                  const obj = { n: first, pts: [] };
                }
                const pts = tmp6.pts;
                const concat = pts.concat;
                obj2 = { n: first, pts: combined.slice(-40) };
                const tmp7 = obj4;
                if (defaultResult[2]) {
                  items = [timestamp, defaultResult[1], defaultResult[2]];
                  items1 = items;
                } else {
                  items1 = [timestamp, defaultResult[1]];
                }
                const items2 = [items1];
                combined = concat(items2);
                tmp7[CANONResult] = obj2;
              });
              const obj5 = {};
              const merged1 = Object.assign(day);
              obj5["celebrate"] = true;
              obj5["hist"] = substr;
              obj5["kgHist"] = obj4;
              const obj6 = {};
              let tmp12 = obj6;
              const merged2 = Object.assign(day.doneDays);
              obj6[day] = true;
              obj5["doneDays"] = obj6;
              obj5["streak"] = day.streak + 1;
              let tmp14 = null;
              obj5["sessionStart"] = null;
              obj5["repsSel"] = {};
              obj5["curId"] = null;
              return obj5;
            }
          }
          return day;
        });
      },
      dismiss() {
        return closure_1_1((day) => {
          const obj = {};
          const merged = Object.assign(day);
          obj["celebrate"] = false;
          obj["open"] = null;
          obj["altsOpen"] = null;
          if (constants2.SETTINGS.autoAdvanceDay) {
            day = closure_3_9.nextOpenDay(day, day.day) || day.day;
            closure_3_9.nextOpenDay(day, day.day) || day.day;
          } else {
            day = day.day;
          }
          obj["day"] = day;
          return obj;
        });
      },
      resetDay() {
        return closure_1_1((day) => {
          day = day.day;
          if (day.doneDays[day]) {
            return day;
          } else {
            const obj = {};
            const clearDayResult = closure_3_9.clearDay(day.prog, day);
            const merged = Object.assign(day.doneDays);
            delete obj[day];
            const obj2 = {};
            const tmp5 = day.fours || {};
            const merged1 = Object.assign(tmp5);
            obj2[day] = [];
            requestNotificationPermission.disarmRest();
            const obj3 = {};
            const merged2 = Object.assign(day);
            obj3["prog"] = clearDayResult;
            obj3["doneDays"] = obj;
            obj3["fours"] = obj2;
            obj3["open"] = null;
            obj3["altsOpen"] = null;
            obj3["restId"] = null;
            obj3["restEndAt"] = null;
            obj3["restExpired"] = false;
            obj3["restBetween"] = false;
            obj3["timerId"] = null;
            obj3["timerStartAt"] = null;
            obj3["elapsed"] = 0;
            obj3["sessionStart"] = null;
            obj3["repsSel"] = {};
            obj3["curId"] = null;
            return obj3;
          }
        });
      },
      setChartEx(arg0) {
        let closure_0 = arg0;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["chartEx"] = closure_0;
          return obj;
        });
      },
      setChartMode(_1rm) {
        let closure_0 = _1rm;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["chartMode"] = closure_0;
          return obj;
        });
      },
      goEx(arg0) {
        let closure_0 = arg0;
        return closure_1_1((day) => {
          const obj = {};
          const merged = Object.assign(day);
          obj["curId"] = closure_3_9.id(day.day, closure_3_9.clampIdx(day.day, closure_0));
          obj["altsOpen"] = null;
          return obj;
        });
      },
      goExRel(arg0) {
        let closure_0 = arg0;
        return closure_1_1((day) => {
          const obj = {};
          const merged = Object.assign(day);
          obj["curId"] = closure_3_9.id(day.day, closure_3_9.stepIdx(day, day.day, closure_3_9.curIdx(day), closure_0));
          obj["altsOpen"] = null;
          return obj;
        });
      },
      setReps(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((repsSel) => {
          const obj = {};
          const merged = Object.assign(repsSel);
          const obj2 = {};
          const merged1 = Object.assign(repsSel.repsSel);
          obj2[closure_0] = closure_3_9.clampReps(closure_1);
          obj["repsSel"] = obj2;
          return obj;
        });
      },
      setLevel(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        return closure_1_1((timerId) => {
          let tmp = timerId;
          if (!timerId.timerId) {
            const obj = {};
            const merged = Object.assign(timerId);
            const obj2 = {};
            const merged1 = Object.assign(timerId.skillLv);
            obj2[closure_0] = closure_3_9.clampLevel(closure_0, closure_1);
            obj["skillLv"] = obj2;
            tmp = obj;
          }
          return tmp;
        });
      },
      tapIso(arg0) {
        let closure_0 = arg0;
        return closure_1_1((timerId) => {
          const defaultResult = closure_1.default(closure_0.split("-"), 2);
          const tmp4 = module_593.DAYS[+defaultResult[0] - 1].exs[+defaultResult[1]];
          if (tmp4.k) {
            if (tmp4.L) {
              if (!closure_3_9.viewOnly(timerId, +defaultResult[0])) {
                const PResult = closure_3_9.P(timerId, closure_0);
                if (timerId.timerId === closure_0) {
                  let holdBest;
                  const _Date2 = Date;
                  const _Math = Math;
                  const _Math2 = Math;
                  let num = timerId.timerStartAt;
                  const timestamp = Date.now();
                  if (!num) {
                    num = 0;
                  }
                  const maxResult = max(1, floor((timestamp - num) / 1000));
                  let num3 = timerId.skillLv[tmp4.L];
                  const _Math3 = Math;
                  if (!num3) {
                    num3 = 0;
                  }
                  let lv = min(num3, constants.SK[tmp4.L].steps.length - 1);
                  const first = constants.SK[tmp4.L].steps[lv][0];
                  const obj2 = {};
                  const merged = Object.assign(timerId);
                  obj2["timerId"] = null;
                  obj2["timerStartAt"] = null;
                  obj2["elapsed"] = 0;
                  if (maxResult > (timerId.holdBest[first] || 0)) {
                    const obj3 = {};
                    const merged1 = Object.assign(timerId.holdBest);
                    obj3[first] = maxResult;
                    holdBest = obj3;
                  } else {
                    holdBest = timerId.holdBest;
                  }
                  obj2["holdBest"] = holdBest;
                  const obj4 = {};
                  const merged2 = Object.assign(timerId.prog);
                  const obj5 = {};
                  let obj6 = timerId.prog[closure_0];
                  const tmp36 = closure_0;
                  if (!obj6) {
                    obj6 = {};
                  }
                  const merged3 = Object.assign(obj6);
                  const items = [];
                  const obj7 = PResult.secs || [];
                  items[0] = maxResult;
                  obj5["secs"] = obj7.concat(items);
                  if (PResult.lv != null) {
                    lv = PResult.lv;
                  }
                  obj5["lv"] = lv;
                  obj4[tmp36] = obj5;
                  obj2["prog"] = obj4;
                  let tmp40 = obj2;
                  if (timerId.holdBest[first] || 0) {
                    tmp40 = obj2;
                    if (maxResult > (timerId.holdBest[first] || 0)) {
                      const obj8 = {};
                      const merged4 = Object.assign(obj2);
                      const obj9 = { name: first, line: `${tmp23}s hold` };
                      obj8["toast"] = obj9;
                      requestNotificationPermission.notifyPR(first, `${tmp23}s hold`);
                      tmp40 = obj8;
                    }
                  }
                  return commitSet(tmp40, closure_0, (PResult.sets || 0) + 1, PResult.sets || 0);
                } else {
                  if ((PResult.sets || 0) < tmp11) {
                    if (!timerId.timerId) {
                      if ((PResult.sets || 0) === 0) {
                        if (closure_3_9.busyOther(timerId, +defaultResult[0], +defaultResult[1])) {
                          return timerId;
                        }
                      }
                      if (timerId.restId === closure_0) {
                        if (!restDone(timerId)) {
                          return timerId;
                        }
                      }
                      const obj = {};
                      const merged5 = Object.assign(timerId);
                      obj["timerId"] = closure_0;
                      const _Date = Date;
                      obj["timerStartAt"] = Date.now();
                      obj["elapsed"] = 0;
                      return obj;
                    }
                  }
                  return timerId;
                }
              }
            }
          }
          return timerId;
        });
      },
      applySuggest(arg0, kg) {
        let closure_0 = arg0;
        closure_1 = kg;
        return closure_1_1((loads) => {
          const obj = {};
          const merged = Object.assign(loads);
          const obj2 = {};
          const merged1 = Object.assign(loads.loads);
          const key = closure_3_9.loadKey(closure_0);
          obj2[key] = closure_3_9.fitLoad(closure_0, closure_1);
          obj["loads"] = obj2;
          return obj;
        });
      },
      clearToast() {
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["toast"] = null;
          return obj;
        });
      },
      pressStart(arg0, arg1) {
        let closure_0 = arg0;
        closure_1 = arg1;
        const impactAsyncResult = commitSet.impactAsync(commitSet.ImpactFeedbackStyle.Light);
        impactAsyncResult.catch(() => {

        });
        closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["pressingId"] = `${closure_0}-${closure_1}`;
          obj["pressLabel"] = `KEEP HOLDING · SET ${closure_1}${1}`;
          return obj;
        });
      },
      pressCancel() {
        return closure_1_1((pressingId) => {
          let tmp = pressingId;
          if (pressingId.pressingId) {
            const obj = {};
            const merged = Object.assign(pressingId);
            obj["pressingId"] = null;
            tmp = obj;
          }
          return tmp;
        });
      },
      exportBackup: (() => {
        let closure_0 = state.default(async () => {
          let writeBackup;
          closure_0 = undefined;
          try {
            writeBackup = writeBackup.writeBackup;
            closure_0 = await writeBackup(closure_4_16(closure_3_4.current));
            closure_3_1((defaultResult) => {
              const obj = {};
              const merged = Object.assign(defaultResult);
              obj["toast"] = { name: "Backup saved", line: closure_0.toUpperCase() };
              ({ name: "Backup saved", line: closure_0.toUpperCase() });
              return obj;
            });
          } catch (err) {
            closure_3_1((defaultResult) => {
              const obj = {};
              const merged = Object.assign(defaultResult);
              obj["toast"] = { name: "Backup failed", line: "COULD NOT WRITE THE FILE" };
              return obj;
            });
          }
        });
        return function exportBackup() {
          return closure_0(...arguments);
        };
      })(),
      restoreBackup: (() => {
        let closure_0 = state.default(async () => {
          let tmp = await closure_3.readBackup();
          let loads = tmp;
          if (loads) {
            let tmp2 = closure_3_1;
            closure_3_1((defaultResult) => {
              const obj = {};
              const merged = Object.assign(defaultResult);
              const merged1 = Object.assign(loads);
              loads = loads.loads;
              const migrateLoads = closure_5_9.migrateLoads;
              const tmp = tidy;
              const tmp2 = rollWeek;
              if (!loads) {
                loads = {};
              }
              obj["loads"] = migrateLoads(loads);
              obj["open"] = null;
              obj["altsOpen"] = null;
              obj["timerId"] = null;
              obj["timerStartAt"] = null;
              obj["elapsed"] = 0;
              obj["toast"] = { name: "Restored", line: "FROM YOUR BACKUP FILE" };
              return tmp(tmp2(obj));
            });
          }
        });
        return function restoreBackup() {
          return closure_0(...arguments);
        };
      })(),
      lockGoToDay(arg0) {
        let closure_0 = arg0;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["day"] = closure_0;
          obj["open"] = null;
          obj["altsOpen"] = null;
          obj["lockIdx"] = null;
          return obj;
        });
      },
      lockSkip() {
        return closure_1_1((day) => {
          day = day.day;
          const rowOrderResult = closure_3_9.rowOrder(day, day);
          const lockFocusIndexResult = closure_3_9.lockFocusIndex(day, day);
          let num = 0;
          if (lockFocusIndexResult !== -1) {
            num = rowOrderResult.indexOf(lockFocusIndexResult);
          }
          let num2 = 1;
          if (1 <= rowOrderResult.length) {
            while (closure_3_9.doneOf(day, day, rowOrderResult[(num + num2) % rowOrderResult.length])) {
              num2 = num2 + 1;
            }
            const obj = {};
            const merged = Object.assign(day);
            obj["lockIdx"] = rowOrderResult[(num + num2) % rowOrderResult.length];
            return obj;
          }
          return day;
        });
      },
      lockOpen(arg0) {
        let closure_0 = arg0;
        return closure_1_1((defaultResult) => {
          const obj = {};
          const merged = Object.assign(defaultResult);
          obj["tab"] = "today";
          obj["open"] = closure_0;
          obj["lockIdx"] = null;
          return obj;
        });
      }
    };
    return obj;
  }, []);
  return <redux.Provider value={{ state, actions }}>{children}</redux.Provider>;
}
export function useStore() {
  const context = react.useContext(closure_14);
  if (context) {
    return context;
  } else {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("useStore must be used within StoreProvider");
    throw error;
  }
}
