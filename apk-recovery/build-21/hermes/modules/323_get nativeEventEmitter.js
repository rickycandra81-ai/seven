// Module ID: 323
// Function ID: 4656
// Name: get nativeEventEmitter
// Dependencies: [324, 327, 242, 103, 89, 83, 51, 130]

// Module 323 (get nativeEventEmitter)
import invariant2 from "invariant" /* 51 */;
import _mod83 from "module_83" /* 83 */;
import _mod103 from "module_103" /* 103 */;
import nullthrows2 from "nullthrows" /* 130 */;
import _mod242 from "module_242" /* 242 */;
import _mod324 from "module_324" /* 324 */;
import _mod327 from "module_327" /* 327 */;
import get_Version from "get Version" /* 89 */;

let closure_17, closure_18, tag;

function createNativeOperations() {
  let closure_14;
  let navigation;
  let sum;
  function _loop() {
    let closure_0;
    items = c2 + 1;
    obj[items[c2]] = function() {
      let immediate;
      let num;
      length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [closure_0, ...array];
      navigation.push.apply(items);
      const tmp3 = closure_2_19;
      if (tmp3) {
        const _clearImmediate = clearImmediate;
        clearImmediate(immediate);
        const _setImmediate = setImmediate;
        immediate = setImmediate(obj3.flushQueue);
      }
    };
  }
  function _loop2() {
    let closure_0;
    items = tmp;
    obj[items[sum1]] = function() {
      let immediate;
      let num;
      length = arguments.length;
      const self = this;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const tmp2 = nullthrows.default(_default)[array];
      let closure_1 = tmp2;
      const tmp3 = closure_2_10;
      if (!tmp3) {
        if (closure_2_11.length === 0) {
          const tmp5 = closure_2_19;
          if (tmp5) {
            closure_2_11.push(() => closure_1(...array));
            const _clearImmediate = clearImmediate;
            clearImmediate(immediate);
            const _setImmediate = setImmediate;
            immediate = setImmediate(obj3.flushQueue);
          } else {
            items = [];
            HermesBuiltin.arraySpread(items, array, 0);
            HermesBuiltin.apply(tmp2, items, undefined);
          }
        }
      }
      closure_2_11.push(() => closure_1(...array));
    };
  }
  let items = ["createAnimatedNode", "updateAnimatedNodeConfig", "getValue", "startListeningToAnimatedNodeValue", "stopListeningToAnimatedNodeValue", "connectAnimatedNodes", "disconnectAnimatedNodes", "startAnimatingNode", "stopAnimation", "setAnimatedNodeValue", "setAnimatedNodeOffset", "flattenAnimatedNodeOffset", "extractAnimatedNodeOffset", "connectAnimatedNodeToView", "disconnectAnimatedNodeFromView", "restoreDefaultValues", "dropAnimatedNode", "addAnimatedEventToView", "removeAnimatedEventFromView", "addListener", "removeListener"];
  const obj = {};
  const tmp = closure_13;
  if (tmp) {
    let num2 = 0;
    let c2 = 0;
    if (0 < items.length) {
      do {
        let tmp4 = _loop();
        sum = num2 + 1;
        c2 = sum;
        num2 = sum;
      } while (sum < items.length);
    }
  } else {
    let num = 0;
    let sum1 = 0;
    length = items.length;
    if (0 < length) {
      do {
        let tmp2 = _loop2();
        sum1 = num + 1;
        num = sum1;
      } while (sum1 < length);
    }
  }
  return obj;
}
function ensureGlobalEventEmitterListeners() {
  let tmp = closure_17;
  if (tmp) {
    const tmp2 = closure_18;
  }
  _default = module_103.default;
  closure_17 = _default.addListener("onNativeAnimatedModuleGetValue", (tag) => {
    tag = tag.tag;
    if (closure_1_15[tag]) {
      closure_1_15[tag](tag.value);
      delete closure_1_15[tag];
    }
  });
  const _default2 = module_103.default;
  closure_18 = _default2.addListener("onNativeAnimatedModuleAnimationFinished", (arg0) => {
    let tmp = arg0;
    if (!Array.isArray(arg0)) {
      const items = [arg0];
      tmp = items;
    }
    for (const item10013 of tmp) {
      let animationId = item10013.animationId;
      let tmp5 = closure_1_16[animationId];
      if (tmp5) {
        let tmp6Result = tmp6(tmp2);
        delete closure_1_16[animationId];
      }
      continue;
    }
  });
}
const module_324 = _interopDefault(_mod324);
const module_327 = _interopDefault(_mod327);
const module_242 = _interopDefault(_mod242);
const module_103 = _interopDefault(_mod103);
const module_83 = _interopNamespace(_mod83);
const invariant = _interopDefault(invariant2);
const nullthrows = _interopDefault(nullthrows2);
let _default = module_324.default;
if (_default == null) {
  _default = module_327.default;
}
let c6 = 1;
let c7 = 1;
const set = new Set();
let c10 = false;
let closure_11 = [];
let length = [];
let prop;
if (_default != null) {
  prop = _default.queueAndExecuteBatchedOperations;
}
let tmp8 = prop != null && module_83.animatedShouldUseSingleOp();
let closure_13 = tmp8;
let c14 = null;
let closure_15 = {};
let closure_16 = {};
let c17 = null;
let c18 = null;
const tmp9 = module_83.animatedShouldSignalBatch() || module_83.cxxNativeAnimatedEnabled();
let closure_19 = tmp9;
let closure_20 = createNativeOperations();
const obj3 = {
  getValue: tmp8 ? ((arg0, arg1) => {
    const tmp = arg1;
    if (tmp) {
      closure_15[arg0] = arg1;
    }
    const value = closure_20.getValue(arg0);
  }) : ((arg0, arg1) => {
    const value = closure_20.getValue(arg0, arg1);
  }),
  setWaitingForIdentifier(combined) {
    const tmp = closure_19;
    if (!tmp) {
      set.add(combined);
      c10 = true;
      if (module_83.animatedShouldDebounceQueueFlush()) {
        const tmp6 = c14;
        if (tmp6) {
          const _clearImmediate = clearImmediate;
          clearImmediate(c14);
        }
      }
    }
  },
  unsetWaitingForIdentifier(combined) {
    const tmp = closure_19;
    if (!tmp) {
      set.delete(combined);
      if (set.size === 0) {
        c10 = false;
        obj3.disableQueue();
      }
    }
  },
  disableQueue() {
    let closure_14;
    let immediate;
    invariant.default(_default, "Native animated module is not available");
    if (module_83.animatedShouldDebounceQueueFlush()) {
      const _clearImmediate = clearImmediate;
      clearImmediate(immediate);
      const _setImmediate = setImmediate;
      immediate = setImmediate(obj3.flushQueue);
    } else {
      obj3.flushQueue();
    }
  },
  flushQueue: tmp8 ? (() => {
    invariant.default(_default, "Native animated module is not available");
    c14 = null;
    if (length.length !== 0) {
      ensureGlobalEventEmitterListeners();
      const tmp4 = _default;
      if (_default != null) {
        const queueAndExecuteBatchedOperations = tmp4.queueAndExecuteBatchedOperations;
        if (queueAndExecuteBatchedOperations != null) {
          const result = queueAndExecuteBatchedOperations(length);
        }
      }
      length.length = 0;
    }
  }) : (() => {
    invariant.default(_default, "Native animated module is not available");
    c14 = null;
    if (closure_11.length !== 0) {
      let num;
      const tmp2 = _default;
      if (_default != null) {
        const startOperationBatch = tmp2.startOperationBatch;
        if (startOperationBatch != null) {
          startOperationBatch();
        }
      }
      length = closure_11.length;
      for (let num = 0; num < length; num = num + 1) {
        let tmp6 = closure_11[num]();
      }
      closure_11.length = 0;
      const tmp8 = _default;
      if (_default != null) {
        const finishOperationBatch = tmp8.finishOperationBatch;
        if (finishOperationBatch != null) {
          finishOperationBatch();
        }
      }
    }
  }),
  createAnimatedNode(newNodeTag, __getNativeConfigResult) {
    const animatedNode = closure_20.createAnimatedNode(newNodeTag, __getNativeConfigResult);
  },
  updateAnimatedNodeConfig(self, self2) {
    const updateAnimatedNodeConfig = closure_20.updateAnimatedNodeConfig;
    if (updateAnimatedNodeConfig != null) {
      const result = updateAnimatedNodeConfig(self, self2);
    }
  },
  startListeningToAnimatedNodeValue(__getNativeTagResult) {
    const result = closure_20.startListeningToAnimatedNodeValue(__getNativeTagResult);
  },
  stopListeningToAnimatedNodeValue(arg0) {
    const result = closure_20.stopListeningToAnimatedNodeValue(arg0);
  },
  connectAnimatedNodes(arg0, arg1) {
    closure_20.connectAnimatedNodes(arg0, arg1);
  },
  disconnectAnimatedNodes(arg0, arg1) {
    const result = closure_20.disconnectAnimatedNodes(arg0, arg1);
  },
  startAnimatingNode: tmp8 ? ((arg0, arg1, arg2, arg3) => {
    const tmp = arg3;
    if (tmp) {
      closure_16[arg0] = arg3;
    }
    closure_20.startAnimatingNode(arg0, arg1, arg2);
  }) : ((arg0, arg1, arg2, arg3) => {
    closure_20.startAnimatingNode(arg0, arg1, arg2, arg3);
  }),
  stopAnimation(arg0) {
    closure_20.stopAnimation(arg0);
  },
  setAnimatedNodeValue(self, _startingValue) {
    closure_20.setAnimatedNodeValue(self, _startingValue);
  },
  setAnimatedNodeOffset(self, _offset) {
    const result = closure_20.setAnimatedNodeOffset(self, _offset);
  },
  flattenAnimatedNodeOffset(self) {
    const result = closure_20.flattenAnimatedNodeOffset(self);
  },
  extractAnimatedNodeOffset(self) {
    const result = closure_20.extractAnimatedNodeOffset(self);
  },
  connectAnimatedNodeToView(self, findNodeHandleResult) {
    const result = closure_20.connectAnimatedNodeToView(self, findNodeHandleResult);
  },
  disconnectAnimatedNodeFromView(self, connectedViewTag) {
    const result = closure_20.disconnectAnimatedNodeFromView(self, connectedViewTag);
  },
  restoreDefaultValues(self) {
    const restoreDefaultValues = closure_20.restoreDefaultValues;
    if (restoreDefaultValues != null) {
      restoreDefaultValues(self);
    }
  },
  dropAnimatedNode(__nativeTag) {
    closure_20.dropAnimatedNode(__nativeTag);
  },
  addAnimatedEventToView(arg0, arg1, item) {
    const result = closure_20.addAnimatedEventToView(arg0, arg1, item);
  },
  removeAnimatedEventFromView(arg0, arg1, animatedValueTag) {
    const result = closure_20.removeAnimatedEventFromView(arg0, arg1, animatedValueTag);
  }
};
let c22 = false;
const obj4 = {
  API: obj3,
  generateNewNodeTag() {
    let closure_6 = tmp + 1;
    return +closure_6;
  },
  generateNewAnimationId() {
    let closure_7 = tmp + 1;
    return +closure_7;
  },
  assertNativeAnimatedModule() {
    invariant.default(_default, "Native animated module is not available");
  },
  shouldUseNativeDriver(useNativeDriver) {
    if (useNativeDriver.useNativeDriver == null) {
      const _console = console;
      console.warn("Animated: `useNativeDriver` was not specified. This is a required option and must be explicitly set to `true` or `false`");
    }
    if (useNativeDriver.useNativeDriver === true) {
      const tmp3 = _default;
      if (!tmp3) {
        const tmp4 = c22;
        if (!tmp4) {
          const _console2 = console;
          console.warn("Animated: `useNativeDriver` is not supported because the native animated module is missing. Falling back to JS-based animation. To resolve this, add `RCTAnimation` module to this app, or remove `useNativeDriver`. Make sure to run `bundle exec pod install` first. Read more about autolinking: https://github.com/react-native-community/cli/blob/master/docs/autolinking.md");
          c22 = true;
        }
        return false;
      }
    }
    return useNativeDriver.useNativeDriver || false;
  },
  shouldSignalBatch: tmp9,
  transformDataType(item) {
    if (typeof item !== "string") {
      return item;
    } else if (item.endsWith("deg")) {
      const _parseFloat2 = parseFloat;
      const _Math = Math;
      const tmp4 = parseFloat(item) || 0;
      return tmp4 * Math.PI / 180;
    } else if (item.endsWith("rad")) {
      const _parseFloat = parseFloat;
      const tmp2 = parseFloat(item) || 0;
      return tmp2;
    } else {
      return item;
    }
  }
};
Object.defineProperty(obj4, "nativeEventEmitter", {
  get: function() {
    let _default1;
    const tmp = _default1;
    if (!tmp) {
      const prototype = _default.prototype;
      const self = this;
      const self2 = this;
      _default1 = new _default(null);
    }
    return _default1;
  },
  set: undefined
});

export default obj4;
