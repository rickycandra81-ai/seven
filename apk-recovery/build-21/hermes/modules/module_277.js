// Module ID: 277
// Function ID: 3787
// Dependencies: [240, 278, 279, 280, 281, 283, 144, 51]
// Exports: cancelHeadlessTask, getAppKeys, getRegistry, getRunnable, getSections, registerConfig, registerHeadlessTask, registerSection, runApplication, setComponentProviderInstrumentationHook, setRootViewStyleProvider, setSurfaceProps, setWrapperComponentProvider, startHeadlessTask, unmountApplicationComponentAtRootTag

// Module 277
import invariant2 from "invariant" /* 51 */;
import _mod240 from "module_240" /* 240 */;
import _mod278 from "module_278" /* 278 */;
import _mod280 from "module_280" /* 280 */;
import HeadlessJsTaskSupport2 from "HeadlessJsTaskSupport" /* 281 */;
import _mod283 from "module_283" /* 283 */;
import coerceDisplayMode from "coerceDisplayMode" /* 279 */;
import renderElement from "module_144" /* 144 */;

function registerComponent(LogBox, arg1, arg2) {
  module_240 = LogBox;
  let closure_1 = arg1;
  let closure_2 = module_240.default();
  closure_8[LogBox] = (fabric, arg1) => {
    let initialProps;
    let rootTag;
    const _default = module_283.default;
    ({ initialProps, rootTag } = fabric);
    let tmp2 = closure_1_13;
    const tmp = componentProviderInstrumentationHook(closure_1, closure_2);
    if (tmp2) {
      tmp2 = closure_1_13(fabric);
    }
    const tmp4 = closure_1_14 && closure_1_14(fabric);
    _default(tmp, initialProps, rootTag, tmp2, tmp4, fabric.fabric, closure_2, closure_0 === "LogBox", closure_0, arg1);
  };
  let tmp = arg2;
  if (tmp) {
    let tmp2 = closure_9;
    closure_9[LogBox] = closure_8[LogBox];
  }
  return LogBox;
}
function registerRunnable(arg0, arg1) {
  closure_8[arg0] = arg1;
  return arg0;
}
function getSectionKeys() {
  return Object.keys(closure_9);
}
function registerCancellableHeadlessTask(c5, arg1, arg2) {
  if (map.has(c5)) {
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.warn("registerHeadlessTask or registerCancellableHeadlessTask called multiple times for same key '" + c5 + "'");
  }
  const result = map.set(c5, arg1);
  const result1 = map1.set(c5, arg2);
}
let module_240 = _interopDefault(_mod240);
const module_278 = _interopDefault(_mod278);
const module_280 = _interopDefault(_mod280);
const HeadlessJsTaskSupport = _interopDefault(HeadlessJsTaskSupport2);
const module_283 = _interopDefault(_mod283);
const invariant = _interopDefault(invariant2);
let closure_8 = {};
let closure_9 = {};
const map = new Map();
const map1 = new Map();
function componentProviderInstrumentationHook(fn) {
  return fn();
}

export function setWrapperComponentProvider(arg0) {
  let closure_13 = arg0;
}
export function setRootViewStyleProvider(arg0) {
  let closure_14 = arg0;
}
export function registerConfig(arr) {
  const item = arr.forEach((run) => {
    if (run.run) {
      registerRunnable(run.appKey, run.run);
    } else {
      invariant.default(run.component != null, "AppRegistry.registerConfig(...): Every config is expected to set either `run` or `component`, but `%s` has neither.", run.appKey);
      registerComponent(run.appKey, run.component, run.section);
    }
  });
}
export { registerComponent };
export { registerRunnable };
export function registerSection(LogBox, arg1) {
  registerComponent(LogBox, arg1, true);
}
export function getAppKeys() {
  return Object.keys(closure_8);
}
export { getSectionKeys };
export function getSections() {
  const obj = {};
  const merged = Object.assign(closure_9);
  return obj;
}
export function getRunnable(arg0) {
  return closure_8[arg0];
}
export function getRegistry() {
  let obj2;
  const obj = { sections: getSectionKeys(), runnables: obj2 };
  obj2 = {};
  const merged = Object.assign(closure_8);
  return obj;
}
export function setComponentProviderInstrumentationHook(arg0) {
  let closure_12 = arg0;
}
export function runApplication(name, arg1, arg2) {
  if (name !== "LogBox") {
    const _HermesInternal = HermesInternal;
    const _console = console;
    console.log("Running \"" + name + "\"" + "");
  }
  invariant.default(closure_8[name], `${"\"" + name + "\" has not been registered. This can happen if:\n"}* Metro (the local dev server) is run from the wrong folder. Check if Metro is running, stop it and restart it in the current project.
  * A module failed to load due to an error and \`AppRegistry.registerComponent\` wasn't called.`);
  const _default = module_278.default;
  const obj = { name };
  _default.setActiveScene(obj);
  closure_8[name](arg1, coerceDisplayMode.coerceDisplayMode(arg2));
}
export function setSurfaceProps(c5, arg1, arg2) {
  if (c5 !== "LogBox") {
    const _JSON = JSON;
    const text = `Updating props for Surface "${c5}`;
    const _console = console;
    console.log(`${`Updating props for Surface "${c5}`}" with ${JSON.stringify(arg1)}`);
  }
  invariant.default(closure_8[c5], `${"\"" + c5 + "\" has not been registered. This can happen if:\n"}* Metro (the local dev server) is run from the wrong folder. Check if Metro is running, stop it and restart it in the current project.
  * A module failed to load due to an error and \`AppRegistry.registerComponent\` wasn't called.`);
  closure_8[c5](arg1, coerceDisplayMode.coerceDisplayMode(arg2));
}
export function unmountApplicationComponentAtRootTag(arg0) {
  const result = renderElement.unmountComponentAtNodeAndRemoveContainer(arg0);
}
export function registerHeadlessTask(c5, arg1) {
  registerCancellableHeadlessTask(c5, arg1, () => () => {

  });
}
export { registerCancellableHeadlessTask };
export function startHeadlessTask(arg0, c5, arg2) {
  let closure_0 = arg0;
  const value = map.get(c5);
  if (value) {
    const promise = value()(arg2);
    const nextPromise = promise.then(() => {
      if (HeadlessJsTaskSupport.default) {
        const _default = HeadlessJsTaskSupport.default;
        _default.notifyTaskFinished(closure_0);
      }
    });
    nextPromise.catch((error) => {
      console.error(error);
      if (HeadlessJsTaskSupport.default) {
        if (error instanceof module_280.default) {
          let _default = HeadlessJsTaskSupport.default;
          const notifyTaskRetryResult = _default.notifyTaskRetry(closure_0);
          notifyTaskRetryResult.then((result) => {
            const tmp = result;
            if (!tmp) {
              const _default = HeadlessJsTaskSupport.default;
              _default.notifyTaskFinished(closure_1_0);
            }
          });
        }
      }
    });
  } else {
    const tmp2 = globalThis;
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.warn("No task registered for key " + c5);
    if (HeadlessJsTaskSupport.default) {
      let _default = HeadlessJsTaskSupport.default;
      _default.notifyTaskFinished(arg0);
    }
  }
}
export function cancelHeadlessTask(arg0, c5) {
  const value = map1.get(c5);
  if (value) {
    value()();
  } else {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const self = this;
    const self2 = this;
    const error = new Error("No task canceller registered for key '" + c5 + "'");
    throw error;
  }
}
