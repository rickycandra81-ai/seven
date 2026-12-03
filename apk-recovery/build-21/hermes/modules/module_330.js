// Module ID: 330
// Function ID: 4764
// Dependencies: [83, 107, 53, 331, 51, 332]

// Module 330
import _mod53 from "module_53" /* 53 */;
import _mod83 from "module_83" /* 83 */;
import _mod331 from "module_331" /* 331 */;
import invariant2 from "invariant" /* 332 */;
import module_107 from "module_107" /* 107 */;
import invariant from "invariant" /* 51 */;

let addListener;
let tmp4;
function _scheduleUpdate() {
  let closure_7;
  let timeout;
  const tmp = timeout;
  if (!tmp) {
    if (c9 > 0) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(_processUpdate, 0);
    } else {
      const _setImmediate = setImmediate;
      timeout = setImmediate(_processUpdate);
    }
  }
}
function _processUpdate() {
  c7 = 0;
  const size = set.size;
  const item = set1.forEach((item) => set.add(item));
  const item1 = set2.forEach((item) => set.delete(item));
  const size2 = set.size;
  if (size !== 0) {
    if (size2 === 0) {
      _default1.emit(obj4.Events.interactionComplete);
    }
    if (size2 === 0) {
      if (_default2.hasTasksToProcess()) {
        while (true) {
          let processNextResult = _default2.processNext();
          if (c9 > 0) {
            if (eventLoopRunningTime.getEventLoopRunningTime() >= c9) {
              break;
            }
          }
        }
        _scheduleUpdate();
      }
    }
    set1.clear();
    set2.clear();
  }
  if (size === 0) {
    if (size2 !== 0) {
      _default1.emit(obj4.Events.interactionStart);
    }
  }
}
const module_83 = _interopNamespace(_mod83);
if (!module_107) {
  tmp4 = { default: module_107 };
  const obj3 = { default: module_107 };
} else {
  tmp4 = module_107;
}
const eventLoopRunningTime = _mod53.default;
const _default = _mod331.default;
const _default1 = new tmp4.default();
let obj4 = {
  Events: { interactionStart: "interactionStart", interactionComplete: "interactionComplete" },
  runAfterInteractions(arg0) {
    let then;
    const name = arg0;
    let closure_1 = [];
    const promise = new Promise((run) => {
      let str;
      _scheduleUpdate();
      const tmp2 = name;
      if (tmp2) {
        closure_1.push(name);
      }
      const obj = { run, name: `resolve ${str}` };
      str = name;
      const push = closure_1.push;
      if (name) {
        str = name.name;
      }
      if (!str) {
        str = "?";
      }
      push(obj);
      _default2.enqueueTasks(closure_1);
    });
    let obj = {
      then: then.bind(promise),
      cancel() {
        _default2.cancelTasks(closure_1);
      }
    };
    then = promise.then;
    return obj;
  },
  createInteractionHandle() {
    _scheduleUpdate();
    const sum = c8 + 1;
    c8 = sum;
    set1.add(sum);
    return sum;
  },
  clearInteractionHandle(ActionSheetManager) {
    invariant(ActionSheetManager, "InteractionManager: Must provide a handle to clear.");
    _scheduleUpdate();
    set1.delete(ActionSheetManager);
    set2.add(ActionSheetManager);
  },
  addListener: addListener.bind(_default1),
  setDeadline(arg0) {
    let closure_9 = arg0;
  }
};
addListener = _default1.addListener;
const set = new Set();
const set1 = new Set();
const set2 = new Set();
const obj5 = { onMoreTasks: _scheduleUpdate };
const _default2 = new _default(obj5);
let c7 = 0;
let c8 = 0;
let c9 = -1;
if (module_83.disableInteractionManager()) {
  obj4 = invariant2.default;
}

export default obj4;
