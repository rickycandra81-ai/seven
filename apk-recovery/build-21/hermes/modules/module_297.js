// Module ID: 297
// Function ID: 3907
// Dependencies: [190, 154, 114, 294]

// Module 297
import module_190 from "module_190" /* 190 */;
import get_BatchedBridge_mod from "get BatchedBridge" /* 154 */;
import react from "react" /* 114 */;
import module_294 from "module_294" /* 294 */;

let _null, _null10, _null12, _null2, _null4, _null6, _null7, _null9, closure_102, closure_117, closure_129, closure_130, closure_136, closure_137, closure_141, closure_148, closure_149, closure_154, closure_157, closure_168, closure_169, closure_170, closure_172, closure_188, closure_36, closure_75, closure_81, closure_98;

let closure_56;
let closure_57;
let closure_58;
let closure_59;
let closure_60;
let closure_61;
let closure_62;
let closure_63;
let closure_64;
let closure_65;
let closure_66;
let closure_94;
let closure_95;
let obj10;
let obj7;
let tmp;
let tmp15;
let tmp27;
let tmp32;
function describeBuiltInComponentFrame(arg0) {
  let str5;
  if (undefined !== str3) {
    return "\n" + str3 + arg0 + str5;
  } else {
    try {
      const _Error = Error;
      throw Error();
    } catch (tmp2) {
      const str = tmp2.stack;
      const str2 = str.trim();
      const match = str2.match(/\n( *(at )?)/);
      let tmp6 = match;
      const tmp3 = tmp2;
      if (tmp6) {
        tmp6 = tmp5[1];
      }
      const stack = tmp3.stack;
      str5 = " (<anonymous>)";
      if (-1 >= stack.indexOf("\n    at")) {
        const stack1 = tmp2.stack;
        let str7 = "";
        if (-1 < stack1.indexOf("@")) {
          str7 = "@unknown:0:0";
        }
        str5 = str7;
      }
    }
  }
}
function describeNativeComponentFrame(displayName, arg1) {
  let closure_1 = arg1;
  if (displayName) {
    let tmp = c6;
    if (!tmp) {
      c6 = true;
      const _Error = Error;
      const _Error2 = Error;
      Error.prepareStackTrace = undefined;
      try {
        const obj = {
          DetermineComponentFrameRoot() {
                  try {
                    const tmp = closure_1;
                    if (tmp) {
                      class Fake {
                        constructor() {
                          throw Error();
                        }
                      }
                      const _Object = Object;
                      const obj2 = {
                        set() {
                              throw Error();
                            }
                      };
                      Object.defineProperty(Fake.prototype, "props", obj2);
                      const _Reflect = Reflect;
                      if ("object" === typeof Reflect) {
                        class Fake {
                          constructor() {
                            throw Error();
                          }
                        }
                        if (Reflect.construct) {
                          class Fake {
                            constructor() {
                              throw Error();
                            }
                          }
                        }
                        return [null, null];
                      }
                      try {
                        class Fake {
                          constructor() {
                            throw Error();
                          }
                        }
                        Fake.call();
                        displayName.call(Fake.prototype);
                      } catch (err) {
                      }
                    } else {
                      class Fake {
                        constructor() {
                          throw Error();
                        }
                      }
                    }
                  } catch (err) {
                    class Fake {
                      constructor() {
                        throw Error();
                      }
                    }
                  }
                }
        };
        let obj2 = obj;
        obj.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        let _Object = Object;
        const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(obj.DetermineComponentFrameRoot, "name");
        let configurable = ownPropertyDescriptor;
        if (configurable) {
          configurable = tmp4.configurable;
        }
        if (configurable) {
          const _Object2 = Object;
          const obj3 = { value: "DetermineComponentFrameRoot" };
          Object.defineProperty(obj2.DetermineComponentFrameRoot, "name", obj3);
        }
        const result = obj2.DetermineComponentFrameRoot();
        const first = result[0];
        if (first) {
          const tmp11 = result[1];
          if (tmp11) {
            const parts = str3.split("\n");
            const parts1 = str4.split("\n");
            let num3 = 0;
            let num4 = 0;
            if (0 < parts.length) {
              obj4 = parts[num3];
              if (!obj4.includes("DetermineComponentFrameRoot")) {
                const sum = num3 + 1;
                num3 = sum;
                while (sum < parts.length) {
                  obj5 = arr2[num3];
                  if (obj5.includes("DetermineComponentFrameRoot")) {
                    break;
                  }
                }
              }
            }
            if (num4 < parts1.length) {
              obj6 = parts1[num4];
              if (!obj6.includes("DetermineComponentFrameRoot")) {
                const sum1 = num4 + 1;
                num4 = sum1;
                while (sum1 < parts1.length) {
                  let obj7 = parts1[num4];
                  if (obj7.includes("DetermineComponentFrameRoot")) {
                    break;
                  }
                }
              }
            }
            if (num3 === parts.length) {
              const diff = arr2.length - 1;
              num3 = diff;
              num4 = parts1.length - 1;
              if (1 <= diff) {
                if (0 <= num4) {
                  if (parts[num3] !== parts1[num4]) {
                    num4 = num4 - 1;
                    while (1 <= num3) {
                      if (0 > num4) {
                        break;
                      } else if (arr2[num3] === parts1[num4]) {
                        break;
                      }
                    }
                  }
                }
              }
            }
            if (1 <= num3) {
              if (0 <= num4) {
                while (parts[num3] === parts1[num4]) {
                  let diff1 = num3 - 1;
                  num3 = diff1;
                  num4 = num4 - 1;
                }
                if (1 !== num3) {
                  num3 = num3 - 1;
                  const diff2 = num4 - 1;
                  num4 = diff2;
                  while (0 <= diff2) {
                    if (arr2[num3] !== parts1[num4]) {
                      break;
                    }
                  }
                  let str11 = `
  ${str8.replace(" at new ", " at ")}`;
                  displayName = displayName.displayName && `
  ${str8.replace(" at new ", " at ")}`.includes("<anonymous>");
                  if (displayName) {
                    str11 = str11.replace("<anonymous>", displayName.displayName);
                  }
                  c6 = false;
                  const _Error4 = Error;
                  Error.prepareStackTrace = prepareStackTrace;
                  return str11;
                }
              }
            }
          }
        }
        c6 = false;
        const _Error3 = Error;
        Error.prepareStackTrace = prepareStackTrace;
        let str6 = "";
        let str7 = "";
        if (displayName) {
          const name = displayName.displayName || displayName.name;
          str7 = name;
        }
        if (str7) {
          str6 = describeBuiltInComponentFrame(tmp73);
        }
        return str6;
      } catch (tmp80) {
        c6 = false;
        const _Error5 = Error;
        Error.prepareStackTrace = prepareStackTrace;
        throw tmp80;
      }
    }
  }
  return "";
}
function describeFiber(tag) {
  let tmp10;
  let tmp5;
  switch (tag.tag) {
    case 0:
    {
      tmp5 = describeNativeComponentFrame(tag.type, false);
      return tmp5;
    }
    case 1:
    {
      return describeNativeComponentFrame(tag.type, true);
    }
    case 2:
    {
      return "";
    }
    case 3:
    {
      return "";
    }
    case 4:
    {
      return "";
    }
    case 5:
    {
      tmp10 = describeBuiltInComponentFrame(tag.type);
      return tmp10;
    }
    case 6:
    {
      return "";
    }
    case 7:
    {
      return "";
    }
    case 8:
    {
      return "";
    }
    case 9:
    {
      return "";
    }
    case 10:
    {
      return "";
    }
    case 11:
    {
      return describeNativeComponentFrame(tag.type.render, false);
    }
    case 12:
    {
      return "";
    }
    case 13:
    {
      return describeBuiltInComponentFrame("Suspense");
    }
    case 14:
    {
      return "";
    }
    case 15:
    {
      tmp5 = describeNativeComponentFrame(tag.type, false);
      return tmp5;
    }
    case 16:
    {
      return describeBuiltInComponentFrame("Lazy");
    }
    case 17:
    {
      return "";
    }
    case 18:
    {
      return "";
    }
    case 19:
    {
      return describeBuiltInComponentFrame("SuspenseList");
    }
    case 20:
    {
      return "";
    }
    case 21:
    {
      return "";
    }
    case 22:
    {
      return "";
    }
    case 23:
    {
      return "";
    }
    case 24:
    {
      return "";
    }
    case 25:
    {
      return "";
    }
    case 26:
    {
      tmp10 = describeBuiltInComponentFrame(tag.type);
      return tmp10;
    }
    case 27:
    {
      tmp10 = describeBuiltInComponentFrame(tag.type);
      return tmp10;
    }
    case 28:
    {
      return "";
    }
    case 29:
    {
      return "";
    }
    case 30:
    {
      return "";
    }
    case 31:
    {
      return describeBuiltInComponentFrame("Activity");
    }
    default:
    {
      return "";
    }
  }
}
function getStackByFiberInDevAndProd(arg0) {
  let _return = arg0;
  try {
    let str = "";
    do {
      str = `${describeFiber(_return)}`;
      _return = _return.return;
    } while (tmp4);
    return str;
  } catch (error) {
    return "\nError generating stack: " + error.message + "\n" + error.stack;
  }
}
function getIteratorFn(iterable) {
  if (null !== iterable) {
    if ("object" === typeof iterable) {
      const prop = iterator && iterable[iterator] || iterable[Symbol.iterator];
      let tmp3 = null;
      if ("function" === typeof prop) {
        tmp3 = prop;
      }
      return tmp3;
    }
  }
  return null;
}
function getComponentNameFromType($$typeof) {
  let _init;
  let _payload;
  let displayName;
  let render;
  if (null == $$typeof) {
    return null;
  } else if ("function" === typeof $$typeof) {
    let tmp29 = null;
    if ($$typeof.$$typeof !== closure_24) {
      tmp29 = $$typeof.displayName || $$typeof.name || null;
    }
    return tmp29;
  } else if ("string" === typeof $$typeof) {
    return $$typeof;
  } else if (closure_10 === $$typeof) {
    return "Fragment";
  } else if (closure_12 === $$typeof) {
    return "Profiler";
  } else if (closure_11 === $$typeof) {
    return "StrictMode";
  } else if (closure_17 === $$typeof) {
    return "Suspense";
  } else if (closure_18 === $$typeof) {
    return "SuspenseList";
  } else if (closure_21 === $$typeof) {
    return "Activity";
  } else {
    if ("object" === typeof $$typeof) {
      $$typeof = $$typeof.$$typeof;
      if (closure_9 === $$typeof) {
        return "Portal";
      } else if (closure_15 === $$typeof) {
        return ($$typeof.displayName || "Context") + ".Provider";
      } else if (closure_14 === $$typeof) {
        return ($$typeof._context.displayName || "Context") + ".Consumer";
      } else if (closure_16 === $$typeof) {
        ({ render, displayName } = $$typeof);
        let tmp16 = displayName;
        if (!tmp16) {
          let str = "ForwardRef";
          if ("" !== (render.displayName || render.name || "")) {
            str = `${"ForwardRef(" + tmp19})`;
          }
          tmp16 = str;
        }
        return tmp16;
      } else if (closure_19 === $$typeof) {
        let tmp14;
        if (null !== ($$typeof.displayName || null)) {
          tmp14 = tmp10;
        } else {
          tmp14 = getComponentNameFromType($$typeof.type) || "Memo";
        }
        return tmp14;
      } else if (closure_20 === $$typeof) {
        ({ _payload, _init } = $$typeof);
        try {
          return getComponentNameFromType(_init(_payload));
        } catch (err) {
        }
      }
    }
    return null;
  }
}
function executeDispatch(arg0, fn, _dispatchInstances) {
  let closure_26;
  arg0.currentTarget = getNodeFromInstance(_dispatchInstances);
  try {
    fn(arg0);
    arg0.currentTarget = null;
  } catch (tmp4) {
    const tmp5 = c25;
    if (!tmp5) {
      c25 = true;
      c26 = tmp4;
    }
  }
}
function executeDirectDispatch(_dispatchListeners) {
  _dispatchListeners = _dispatchListeners._dispatchListeners;
  const _dispatchInstances = _dispatchListeners._dispatchInstances;
  if (isArray(_dispatchListeners)) {
    const _Error = Error;
    throw Error("Invalid `event`.");
  } else {
    let tmp2 = null;
    if (_dispatchListeners) {
      tmp2 = getNodeFromInstance(_dispatchInstances);
    }
    _dispatchListeners.currentTarget = tmp2;
    let _dispatchListenersResult = null;
    if (_dispatchListeners) {
      _dispatchListenersResult = _dispatchListeners(_dispatchListeners);
    }
    _dispatchListeners.currentTarget = null;
    _dispatchListeners._dispatchListeners = null;
    _dispatchListeners._dispatchInstances = null;
    return _dispatchListenersResult;
  }
}
function functionThatReturnsTrue() {
  return true;
}
function functionThatReturnsFalse() {
  return false;
}
class SyntheticEvent {
  constructor(dispatchConfig, _targetInst, nativeEvent, target) {
    let defaultPrevented;
    const self = this;
    this.dispatchConfig = dispatchConfig;
    this._targetInst = _targetInst;
    this.nativeEvent = nativeEvent;
    this._dispatchListeners = null;
    this._dispatchInstances = null;
    const Interface = this.constructor.Interface;
    for (const key10012 in Interface) {
      if (!Interface.hasOwnProperty(key10012)) {
        continue;
      } else {
        let tmp = Interface[key10012];
        if (tmp) {
          self[key10012] = tmp(nativeEvent);
          continue;
        } else {
          if ("target" === key10012) {
            self.target = target;
            continue;
          } else {
            self[key10012] = nativeEvent[key10012];
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    }
    if (null != nativeEvent.defaultPrevented) {
      defaultPrevented = nativeEvent.defaultPrevented;
    } else {
      defaultPrevented = false === nativeEvent.returnValue;
    }
    self.isDefaultPrevented = defaultPrevented ? functionThatReturnsTrue : functionThatReturnsFalse;
    self.isPropagationStopped = functionThatReturnsFalse;
    return self;
  }
}
function createOrGetPooledEvent(baseState, item10030, self, arg3) {
  self = this;
  if (this.eventPool.length) {
    const eventPool = self.eventPool;
    const arr = eventPool.pop();
    self.call(arr, baseState, item10030, self, arg3);
    return arr;
  } else {
    const prototype = self.prototype;
    const self2 = this;
    const self3 = this;
    const _self = new self(baseState, item10030, self, arg3);
    return _self;
  }
}
function releasePooledEvent(destructor) {
  const self = this;
  if (destructor instanceof this) {
    destructor.destructor();
    if (10 > self.eventPool.length) {
      const eventPool = self.eventPool;
      eventPool.push(destructor);
    }
  } else {
    const _Error = Error;
    throw Error("Trying to release an event instance into a pool of a different type.");
  }
}
function addEventPoolingTo(SyntheticEvent) {
  SyntheticEvent.getPooled = createOrGetPooledEvent;
  SyntheticEvent.eventPool = [];
  SyntheticEvent.release = releasePooledEvent;
}
function isStartish(arg0) {
  return "topTouchStart" === arg0;
}
function isMoveish(arg0) {
  return "topTouchMove" === arg0;
}
function timestampForTouch(timeStamp) {
  return timeStamp.timeStamp || timeStamp.timestamp;
}
function getTouchIdentifier(identifier) {
  identifier = identifier.identifier;
  if (null == identifier) {
    const _Error = Error;
    throw Error("Touch object is missing identifier.");
  } else {
    return identifier;
  }
}
function recordTouchStart(arg0) {
  const tmp = getTouchIdentifier(arg0);
  if (items3[tmp]) {
    items3[tmp].touchActive = true;
    ({ pageX: tmp2.startPageX, pageY: tmp2.startPageY } = arg0);
    items3[tmp].startTimeStamp = timestampForTouch(arg0);
    ({ pageX: tmp2.currentPageX, pageY: tmp2.currentPageY } = arg0);
    items3[tmp].currentTimeStamp = timestampForTouch(arg0);
    ({ pageX: tmp2.previousPageX, pageY: tmp2.previousPageY } = arg0);
    items3[tmp].previousTimeStamp = timestampForTouch(arg0);
  } else {
    const obj = { touchActive: true, startTimeStamp: timestampForTouch(arg0), currentTimeStamp: timestampForTouch(arg0), previousTimeStamp: timestampForTouch(arg0) };
    ({ pageX: obj.startPageX, pageY: obj.startPageY } = arg0);
    ({ pageX: obj.currentPageX, pageY: obj.currentPageY } = arg0);
    ({ pageX: obj.previousPageX, pageY: obj.previousPageY } = arg0);
    items3[tmp] = obj;
  }
  obj4.mostRecentTimeStamp = timestampForTouch(arg0);
}
function recordTouchMove(arg0) {
  const tmp = items3[getTouchIdentifier(undefined, arg0)];
  if (tmp) {
    tmp.touchActive = true;
    ({ currentPageX: tmp.previousPageX, currentPageY: tmp.previousPageY, currentTimeStamp: tmp.previousTimeStamp } = tmp);
    ({ pageX: tmp.currentPageX, pageY: tmp.currentPageY } = arg0);
    tmp.currentTimeStamp = timestampForTouch(arg0);
    obj4.mostRecentTimeStamp = timestampForTouch(arg0);
  }
}
function recordTouchEnd(arg0) {
  const tmp = items3[getTouchIdentifier(undefined, arg0)];
  if (tmp) {
    tmp.touchActive = false;
    ({ currentPageX: tmp.previousPageX, currentPageY: tmp.previousPageY, currentTimeStamp: tmp.previousTimeStamp } = tmp);
    ({ pageX: tmp.currentPageX, pageY: tmp.currentPageY } = arg0);
    tmp.currentTimeStamp = timestampForTouch(arg0);
    obj4.mostRecentTimeStamp = timestampForTouch(arg0);
  }
}
function accumulate(arr, c5) {
  if (null == c5) {
    const _Error = Error;
    throw Error("Accumulated items must not be null or undefined.");
  } else {
    let tmp = c5;
    if (null != arr) {
      let combined;
      if (isArray(arr)) {
        combined = arr.concat(c5);
      } else if (isArray(c5)) {
        const items = [arr];
        combined = items.concat(c5);
      } else {
        combined = [arr, c5];
      }
      tmp = combined;
    }
    return tmp;
  }
}
function accumulateInto(arg0, c5) {
  if (null == c5) {
    const _Error = Error;
    throw Error("Accumulated items must not be null or undefined.");
  } else if (null == arg0) {
    return c5;
  } else {
    const tmp2 = isArray(arg0);
    const tmp4 = isArray(c5);
    if (tmp2) {
      push = arg0.push;
      if (tmp4) {
        push.apply(arg0, c5);
        return arg0;
      } else {
        push(c5);
        return arg0;
      }
    } else {
      let combined;
      if (tmp4) {
        const items = [arg0];
        combined = items.concat(c5);
      } else {
        combined = [arg0, c5];
      }
      return combined;
    }
  }
}
function forEachAccumulated(arr, call, arg2) {
  if (Array.isArray(arr)) {
    const item = arr.forEach(call, undefined);
  } else if (arr) {
    call.call(undefined, arr);
  }
}
function changeResponder(arg0, arg1) {
  let closure_35 = arg0;
  if (null !== obj6.GlobalResponderHandler) {
    const GlobalResponderHandler = obj6.GlobalResponderHandler;
    GlobalResponderHandler.onChange(tmp, arg0, arg1);
  }
}
function getParent$1(arg0) {
  let tmp = arg0;
  const _return = tmp.return;
  while (_return) {
    tmp = _return;
    if (5 === _return.tag) {
      break;
    }
  }
  let tmp2 = null;
  if (_return) {
    tmp2 = _return;
  }
  return tmp2;
}
function traverseTwoPhase$1(arg0, fn, arg2) {
  let length;
  let tmp7;
  let tmp = arg0;
  const items = [];
  if (arg0) {
    do {
      let arr = items.push(tmp);
      tmp = getParent$1(tmp);
    } while (tmp);
  }
  let diff = tmp4 - 1;
  if (0 < +items.length) {
    do {
      let tmp6 = fn(items[diff], "captured", arg2);
      tmp7 = +diff;
      diff = tmp7 - 1;
    } while (0 < tmp7);
  }
  let num = 0;
  if (0 < items.length) {
    do {
      let tmp8 = fn(items[num], "bubbled", arg2);
      num = num + 1;
      length = items.length;
    } while (num < length);
  }
}
function getListener$1(stateNode, got) {
  stateNode = stateNode.stateNode;
  if (null === stateNode) {
    return null;
  } else {
    const tmp2 = getFiberCurrentPropsFromNode$1(stateNode);
    if (null === tmp2) {
      return null;
    } else {
      if (tmp2[got]) {
        if ("function" !== typeof tmp2[got]) {
          const _Error = Error;
          throw Error("Expected `" + got + "` listener to be a function, instead got a value of `" + typeof tmp2[got] + "` type.");
        }
      }
      return tmp2[got];
    }
  }
}
function accumulateDirectionalDispatches$1(arg0, arg1, _dispatchListeners) {
  const tmp = getListener$1(arg0, _dispatchListeners.dispatchConfig.phasedRegistrationNames[arg1]);
  if (tmp) {
    _dispatchListeners._dispatchListeners = accumulateInto(_dispatchListeners._dispatchListeners, tmp);
    _dispatchListeners._dispatchInstances = accumulateInto(_dispatchListeners._dispatchInstances, arg0);
  }
}
function accumulateDirectDispatchesSingle$1(dispatchConfig) {
  const tmp = dispatchConfig;
  if (tmp) {
    if (dispatchConfig.dispatchConfig.registrationName) {
      const _targetInst = dispatchConfig._targetInst;
      if (_targetInst) {
        if (dispatchConfig) {
          if (dispatchConfig.dispatchConfig.registrationName) {
            const tmp3 = getListener$1(_targetInst, dispatchConfig.dispatchConfig.registrationName);
            if (tmp3) {
              dispatchConfig._dispatchListeners = accumulateInto(dispatchConfig._dispatchListeners, tmp3);
              dispatchConfig._dispatchInstances = accumulateInto(dispatchConfig._dispatchInstances, _targetInst);
            }
          }
        }
      }
    }
  }
}
function accumulateTwoPhaseDispatchesSingleSkipTarget(dispatchConfig) {
  const tmp = dispatchConfig;
  if (tmp) {
    if (dispatchConfig.dispatchConfig.phasedRegistrationNames) {
      const _targetInst = dispatchConfig._targetInst;
      let tmp2 = null;
      if (_targetInst) {
        tmp2 = getParent$1(_targetInst);
      }
      traverseTwoPhase$1(tmp2, accumulateDirectionalDispatches$1, dispatchConfig);
    }
  }
}
function accumulateTwoPhaseDispatchesSingle$1(dispatchConfig) {
  const tmp = dispatchConfig && dispatchConfig.dispatchConfig.phasedRegistrationNames;
  if (tmp) {
    traverseTwoPhase$1(dispatchConfig._targetInst, accumulateDirectionalDispatches$1, dispatchConfig);
  }
}
function recomputePluginOrdering() {
  const tmp4 = closure_39;
  if (tmp4) {
    const keys = Object.keys();
    if (keys !== undefined) {
      while (keys[tmp2] !== undefined) {
        let tmp38 = obj8[tmp15];
        let index = closure_39.indexOf(tmp15);
        if (-1 >= index) {
          let tmp35 = globalThis;
          let _Error4 = Error;
          let str8 = "`.";
          let str9 = "EventPluginRegistry: Cannot inject event plugins that do not exist in the plugin ordering, `";
          throw Error("EventPluginRegistry: Cannot inject event plugins that do not exist in the plugin ordering, `" + (tmp15 + "`."));
        } else {
          if (closure_41[index]) {
            continue;
          } else if (tmp38.extractEvents) {
            closure_41[index] = tmp38;
            let eventTypes = tmp38.eventTypes;
            let keys1 = Object.keys();
            if (keys1 === undefined) {
              continue;
            } else {
              let tmp24 = keys1[tmp];
              while (tmp24 !== undefined) {
                let tmp43 = eventTypes[tmp24];
                if (closure_42.hasOwnProperty(tmp24)) {
                  let tmp34 = globalThis;
                  let _Error3 = Error;
                  let str6 = "`.";
                  let str7 = "EventPluginRegistry: More than one plugin attempted to publish the same event name, `";
                  throw Error("EventPluginRegistry: More than one plugin attempted to publish the same event name, `" + (tmp24 + "`."));
                } else {
                  let flag;
                  closure_42[tmp24] = tmp43;
                  let phasedRegistrationNames = tmp43.phasedRegistrationNames;
                  if (phasedRegistrationNames) {
                    flag = true;
                    let keys2 = Object.keys();
                    if (keys2 !== undefined) {
                      flag = true;
                      let tmp30 = keys2[tmp3];
                      while (tmp30 !== undefined) {
                        if (!phasedRegistrationNames.hasOwnProperty(tmp30)) {
                          continue;
                        } else {
                          let tmp32 = publishRegistrationName(phasedRegistrationNames[tmp30], tmp38);
                          continue;
                        }
                        continue;
                      }
                    }
                  } else {
                    flag = false;
                    if (tmp43.registrationName) {
                      let tmp27 = publishRegistrationName(tmp43.registrationName, tmp38);
                      flag = true;
                    }
                  }
                  if (flag) {
                    continue;
                  } else {
                    let tmp33 = globalThis;
                    let _Error2 = Error;
                    let str3 = "EventPluginRegistry: Failed to publish event `";
                    let str4 = "` for plugin `";
                    let str5 = "`.";
                    throw Error("EventPluginRegistry: Failed to publish event `" + tmp24 + "` for plugin `" + tmp15 + "`.");
                  }
                }
              }
            }
            continue;
          } else {
            let tmp16 = globalThis;
            let _Error = Error;
            let str = "` does not.";
            let str2 = "EventPluginRegistry: Event plugins must implement an `extractEvents` method, but `";
            throw Error("EventPluginRegistry: Event plugins must implement an `extractEvents` method, but `" + (tmp15 + "` does not."));
          }
          continue;
        }
      }
    }
  }
}
function publishRegistrationName(registration, arg1) {
  if (closure_43[registration]) {
    const _Error = Error;
    throw Error("EventPluginRegistry: More than one plugin attempted to publish the same registration name, `" + (registration + "`."));
  } else {
    closure_43[registration] = arg1;
  }
}
function getListener(stateNode, got) {
  stateNode = stateNode.stateNode;
  if (null === stateNode) {
    return null;
  } else {
    const tmp2 = getFiberCurrentPropsFromNode$1(stateNode);
    if (null === tmp2) {
      return null;
    } else {
      if (tmp2[got]) {
        if ("function" !== typeof tmp2[got]) {
          const _Error = Error;
          throw Error("Expected `" + got + "` listener to be a function, instead got a value of `" + typeof tmp2[got] + "` type.");
        }
      }
      return tmp2[got];
    }
  }
}
function accumulateDirectionalDispatches(arg0, arg1, _dispatchListeners) {
  const tmp = getListener(arg0, _dispatchListeners.dispatchConfig.phasedRegistrationNames[arg1]);
  if (tmp) {
    _dispatchListeners._dispatchListeners = accumulateInto(_dispatchListeners._dispatchListeners, tmp);
    _dispatchListeners._dispatchInstances = accumulateInto(_dispatchListeners._dispatchInstances, arg0);
  }
}
function traverseTwoPhase(arg0, fn, arg2, arg3) {
  let length;
  let tmp8;
  let tmp = arg0;
  const items = [];
  if (arg0) {
    items.push(tmp);
    let tmp3 = tmp;
    do {
      let _return = tmp3.return;
      while (_return) {
        tmp3 = _return;
        if (5 === _return.tag) {
          break;
        }
      }
      let tmp4 = null;
      if (_return) {
        tmp4 = _return;
      }
      tmp = tmp4;
    } while (tmp);
  }
  let diff = tmp5 - 1;
  if (0 < +items.length) {
    do {
      let tmp7 = fn(items[diff], "captured", arg2);
      tmp8 = +diff;
      diff = tmp8 - 1;
    } while (0 < tmp8);
  }
  const tmp9 = arg3;
  if (tmp9) {
    fn(items[0], "bubbled", arg2);
  } else {
    let num = 0;
    if (0 < items.length) {
      do {
        let tmp10 = fn(items[num], "bubbled", arg2);
        num = num + 1;
        length = items.length;
      } while (num < length);
    }
  }
}
function accumulateTwoPhaseDispatchesSingle(dispatchConfig) {
  const tmp = dispatchConfig && dispatchConfig.dispatchConfig.phasedRegistrationNames;
  if (tmp) {
    traverseTwoPhase(dispatchConfig._targetInst, accumulateDirectionalDispatches, dispatchConfig, false);
  }
}
function accumulateDirectDispatchesSingle(dispatchConfig) {
  const tmp = dispatchConfig;
  if (tmp) {
    if (dispatchConfig.dispatchConfig.registrationName) {
      const _targetInst = dispatchConfig._targetInst;
      if (_targetInst) {
        if (dispatchConfig) {
          if (dispatchConfig.dispatchConfig.registrationName) {
            const tmp3 = getListener(_targetInst, dispatchConfig.dispatchConfig.registrationName);
            if (tmp3) {
              dispatchConfig._dispatchListeners = accumulateInto(dispatchConfig._dispatchListeners, tmp3);
              dispatchConfig._dispatchInstances = accumulateInto(dispatchConfig._dispatchInstances, _targetInst);
            }
          }
        }
      }
    }
  }
}
function getInstanceFromTag(target) {
  const tmp = map.get(target) || null;
  return tmp;
}
function batchedUpdatesImpl(fn, arg1) {
  return fn(arg1);
}
function batchedUpdates$1(fn, arg1) {
  const tmp = c48;
  if (tmp) {
    return fn(arg1);
  } else {
    c48 = true;
    try {
      c48 = false;
      return batchedUpdatesImpl(fn, arg1);
    } catch (tmp5) {
      c48 = false;
      throw tmp5;
    }
  }
}
function executeDispatchesAndReleaseTopLevel(isPropagationStopped) {
  let _dispatchInstances;
  let _dispatchListeners;
  const tmp = isPropagationStopped;
  if (tmp) {
    ({ _dispatchListeners, _dispatchInstances } = isPropagationStopped);
    if (isArray(_dispatchListeners)) {
      if (0 < _dispatchListeners.length) {
        let num2 = 0;
        if (!isPropagationStopped.isPropagationStopped()) {
          executeDispatch(isPropagationStopped, _dispatchListeners[num2], _dispatchInstances[num2]);
          const sum = num2 + 1;
          while (sum < _dispatchListeners.length) {
            num2 = sum;
            if (isPropagationStopped.isPropagationStopped()) {
              break;
            }
          }
        }
      }
    } else if (_dispatchListeners) {
      executeDispatch(isPropagationStopped, _dispatchListeners, _dispatchInstances);
    }
    isPropagationStopped._dispatchListeners = null;
    isPropagationStopped._dispatchInstances = null;
    if (!isPropagationStopped.isPersistent()) {
      const constructor = isPropagationStopped.constructor;
      constructor.release(isPropagationStopped);
    }
  }
}
function _receiveRootNodeIDEvent(target, arg1, arg2) {
  let length;
  let tmp = arg2;
  let closure_0 = arg1;
  if (!arg2) {
    tmp = closure_50;
  }
  let closure_1 = tmp;
  let tmp2 = getInstanceFromTag(target);
  let closure_2 = tmp2;
  let stateNode = null;
  if (null != tmp2) {
    stateNode = tmp2.stateNode;
  }
  let tmp3 = batchedUpdates$1(() => {
    let num = 0;
    let tmp2 = null;
    let tmp3 = null;
    if (0 < length.length) {
      do {
        let obj = arr[num];
        let extractEventsResult = obj;
        let tmp7 = obj;
        if (tmp7) {
          extractEventsResult = obj.extractEvents(closure_0, closure_2, closure_1, tmp);
          tmp7 = extractEventsResult;
        }
        let tmp13 = tmp2;
        if (extractEventsResult) {
          tmp13 = accumulateInto(tmp2, tmp7);
        }
        num = num + 1;
        tmp2 = tmp13;
        tmp3 = tmp13;
      } while (num < length.length);
    }
    if (null !== tmp3) {
      c49 = accumulateInto(c49, tmp3);
    }
    c49 = null;
    if (c49) {
      forEachAccumulated(tmp17, executeDispatchesAndReleaseTopLevel);
      const tmp21 = c49;
      if (tmp21) {
        const _Error = Error;
        throw Error("processEventQueue(): Additional events were enqueued while processing an event queue. Support for this has not yet been implemented.");
      } else {
        const tmp22 = c25;
        if (tmp22) {
          c25 = false;
          c26 = null;
          throw c26;
        }
      }
    }
  });
}
function getNearestMountedFiber(alternate) {
  let _return4;
  let tmp2;
  let tmp3;
  let _return = alternate;
  let tmp = alternate;
  if (alternate.alternate) {
    let tmp4 = alternate;
    tmp2 = alternate;
    tmp3 = alternate;
    if (alternate.return) {
      do {
        let _return3 = tmp4.return;
        tmp4 = _return3;
        tmp2 = _return3;
        tmp3 = alternate;
        _return4 = _return3.return;
      } while (_return4);
    }
  } else {
    do {
      tmp2 = _return;
      let _return2 = tmp;
      if (0 !== (_return.flags & 4098)) {
        _return2 = tmp2.return;
      }
      _return = tmp2.return;
      tmp = _return2;
      tmp3 = _return2;
    } while (_return);
  }
  let tmp5 = null;
  if (3 === tmp2.tag) {
    tmp5 = tmp3;
  }
  return tmp5;
}
function assertIsMounted(arg0) {
  if (getNearestMountedFiber(arg0) !== arg0) {
    const _Error = Error;
    throw Error("Unable to find node on an unmounted component.");
  }
}
function findCurrentFiberUsingSlowPath(alternate) {
  let tmp2;
  let tmp3;
  alternate = alternate.alternate;
  let _return = alternate;
  let tmp = alternate;
  if (tmp) {
    const _return2 = _return.return;
    while (null !== _return2) {
      let alternate2 = _return2.alternate;
      if (null === alternate2) {
        _return = _return2.return;
        tmp = _return;
        if (null === _return) {
          break;
        }
      } else if (_return2.child === alternate2.child) {
        let sibling3 = _return2.child;
        if (sibling3) {
          while (sibling3 !== _return) {
            if (sibling3 === tmp) {
              let tmp28 = assertIsMounted(_return2);
              return alternate;
            } else {
              sibling3 = sibling3.sibling;
            }
          }
          let tmp30 = assertIsMounted(_return2);
          return alternate;
        }
        let tmp26 = globalThis;
        let _Error3 = Error;
        let str3 = "Unable to find node on an unmounted component.";
        throw Error("Unable to find node on an unmounted component.");
      } else {
        let tmp17 = _return2;
        let tmp18 = alternate2;
        let tmp19 = tmp2;
        let tmp16 = tmp3;
        if (_return.return === tmp.return) {
          let sibling = _return2.child;
          let tmp13 = _return;
          let tmp14 = tmp;
          let flag = false;
          let tmp15 = sibling;
          if (tmp15) {
            tmp13 = _return2;
            tmp14 = alternate2;
            flag = true;
            tmp15 = sibling;
            while (sibling !== _return) {
              tmp13 = alternate2;
              tmp14 = _return2;
              flag = true;
              tmp15 = sibling;
              if (sibling === tmp) {
                break;
              } else {
                sibling = sibling.sibling;
                tmp13 = _return;
                tmp14 = tmp;
                flag = false;
                tmp15 = sibling;
                if (!tmp15) {
                  break;
                }
              }
            }
          }
          tmp16 = tmp15;
          tmp17 = tmp13;
          tmp18 = tmp14;
          tmp19 = flag;
          if (!tmp19) {
            let sibling2 = alternate2.child;
            let tmp20 = tmp13;
            let tmp21 = tmp14;
            let flag2 = flag;
            let tmp22 = sibling2;
            if (tmp22) {
              tmp20 = alternate2;
              tmp21 = _return2;
              flag2 = true;
              tmp22 = sibling2;
              while (sibling2 !== tmp13) {
                tmp20 = _return2;
                tmp21 = alternate2;
                flag2 = true;
                tmp22 = sibling2;
                if (sibling2 === tmp14) {
                  break;
                } else {
                  sibling2 = sibling2.sibling;
                  tmp20 = tmp13;
                  tmp21 = tmp14;
                  flag2 = flag;
                  tmp22 = sibling2;
                  if (!tmp22) {
                    break;
                  }
                }
              }
            }
            tmp17 = tmp20;
            tmp18 = tmp21;
            tmp19 = flag2;
            tmp16 = tmp22;
            if (!flag2) {
              let tmp24 = globalThis;
              let _Error2 = Error;
              let str2 = "Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.";
              throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
            }
          }
        }
        _return = tmp17;
        tmp = tmp18;
        tmp2 = tmp19;
        tmp3 = tmp16;
        if (tmp17.alternate === tmp18) {
          continue;
        } else {
          let tmp32 = globalThis;
          let _Error5 = Error;
          let str5 = "Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.";
          throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
        }
      }
      continue;
    }
    if (3 !== _return.tag) {
      const _Error4 = Error;
      throw Error("Unable to find node on an unmounted component.");
    } else {
      return alternate;
    }
  } else {
    const tmp5 = getNearestMountedFiber(alternate);
    if (null === tmp5) {
      const _Error = Error;
      throw Error("Unable to find node on an unmounted component.");
    } else {
      let tmp6 = null;
      if (tmp5 === alternate) {
        tmp6 = alternate;
      }
      return tmp6;
    }
  }
}
function findCurrentHostFiberImpl(tag) {
  tag = tag.tag;
  if (5 !== tag) {
    if (26 !== tag) {
      if (27 !== tag) {
        if (6 !== tag) {
          let sibling = tag.child;
          if (null !== sibling) {
            const tmp3 = findCurrentHostFiberImpl(sibling);
            while (null === tmp3) {
              sibling = sibling.sibling;
            }
            return tmp3;
          }
          return null;
        }
      }
    }
  }
  return tag;
}
function defaultDiffer(name, name2) {
  let flag = true;
  if ("object" === typeof name2) {
    flag = true;
    if (null !== name2) {
      flag = get_BatchedBridge.deepDiffer(name, name2, closure_54);
    }
  }
  return flag;
}
function restoreDeletedValuesInNestedArray(arg0, arg1, arg2) {
  let closure_53;
  if (isArray(arg1)) {
    let diff = tmp12 - 1;
    if (+arg1.length) {
      if (0 < closure_53) {
        restoreDeletedValuesInNestedArray(arg0, arg1[diff], arg2);
        const tmp17 = +diff;
        while (tmp17) {
          diff = tmp18;
          if (0 >= closure_53) {
            break;
          }
        }
      }
    }
  } else if (arg1) {
    if (0 < closure_53) {
      for (const key10008 in _null) {
        if (!_null[key10008]) {
          continue;
        } else {
          let tmp2 = arg1[key10008];
          if (undefined === tmp2) {
            continue;
          } else {
            let obj = arg2[key10008];
            let tmp5 = obj;
            if (!tmp5) {
              continue;
            } else {
              if ("function" === typeof tmp2) {
                tmp2 = true;
              }
              if ("undefined" === typeof tmp2) {
                tmp2 = null;
              }
              if ("object" !== typeof obj) {
                arg0[key10008] = tmp2;
              } else if ("function" === typeof obj.diff) {
                let processResult = tmp2;
                if ("function" === typeof obj.process) {
                  processResult = obj.process(tmp2);
                }
                arg0[key10008] = processResult;
              }
              _null[key10008] = false;
              closure_53 = closure_53 - 1;
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
    }
  }
}
function diffNestedProperty(arg0, arg1, arg2, arg3) {
  let length;
  let length2;
  let tmp;
  if (!arg0) {
    if (arg1 === arg2) {
      return arg0;
    }
  }
  if (arg1) {
    if (arg2) {
      let tmp14Result;
      if (!isArray(arg1)) {
        if (!isArray(arg2)) {
          return diffProperties(arg0, arg1, arg2, arg3);
        }
      }
      if (isArray(arg1)) {
        if (isArray(arg2)) {
          const tmp23 = arg1.length < arg2.length ? arg1.length : arg2.length;
          let num = 0;
          let tmp24 = arg0;
          let num2 = 0;
          let tmp25 = arg0;
          if (0 < tmp23) {
            do {
              tmp24 = diffNestedProperty(tmp24, arg1[num2], arg2[num2], arg3);
              num2 = num2 + 1;
              tmp25 = tmp24;
              num = num2;
            } while (num2 < tmp23);
          }
          let tmp29 = tmp25;
          let sum = num;
          let tmp31 = tmp25;
          let sum1 = num;
          if (num < arg1.length) {
            do {
              tmp29 = clearNestedProperty(tmp29, arg1[sum], arg3);
              sum = sum + 1;
              tmp31 = tmp29;
              sum1 = sum;
              length = arg1.length;
            } while (sum < length);
          }
          let tmp34 = tmp31;
          let tmp35 = tmp31;
          if (sum1 < arg2.length) {
            do {
              tmp34 = addNestedProperty(tmp34, arg2[sum1], arg3);
              sum1 = sum1 + 1;
              tmp35 = tmp34;
              length2 = arg2.length;
            } while (sum1 < length2);
          }
          return tmp35;
        }
      }
      const flattenStyle = get_BatchedBridge.flattenStyle;
      if (isArray(arg1)) {
        tmp14Result = tmp14(arg0, flattenStyle(arg1), arg2, arg3);
      } else {
        tmp14Result = tmp14(arg0, arg1, flattenStyle(arg2), arg3);
      }
      return tmp14Result;
    }
  }
  if (arg2) {
    tmp = addNestedProperty(arg0, arg2, arg3);
  } else {
    tmp = arg0;
    if (arg1) {
      tmp = clearNestedProperty(arg0, arg1, arg3);
    }
  }
  return tmp;
}
function addNestedProperty(arg0, arg1, arg2) {
  let length;
  if (arg1) {
    if (isArray(arg1)) {
      let num = 0;
      let tmp7 = arg0;
      let tmp8 = arg0;
      if (0 < arg1.length) {
        do {
          tmp7 = addNestedProperty(tmp7, arg1[num], arg2);
          num = num + 1;
          tmp8 = tmp7;
          length = arg1.length;
        } while (num < length);
      }
      return tmp8;
    } else {
      return diffProperties(arg0, closure_51, arg1, arg2);
    }
  } else {
    return arg0;
  }
}
function clearNestedProperty(arg0, arg1, arg2) {
  let length;
  if (arg1) {
    if (isArray(arg1)) {
      let num = 0;
      let tmp7 = arg0;
      let tmp8 = arg0;
      if (0 < arg1.length) {
        do {
          tmp7 = clearNestedProperty(tmp7, arg1[num], arg2);
          num = num + 1;
          tmp8 = tmp7;
          length = arg1.length;
        } while (num < length);
      }
      return tmp8;
    } else {
      return diffProperties(arg0, arg1, closure_51, arg2);
    }
  } else {
    return arg0;
  }
}
function diffProperties(arg0, arg1, arg2, arg3) {
  let closure_52;
  let closure_53;
  let tmp4;
  let tmp6;
  let tmp2 = arg0;
  let tmp5 = arg0;
  const keys = Object.keys();
  if (keys !== undefined) {
    tmp5 = tmp2;
    tmp6 = tmp4;
    while (keys[tmp] !== undefined) {
      obj4 = arg3[tmp11];
      let tmp3 = obj4;
      if (!tmp3) {
        continue;
      } else {
        let flag = arg1[tmp11];
        let tmp12 = arg2[tmp11];
        let tmp13 = flag;
        if ("function" === typeof tmp12) {
          if ("function" === typeof flag) {
            flag = true;
          }
          tmp13 = flag;
          tmp12 = true;
        }
        let tmp14 = tmp13;
        if ("undefined" === typeof tmp12) {
          if ("undefined" === typeof tmp13) {
            tmp13 = null;
          }
          tmp14 = tmp13;
          tmp12 = null;
        }
        let tmp15 = _null;
        if (tmp15) {
          _null[tmp11] = false;
        }
        if (tmp8) {
          if (undefined !== tmp8[tmp11]) {
            if ("object" !== typeof obj4) {
              tmp8[tmp11] = tmp12;
              tmp2 = tmp8;
              tmp3 = obj4;
              tmp4 = tmp14;
              continue;
            } else {
              if ("function" === typeof obj4.diff) {
                let processResult = tmp12;
                if ("function" === typeof obj4.process) {
                  processResult = obj4.process(tmp12);
                }
                tmp8[tmp11] = processResult;
                tmp3 = processResult;
                tmp2 = tmp8;
                tmp4 = tmp14;
                continue;
              } else {
                tmp2 = tmp8;
                tmp3 = obj4;
                tmp4 = tmp14;
              }
              continue;
            }
            continue;
          }
        }
        tmp2 = tmp8;
        tmp3 = obj4;
        tmp4 = tmp14;
        if (tmp14 === tmp12) {
          continue;
        } else {
          if ("object" !== typeof obj4) {
            tmp2 = tmp8;
            tmp3 = obj4;
            tmp4 = tmp14;
            if (!defaultDiffer(tmp14, tmp12)) {
              continue;
            } else {
              let obj2 = tmp8;
              let tmp38 = tmp8;
              if (!tmp38) {
                obj2 = {};
                tmp38 = obj2;
              }
              obj2[tmp11] = tmp12;
              tmp2 = tmp38;
              tmp3 = obj4;
              tmp4 = tmp14;
              continue;
            }
            continue;
          } else {
            if ("function" !== typeof obj4.diff) {
              if ("function" !== typeof obj4.process) {
                _null = null;
                closure_53 = 0;
                let tmp23 = diffNestedProperty(tmp8, tmp14, tmp12, obj4);
                let tmp25 = 0 < closure_53 && tmp23;
                tmp2 = tmp23;
                tmp3 = obj4;
                tmp4 = tmp14;
                if (!tmp25) {
                  continue;
                } else {
                  let tmp28 = restoreDeletedValuesInNestedArray(tmp23, tmp12, obj4);
                  _null = null;
                  tmp2 = tmp23;
                  tmp3 = obj4;
                  tmp4 = tmp14;
                  continue;
                }
                continue;
              }
              continue;
            }
            if (undefined === tmp14) {
              let processResult1 = tmp12;
              if ("function" === typeof obj4.process) {
                processResult1 = obj4.process(tmp12);
              }
              let obj = tmp8;
              let tmp34 = tmp8;
              if (!tmp34) {
                obj = {};
                tmp34 = obj;
              }
              obj[tmp11] = processResult1;
              tmp2 = tmp34;
              tmp3 = processResult1;
              tmp4 = tmp14;
              continue;
            } else {
              if ("function" === typeof obj4.diff) {
                let diffResult = obj4.diff(tmp14, tmp12);
              } else {
                diffResult = defaultDiffer(tmp14, tmp12);
              }
              tmp2 = tmp8;
              tmp3 = obj4;
              tmp4 = tmp14;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    }
  }
  let tmp44 = tmp5;
  let tmp45 = tmp5;
  const keys1 = Object.keys();
  if (keys1 !== undefined) {
    let tmp48 = tmp6;
    tmp45 = tmp44;
    while (keys1[tmp2] !== undefined) {
      tmp6 = tmp48;
      if (undefined !== arg2[tmp49]) {
        continue;
      } else {
        let tmp50 = arg3[tmp49];
        let tmp51 = !tmp50;
        if (!tmp51) {
          let tmp52 = tmp47 && undefined !== tmp47[tmp49];
          tmp51 = tmp52;
        }
        let tmp53 = tmp47;
        if (!tmp51) {
          let tmp54 = arg1[tmp49];
          let tmp55 = tmp47;
          if (undefined !== tmp54) {
            let tmp57;
            if ("object" === typeof tmp50) {
              if ("function" !== typeof tmp50.diff) {
                if ("function" !== typeof tmp50.process) {
                  tmp57 = clearNestedProperty(tmp47, tmp54, tmp50);
                }
                tmp55 = tmp57;
              }
            }
            let obj3 = tmp47;
            let tmp58 = tmp47;
            if (!tmp58) {
              obj3 = {};
              tmp58 = obj3;
            }
            obj3[tmp49] = null;
            let tmp59 = _null;
            if (!tmp59) {
              _null = {};
            }
            tmp57 = tmp58;
            if (!_null[tmp49]) {
              _null[tmp49] = true;
              closure_53 = closure_53 + 1;
              tmp57 = tmp58;
            }
          }
          tmp53 = tmp55;
          tmp48 = tmp54;
        }
        tmp44 = tmp53;
        tmp6 = tmp48;
        continue;
      }
      continue;
    }
  }
  return tmp45;
}
function mountSafeCallback_NOT_REALLY_SAFE(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  return function() {
    const tmp = closure_1;
    if (tmp) {
      return closure_1(...arguments);
    }
  };
}
function setIsStrictModeForDevtools(arg0) {
  if ("function" === typeof closure_65) {
    closure_66(arg0);
  }
  const tmp4 = __REACT_DEVTOOLS_GLOBAL_HOOK__2;
  if (tmp4) {
    if ("function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__2.setStrictMode) {
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__2.setStrictMode(closure_67, arg0);
      } catch (err) {
      }
    }
  }
}
function clz32Fallback(arg0) {
  let num = 32;
  if (0 !== arg0 >>> 0) {
    num = 31 - (log(tmp) / LN2 | 0) | 0;
  }
  return num;
}
function getHighestPriorityLanes(arg0) {
  if (0 !== (arg0 & 42)) {
    return arg0 & 42;
  } else if (1 === (arg0 & -arg0)) {
    return 1;
  } else if (2 === (arg0 & -arg0)) {
    return 2;
  } else if (4 === (arg0 & -arg0)) {
    return 4;
  } else if (8 === (arg0 & -arg0)) {
    return 8;
  } else if (16 === (arg0 & -arg0)) {
    return 16;
  } else if (32 === (arg0 & -arg0)) {
    return 32;
  } else if (64 === (arg0 & -arg0)) {
    return 64;
  } else if (128 === (arg0 & -arg0)) {
    return 128;
  } else {
    if (256 !== (arg0 & -arg0)) {
      if (512 !== (arg0 & -arg0)) {
        if (1024 !== (arg0 & -arg0)) {
          if (2048 !== (arg0 & -arg0)) {
            if (4096 !== (arg0 & -arg0)) {
              if (8192 !== (arg0 & -arg0)) {
                if (16384 !== (arg0 & -arg0)) {
                  if (32768 !== (arg0 & -arg0)) {
                    if (65536 !== (arg0 & -arg0)) {
                      if (131072 !== (arg0 & -arg0)) {
                        if (262144 !== (arg0 & -arg0)) {
                          if (524288 !== (arg0 & -arg0)) {
                            if (1048576 !== (arg0 & -arg0)) {
                              if (2097152 !== (arg0 & -arg0)) {
                                if (4194304 !== (arg0 & -arg0)) {
                                  if (8388608 !== (arg0 & -arg0)) {
                                    if (16777216 !== (arg0 & -arg0)) {
                                      if (33554432 !== (arg0 & -arg0)) {
                                        if (67108864 === (arg0 & -arg0)) {
                                          return 67108864;
                                        } else if (134217728 === (arg0 & -arg0)) {
                                          return 134217728;
                                        } else if (268435456 === (arg0 & -arg0)) {
                                          return 268435456;
                                        } else if (536870912 === (arg0 & -arg0)) {
                                          return 536870912;
                                        } else {
                                          return 1073741824 === (arg0 & -arg0) ? 0 : arg0;
                                        }
                                      }
                                    }
                                  }
                                }
                                return arg0 & 62914560;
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
    return arg0 & 4194048;
  }
}
function getNextLanes(pendingLanes, arg1, arg2) {
  let pingedLanes;
  let suspendedLanes;
  let warmLanes;
  pendingLanes = pendingLanes.pendingLanes;
  if (0 === pendingLanes) {
    return 0;
  } else {
    let num;
    ({ suspendedLanes, pingedLanes, warmLanes } = pendingLanes);
    if (0 !== (pendingLanes & 134217727)) {
      if (0 !== (pendingLanes & 134217727 & ~suspendedLanes)) {
        num = getHighestPriorityLanes(tmp6);
      } else if (0 !== (pingedLanes & (pendingLanes & 134217727))) {
        num = getHighestPriorityLanes(tmp7);
      } else {
        num = 0;
        if (!arg2) {
          let num3 = 0;
          if (0 !== (pendingLanes & 134217727 & ~warmLanes)) {
            num3 = getHighestPriorityLanes(tmp8);
          }
          num = num3;
        }
      }
    } else if (0 !== (pendingLanes & ~suspendedLanes)) {
      num = getHighestPriorityLanes(tmp);
    } else if (0 !== pingedLanes) {
      num = getHighestPriorityLanes(pingedLanes);
    } else {
      num = 0;
      if (!arg2) {
        let num2 = 0;
        if (0 !== (pendingLanes & ~warmLanes)) {
          num2 = getHighestPriorityLanes(tmp2);
        }
        num = num2;
      }
    }
    let num4 = 0;
    if (0 !== num) {
      let tmp12 = num;
      if (0 !== arg1) {
        tmp12 = num;
        if (arg1 !== num) {
          tmp12 = num;
          if (0 === (arg1 & suspendedLanes)) {
            if ((num & -num) >= (arg1 & -arg1)) {
              tmp12 = arg1;
            } else {
              tmp12 = num;
              if (32 === (num & -num)) {
                tmp12 = num;
              }
            }
          }
        }
      }
      num4 = tmp12;
    }
    return num4;
  }
}
function checkIfRootIsPrerendering(pendingLanes, arg1) {
  return 0 === (pendingLanes.pendingLanes & ~pendingLanes.suspendedLanes & ~pendingLanes.pingedLanes & arg1);
}
function computeExpirationTime(arg0, arg1) {
  if (1 !== arg0) {
    if (2 !== arg0) {
      if (4 !== arg0) {
        if (8 !== arg0) {
          if (64 !== arg0) {
            if (16 !== arg0) {
              if (32 !== arg0) {
                if (128 !== arg0) {
                  if (256 !== arg0) {
                    if (512 !== arg0) {
                      if (1024 !== arg0) {
                        if (2048 !== arg0) {
                          if (4096 !== arg0) {
                            if (8192 !== arg0) {
                              if (16384 !== arg0) {
                                if (32768 !== arg0) {
                                  if (65536 !== arg0) {
                                    if (131072 !== arg0) {
                                      if (262144 !== arg0) {
                                        if (524288 !== arg0) {
                                          if (1048576 !== arg0) {
                                            if (2097152 !== arg0) {
                                              if (4194304 !== arg0) {
                                                if (8388608 !== arg0) {
                                                  if (16777216 !== arg0) {
                                                    if (33554432 !== arg0) {
                                                      if (67108864 !== arg0) {
                                                        if (134217728 !== arg0) {
                                                          if (268435456 !== arg0) {
                                                            if (536870912 !== arg0) {
                                                              if (1073741824 !== arg0) {
                                                                return -1;
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                      return -1;
                                                    }
                                                  }
                                                }
                                              }
                                              return -1;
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
              }
            }
            return arg1 + 5000;
          }
        }
      }
    }
  }
  return arg1 + 250;
}
function claimNextTransitionLane() {
  c72 = tmp2;
  const tmp = c72;
  if (0 === (c72 << 1 & 4194048)) {
    c72 = 256;
  }
  return tmp;
}
function claimNextRetryLane() {
  c73 = tmp2;
  const tmp = c73;
  if (0 === (c73 << 1 & 62914560)) {
    c73 = 4194304;
  }
  return tmp;
}
function createLaneMap(arg0) {
  const items = [];
  let num = 0;
  do {
    let arr = items.push(arg0);
    num = num + 1;
  } while (31 > num);
  return items;
}
function markRootUpdated$1(pendingLanes, arg1) {
  pendingLanes.pendingLanes = pendingLanes.pendingLanes | arg1;
  if (268435456 !== arg1) {
    pendingLanes.suspendedLanes = 0;
    pendingLanes.pingedLanes = 0;
    pendingLanes.warmLanes = 0;
  }
}
function markRootFinished(pendingLanes, arg1, pendingLanes2, arg3, arg4, arg5) {
  let tmp4;
  pendingLanes = pendingLanes.pendingLanes;
  pendingLanes.pendingLanes = pendingLanes2;
  pendingLanes.suspendedLanes = 0;
  pendingLanes.pingedLanes = 0;
  pendingLanes.warmLanes = 0;
  pendingLanes.expiredLanes = pendingLanes.expiredLanes & pendingLanes2;
  pendingLanes.entangledLanes = pendingLanes.entangledLanes & pendingLanes2;
  pendingLanes.errorRecoveryDisabledLanes = pendingLanes.errorRecoveryDisabledLanes & pendingLanes2;
  pendingLanes.shellSuspendCounter = 0;
  const hiddenUpdates = pendingLanes.hiddenUpdates;
  let tmp3 = pendingLanes & ~pendingLanes2;
  if (0 < tmp3) {
    do {
      let diff = 31 - clz32Fallback(tmp3);
      tmp[diff] = 0;
      tmp2[diff] = -1;
      let arr = hiddenUpdates[diff];
      let tmp9 = tmp4;
      if (null !== arr) {
        hiddenUpdates[diff] = null;
        let num = 0;
        tmp9 = tmp4;
        if (0 < arr.length) {
          do {
            let tmp10 = arr[num];
            if (null !== tmp10) {
              tmp10.lane = tmp10.lane & -536870913;
            }
            num = num + 1;
            tmp9 = tmp10;
          } while (num < arr.length);
        }
      }
      tmp3 = tmp3 & ~1 << diff;
      tmp4 = tmp9;
    } while (0 < tmp3);
  }
  if (0 !== arg3) {
    markSpawnedDeferredLane(pendingLanes, arg3, 0);
  }
  const tmp14 = 0 !== arg5 && 0 === arg4;
  if (tmp14) {
    pendingLanes.suspendedLanes = pendingLanes.suspendedLanes | arg5 & ~pendingLanes & ~arg1;
  }
}
function markSpawnedDeferredLane(pendingLanes, arg1, arg2) {
  pendingLanes.pendingLanes = pendingLanes.pendingLanes | arg1;
  pendingLanes.suspendedLanes = pendingLanes.suspendedLanes & ~arg1;
  const diff = 31 - clz32Fallback(arg1);
  pendingLanes.entangledLanes = pendingLanes.entangledLanes | arg1;
  pendingLanes.entanglements[diff] = pendingLanes.entanglements[diff] | 1073741824 | arg2 & 4194090;
}
function markRootEntangled(entangledLanes, arg1) {
  let tmp = entangledLanes.entangledLanes | arg1;
  entangledLanes.entangledLanes = tmp;
  const entanglements = entangledLanes.entanglements;
  while (tmp) {
    let diff = 31 - clz32Fallback(tmp);
    let tmp4 = 1 << diff;
    if (tmp4 & arg1 | entanglements[diff] & arg1) {
      entanglements[diff] = entanglements[diff] | arg1;
    }
    tmp = tmp & ~tmp4;
  }
}
function lanesToEventPriority(arg0) {
  let num = 2;
  if (2 < (arg0 & -arg0)) {
    let num2 = 8;
    if (8 < (arg0 & -arg0)) {
      let num4 = 268435456;
      if (0 !== (arg0 & -arg0 & 134217727)) {
        num4 = 32;
      }
      num2 = num4;
    }
    num = num2;
  }
  return num;
}
function shim$1() {
  throw Error("The current renderer does not support hydration. This error is likely caused by a bug in React. Please file an issue.");
}
function shim() {
  throw Error("The current renderer does not support Resources. This error is likely caused by a bug in React. Please file an issue.");
}
function allocateTag() {
  let sum = closure_75;
  if (1 === closure_75 % 10) {
    sum = tmp + 2;
  }
  closure_75 = sum + 2;
  return sum;
}
function recursivelyUncacheFiberNode(stateNode) {
  if ("number" === typeof stateNode) {
    map.delete(stateNode);
    map1.delete(stateNode);
  } else {
    const _nativeTag = stateNode._nativeTag;
    map.delete(_nativeTag);
    map1.delete(_nativeTag);
    const _children = stateNode._children;
    const item = _children.forEach(recursivelyUncacheFiberNode);
  }
}
function finalizeInitialChildren(_children) {
  if (0 === _children._children.length) {
    return false;
  } else {
    _children = _children._children;
    const UIManager = get_BatchedBridge.UIManager;
    UIManager.setChildren(_children._nativeTag, _children.map((_nativeTag) => {
      if ("number" !== typeof _nativeTag) {
        _nativeTag = _nativeTag._nativeTag;
      }
      return _nativeTag;
    }));
    return false;
  }
}
function getPublicInstance(canonical) {
  let publicInstance = canonical;
  if (null != canonical.canonical) {
    publicInstance = canonical;
    if (null != canonical.canonical.publicInstance) {
      publicInstance = canonical.canonical.publicInstance;
    }
  }
  return publicInstance;
}
function createCursor(current) {
  return { current };
}
function pop(arg0) {
  if (0 <= closure_81) {
    arg0.current = closure_80[closure_81];
    closure_80[closure_81] = null;
    closure_81 = closure_81 - 1;
  }
}
function push(current, current2) {
  const sum = c81 + 1;
  c81 = sum;
  closure_80[sum] = current.current;
  current.current = current2;
}
function createCapturedValueAtFiber(value, source) {
  if ("object" === typeof value) {
    if (null !== value) {
      value = weakMap.get(value);
      if (undefined !== value) {
        return value;
      } else {
        const obj2 = { value, source, stack: getStackByFiberInDevAndProd(source) };
        const result = weakMap.set(value, obj2);
        return obj2;
      }
    }
  }
  const obj = { value, source, stack: getStackByFiberInDevAndProd(source) };
  return obj;
}
function pushHostContainer(arg0, arg1) {
  push(closure_86, arg1);
  push(closure_85, arg0);
  push(closure_84, null);
  pop(closure_84);
  push(closure_84, { isInAParentText: false });
}
function popHostContainer() {
  pop(closure_84);
  pop(closure_85);
  pop(closure_86);
}
function pushHostContext(memoizedState) {
  if (null !== memoizedState.memoizedState) {
    push(closure_87, memoizedState);
  }
  const current = ref.current;
  const type = memoizedState.type;
  const tmp4 = "AndroidTextInput" === type || "RCTMultilineTextInputView" === type || "RCTSinglelineTextInputView" === type || "RCTText" === type || "RCTVirtualText" === type;
  let tmp5 = current;
  if (current.isInAParentText !== tmp4) {
    tmp5 = { isInAParentText: tmp4 };
    const obj = { isInAParentText: tmp4 };
  }
  if (current !== tmp5) {
    push(closure_85, memoizedState);
    push(ref, tmp5);
  }
}
function popHostContext(arg0) {
  if (ref2.current === arg0) {
    pop(closure_84);
    pop(ref2);
  }
  if (ref4.current === arg0) {
    pop(ref4);
    closure_79._currentValue = null;
  }
}
function upgradeHydrationErrorsToRecoverable() {
  let closure_174;
  if (null !== c88) {
    if (null === _null10) {
      _null10 = tmp;
    } else {
      push = _null10.push;
      push.apply(_null10, c88);
    }
    c88 = null;
  }
  return c88;
}
function is(arg0, arg1) {
  let tmp = arg0 === arg1;
  if (tmp) {
    tmp = 0 !== arg0 || 1 / arg0 === 1 / arg1;
    const tmp2 = 0 !== arg0 || 1 / arg0 === 1 / arg1;
  }
  if (!tmp) {
    tmp = arg0 !== arg0 && arg1 !== arg1;
  }
  return tmp;
}
function pushProvider(arg0, _currentValue, _currentValue2) {
  push(closure_90, _currentValue._currentValue);
  _currentValue._currentValue = _currentValue2;
}
function popProvider(arg0) {
  arg0._currentValue = ref5.current;
  pop(ref5);
}
function scheduleContextWorkOnParentPath(arg0, arg1, arg2) {
  let _return = arg0;
  if (null !== arg0) {
    while (true) {
      let alternate = _return.alternate;
      if ((_return.childLanes & arg1) !== arg1) {
        _return.childLanes = _return.childLanes | arg1;
        if (null !== alternate) {
          alternate.childLanes = alternate.childLanes | arg1;
        }
      } else {
        let tmp2 = null !== alternate && (alternate.childLanes & arg1) !== arg1;
        if (tmp2) {
          alternate.childLanes = alternate.childLanes | arg1;
        }
      }
      if (_return === arg2) {
        break;
      } else {
        _return = _return.return;
        if (null === _return) {
          break;
        }
      }
    }
  }
}
function propagateContextChanges(child, arg1, arg2, arg3) {
  let tmp2;
  let tmp3;
  child = child.child;
  if (null !== child) {
    child.return = child;
  }
  if (null !== child) {
    while (true) {
      let tmp7;
      let tmp8;
      let tmp9;
      let tmp17;
      let dependencies = child.dependencies;
      if (null !== dependencies) {
        let child2 = child.child;
        let iter = dependencies.firstContext;
        tmp7 = child2;
        tmp8 = tmp2;
        tmp9 = tmp3;
        if (null !== iter) {
          while (true) {
            let num = 0;
            let num2 = 0;
            let tmp13 = iter;
            if (0 < arg1.length) {
              while (iter.context !== arg1[num]) {
                num = num + 1;
                num2 = num;
              }
              child.lanes = child.lanes | arg2;
              let alternate2 = child.alternate;
              if (null !== alternate2) {
                alternate2.lanes = alternate2.lanes | arg2;
              }
              let tmp16 = scheduleContextWorkOnParentPath(child.return, arg2, child);
              tmp7 = child2;
              tmp8 = alternate2;
              tmp9 = num;
              if (!arg3) {
                tmp7 = null;
                tmp8 = alternate2;
                tmp9 = num;
              }
            }
            iter = iter.next;
            tmp9 = num2;
            tmp7 = child2;
            tmp8 = tmp13;
          }
        }
      } else if (18 === child.tag) {
        let _return = child.return;
        if (null === _return) {
          break;
        } else {
          _return.lanes = _return.lanes | arg2;
          let alternate = _return.alternate;
          if (null !== alternate) {
            alternate.lanes = alternate.lanes | arg2;
          }
          let tmp11 = scheduleContextWorkOnParentPath(_return, arg2, child);
          tmp7 = null;
          tmp8 = tmp2;
          tmp9 = tmp3;
        }
      } else {
        tmp7 = child.child;
        tmp8 = tmp2;
        tmp9 = tmp3;
      }
      if (null !== tmp7) {
        tmp7.return = child;
        tmp17 = tmp7;
      } else {
        let _return2 = child;
        tmp17 = child;
        if (null !== child) {
          tmp17 = null;
          while (_return2 !== child) {
            let sibling = _return2.sibling;
            if (null !== sibling) {
              sibling.return = _return2.return;
              tmp17 = sibling;
              break;
            } else {
              _return2 = _return2.return;
              tmp17 = _return2;
              if (null !== _return2) {
                continue;
              } else {
                break;
              }
              break;
            }
            continue;
          }
        }
      }
      child = tmp17;
      tmp2 = tmp8;
      tmp3 = tmp9;
    }
    const _Error = Error;
    throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
  }
}
function propagateParentContextChanges(arg0, flags, arg2, arg3) {
  let tmp2;
  let tmp3;
  let tmp = null;
  let flag = false;
  let tmp4 = null;
  let _return = flags;
  if (null !== flags) {
    while (true) {
      let tmp10;
      let tmp11;
      let tmp8 = tmp2;
      let flag2 = flag;
      if (!flag2) {
        flag2 = true;
        if (0 === (_return.flags & 524288)) {
          flag2 = flag;
          tmp4 = tmp;
          if (0 !== (_return.flags & 262144)) {
            break;
          }
        }
        break;
      }
      if (10 === _return.tag) {
        let alternate = _return.alternate;
        if (null === alternate) {
          let tmp24 = globalThis;
          let _Error2 = Error;
          let str2 = "Should have a current fiber. This is a bug in React.";
          throw Error("Should have a current fiber. This is a bug in React.");
        } else {
          let iter = alternate.memoizedProps;
          tmp10 = tmp;
          tmp8 = iter;
          tmp11 = tmp3;
          if (null !== iter) {
            let type = _return.type;
            tmp10 = tmp;
            tmp8 = iter;
            tmp11 = type;
            if (!is(_return.pendingProps.value, iter.value)) {
              let items;
              if (null !== tmp) {
                let arr = tmp.push(type);
                items = tmp;
              } else {
                items = [type];
              }
              tmp10 = items;
              tmp8 = iter;
              tmp11 = type;
            }
          }
        }
      } else {
        tmp10 = tmp;
        tmp11 = tmp3;
        if (_return === ref4.current) {
          let alternate2 = _return.alternate;
          if (null === alternate2) {
            let tmp15 = globalThis;
            let _Error = Error;
            let str = "Should have a current fiber. This is a bug in React.";
            throw Error("Should have a current fiber. This is a bug in React.");
          } else {
            tmp10 = tmp;
            tmp8 = alternate2;
            tmp11 = tmp3;
            if (alternate2.memoizedState.memoizedState !== _return.memoizedState.memoizedState) {
              let items1;
              if (null !== tmp) {
                let arr2 = tmp.push(closure_79);
                items1 = tmp;
              } else {
                items1 = [closure_79];
              }
              tmp10 = items1;
              tmp8 = alternate2;
              tmp11 = tmp3;
            }
          }
        }
      }
      _return = _return.return;
      tmp = tmp10;
      tmp2 = tmp8;
      tmp3 = tmp11;
      flag = flag2;
      tmp4 = tmp10;
      if (null === _return) {
        break;
      }
    }
  }
  if (null !== tmp4) {
    propagateContextChanges(flags, tmp4, arg2, arg3);
  }
  flags.flags = flags.flags | 262144;
}
function checkIfContextChanged(firstContext) {
  let iter = firstContext.firstContext;
  if (null !== iter) {
    while (is(iter.context._currentValue, iter.memoizedValue)) {
      iter = iter.next;
    }
    return true;
  }
  return false;
}
function prepareToReadContext(dependencies) {
  let closure_91 = dependencies;
  c92 = null;
  dependencies = dependencies.dependencies;
  if (null !== dependencies) {
    dependencies.firstContext = null;
  }
}
function readContext(arg0) {
  return readContextForConsumer(c91, arg0);
}
function readContextDuringReconciliation(arg0, arg1) {
  if (null === c91) {
    prepareToReadContext(arg0);
  }
  return readContextForConsumer(arg0, arg1);
}
function readContextForConsumer(flags, _currentValue) {
  let obj;
  _currentValue = _currentValue._currentValue;
  const next = { context: _currentValue, memoizedValue: _currentValue, next: null };
  if (null === next) {
    if (null === flags) {
      const _Error = Error;
      throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
    } else {
      const obj2 = { lanes: 0, firstContext: next };
      flags.dependencies = obj2;
      flags.flags = flags.flags | 524288;
    }
  } else {
    next.next = next;
  }
  return _currentValue;
}
function createCache() {
  const obj = { controller: new closure_93(), data: new Map(), refCount: 0 };
  new closure_93();
  new Map();
  return obj;
}
function releaseCache(refCount) {
  refCount.refCount = refCount.refCount - 1;
  if (0 === refCount.refCount) {
    closure_94(closure_95, () => {
      const controller = refCount.controller;
      controller.abort();
    });
  }
}
function ensureRootIsScheduled(next) {
  const tmp = next !== closure_98 && null === next.next;
  if (tmp) {
    if (null === closure_98) {
      closure_98 = next;
      let closure_97 = next;
    } else {
      closure_98.next = next;
      closure_98 = next;
    }
  }
  c100 = true;
  const tmp6 = c99;
  if (!tmp6) {
    c99 = true;
    closure_56(closure_61, processRootScheduleInImmediateTask);
  }
}
function flushSyncWorkAcrossRoots_impl(arg0, arg1) {
  let flag4;
  let tmp4;
  let tmp5;
  const tmp = c101;
  if (!tmp) {
    const tmp2 = c100;
    if (tmp2) {
      c101 = true;
      do {
        let iter = c97;
        let tmp6 = tmp4;
        let tmp7 = tmp5;
        let flag3 = false;
        flag4 = false;
        let tmp8 = tmp4;
        let tmp9 = tmp5;
        if (null !== c97) {
          do {
            let flag5;
            let tmp14;
            let tmp13 = tmp7;
            if (!arg1) {
              {
                let num9 = 0;
                let tmp15 = getNextLanes;
                if (iter === c158) {
                  num9 = c160;
                }
                let tmp17 = null !== iter.cancelPendingCommit || -1 !== iter.timeoutHandle;
                let tmp15Result = tmp15(iter, num9, tmp17);
                let tmp19 = 0 === (tmp15Result & 3);
                if (!tmp19) {
                  tmp19 = checkIfRootIsPrerendering(iter, tmp15Result);
                }
                flag5 = flag3;
                tmp14 = tmp6;
                tmp13 = tmp15Result;
                if (!tmp19) {
                  let tmp22 = performSyncWorkOnRoot(iter, tmp15Result);
                  flag5 = true;
                  tmp14 = tmp6;
                  tmp13 = tmp15Result;
                }
              }
            } else {
              flag5 = flag3;
              tmp14 = tmp6;
            }
            iter = iter.next;
            flag3 = flag5;
            tmp6 = tmp14;
            tmp7 = tmp13;
            flag4 = flag5;
            tmp8 = tmp14;
            tmp9 = tmp13;
          } while (null !== iter);
        }
        tmp4 = tmp8;
        tmp5 = tmp9;
      } while (flag4);
      c101 = false;
    }
  }
}
function processRootScheduleInImmediateTask() {
  let next;
  c99 = false;
  c100 = false;
  if (0 !== c102) {
    c102 = 0;
  }
  let iter = next;
  let tmp2 = null;
  if (null !== next) {
    do {
      let tmp7;
      next = iter.next;
      let tmp4 = scheduleTaskForRootDuringMicrotask(iter, tmp);
      if (0 === tmp4) {
        iter.next = null;
        if (null !== tmp2) {
          tmp2.next = next;
        }
        tmp7 = tmp2;
        if (null === next) {
          c98 = tmp2;
          tmp7 = tmp2;
        }
      } else {
        tmp7 = iter;
        if (0 !== (tmp4 & 3)) {
          c100 = true;
          tmp7 = iter;
        }
      }
      tmp2 = tmp7;
      iter = next;
    } while (null !== next);
  }
  flushSyncWorkAcrossRoots_impl(0, false);
}
function scheduleTaskForRootDuringMicrotask(expirationTimes, arg1) {
  expirationTimes = expirationTimes.expirationTimes;
  let tmp3 = expirationTimes.pendingLanes & -62914561;
  if (0 < tmp3) {
    do {
      let diff = 31 - clz32Fallback(tmp3);
      let tmp6 = 1 << diff;
      let tmp7 = expirationTimes[diff];
      if (-1 === tmp7) {
        if (0 === (tmp6 & tmp)) {
          expirationTimes[diff] = computeExpirationTime(tmp6, arg1);
        }
      } else if (tmp7 <= arg1) {
        expirationTimes.expiredLanes = expirationTimes.expiredLanes | tmp6;
      }
      tmp3 = tmp3 & ~tmp6;
    } while (0 < tmp3);
  }
  let num = 0;
  const tmp10 = getNextLanes;
  if (expirationTimes === c158) {
    num = c160;
  }
  const tmp12 = null !== expirationTimes.cancelPendingCommit || -1 !== expirationTimes.timeoutHandle;
  const tmp10Result = tmp10(expirationTimes, num, tmp12);
  const callbackNode = expirationTimes.callbackNode;
  if (0 !== tmp10Result) {
    if (expirationTimes !== c158) {
      if (null === expirationTimes.cancelPendingCommit) {
        if (0 !== (tmp10Result & 3)) {
          if (!checkIfRootIsPrerendering(expirationTimes, tmp10Result)) {
            if (null !== callbackNode) {
              closure_57(callbackNode);
            }
            expirationTimes.callbackPriority = 2;
            expirationTimes.callbackNode = null;
            return 2;
          }
        }
        if ((tmp10Result & -tmp10Result) === expirationTimes.callbackPriority) {
          return tmp10Result & -tmp10Result;
        } else {
          if (null !== callbackNode) {
            closure_57(callbackNode);
          }
          const tmp22 = lanesToEventPriority(tmp10Result);
          if (2 !== tmp22) {
            let tmp23;
            if (8 !== tmp22) {
              if (32 === tmp22) {
                tmp23 = closure_63;
              } else {
                tmp23 = 268435456 === tmp22 ? closure_64 : closure_63;
              }
            }
            expirationTimes.callbackPriority = tmp10Result & -tmp10Result;
            expirationTimes.callbackNode = closure_56(tmp23, performWorkOnRootViaSchedulerTask.bind(null, expirationTimes));
            return tmp10Result & -tmp10Result;
          }
          tmp23 = closure_62;
        }
      }
    }
  }
  if (null !== callbackNode) {
    closure_57(callbackNode);
  }
  expirationTimes.callbackNode = null;
  expirationTimes.callbackPriority = 0;
  return 0;
}
function performWorkOnRootViaSchedulerTask(callbackNode, arg1) {
  if (0 !== c180) {
    if (5 !== c180) {
      callbackNode.callbackNode = null;
      callbackNode.callbackPriority = 0;
      return null;
    }
  }
  callbackNode = callbackNode.callbackNode;
  if (flushPendingEffects(undefined)) {
    if (callbackNode.callbackNode !== callbackNode) {
      return null;
    }
  }
  let num2 = 0;
  const tmp2 = getNextLanes;
  if (callbackNode === c158) {
    num2 = c160;
  }
  const tmp3 = null !== callbackNode.cancelPendingCommit || -1 !== callbackNode.timeoutHandle;
  const tmp2Result = tmp2(callbackNode, num2, tmp3);
  if (0 === tmp2Result) {
    return null;
  } else {
    performWorkOnRoot(callbackNode, tmp2Result, arg1);
    scheduleTaskForRootDuringMicrotask(callbackNode, closure_60());
    let bindResult = null;
    if (null != callbackNode.callbackNode) {
      bindResult = null;
      if (callbackNode.callbackNode === callbackNode) {
        bindResult = performWorkOnRootViaSchedulerTask.bind(null, callbackNode);
      }
    }
    return bindResult;
  }
}
function performSyncWorkOnRoot(arg0, arg1) {
  if (flushPendingEffects()) {
    return null;
  } else {
    performWorkOnRoot(arg0, arg1, true);
  }
}
function requestTransitionLane() {
  if (0 === closure_102) {
    closure_102 = claimNextTransitionLane();
  }
  return closure_102;
}
function entangleAsyncAction(arg0, promise) {
  let closure_104;
  let items;
  let obj;
  if (null === items) {
    items = [];
    closure_104 = 0;
    let closure_105 = requestTransitionLane();
  }
  closure_104 = closure_104 + 1;
  promise.then(pingEngtangledActionScope, pingEngtangledActionScope);
  return promise;
}
function pingEngtangledActionScope() {
  let c103;
  let length;
  const diff = c104 - 1;
  c104 = diff;
  if (0 === diff) {
    if (null !== _null2) {
      if (null !== c106) {
        c106.status = "fulfilled";
      }
      _null2 = null;
      c105 = 0;
      c106 = null;
      let num = 0;
      if (0 < _null2.length) {
        do {
          let tmp6 = arr[num]();
          num = num + 1;
          length = arr.length;
        } while (num < length);
      }
    }
  }
}
function chainThenableValue(promise, value) {
  let closure_1 = [];
  const obj = {
    status: "pending",
    value: null,
    reason: null,
    then(arg0) {
      closure_1.push(arg0);
    }
  };
  promise.then(() => {
    let length;
    obj.status = "fulfilled";
    obj.value = value;
    let num = 0;
    if (0 < closure_1.length) {
      do {
        let tmp3 = closure_1[num](value);
        num = num + 1;
        length = closure_1.length;
      } while (num < length);
    }
  }, (reason) => {
    let length;
    obj.status = "rejected";
    obj.reason = reason;
    let num = 0;
    if (0 < closure_1.length) {
      do {
        let tmp2 = closure_1[num](undefined);
        num = num + 1;
        length = closure_1.length;
      } while (num < length);
    }
  });
  return obj;
}
function peekCacheFromPool() {
  let pooledCache = ref6.current;
  if (null === pooledCache) {
    pooledCache = _null8.pooledCache;
  }
  return pooledCache;
}
function pushTransition(arg0, pool) {
  if (null === pool) {
    push(ref6, ref6.current);
  } else {
    push(ref6, pool.pool);
  }
}
function getSuspendedCache() {
  const tmp = peekCacheFromPool();
  let tmp2 = null;
  if (null !== tmp) {
    tmp2 = { parent: closure_96._currentValue, pool: tmp };
    const obj = { parent: closure_96._currentValue, pool: tmp };
  }
  return tmp2;
}
function shallowEqual(arg0, arr) {
  if (is(arg0, arr)) {
    return true;
  } else {
    if ("object" === typeof arg0) {
      if (null !== arg0) {
        if ("object" === typeof arr) {
          if (null !== arr) {
            const _Object = Object;
            const keys = Object.keys(arg0);
            const _Object2 = Object;
            if (keys.length !== Object.keys(arr).length) {
              return false;
            } else {
              let num = 0;
              if (0 < keys.length) {
                while (hasOwnProperty.call(arr, keys[num])) {
                  if (!is(arg0[tmp], arr[tmp])) {
                    break;
                  } else {
                    num = num + 1;
                  }
                }
                return false;
              }
              return true;
            }
          }
        }
      }
    }
    return false;
  }
}
function isThenableResolved(status) {
  status = status.status;
  return "fulfilled" === status || "rejected" === status;
}
function noop() {

}
function trackUsedThenable(arr, promise, arg2) {
  let iter;
  let closure_0 = promise;
  if (undefined === arr[arg2]) {
    arr.push(promise);
    iter = promise;
  } else {
    iter = promise;
    if (arr[arg2] !== promise) {
      promise.then(noop, noop);
      closure_0 = tmp;
      iter = tmp;
    }
  }
  const status = iter.status;
  if ("fulfilled" === status) {
    return iter.value;
  } else if ("rejected" === status) {
    const reason2 = iter.reason;
    checkIfUseWrappedInAsyncCatch(reason2);
    throw reason2;
  } else {
    if ("string" === typeof iter.status) {
      iter.then(noop, noop);
    } else {
      if (null !== _null8) {
        if (100 < _null8.shellSuspendCounter) {
          const _Error = Error;
          throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
        }
      }
      iter.status = "pending";
      iter.then((value) => {
        if ("pending" === closure_0.status) {
          closure_0.status = "fulfilled";
          closure_0.value = value;
        }
      }, (reason) => {
        if ("pending" === closure_0.status) {
          closure_0.status = "rejected";
          closure_0.reason = reason;
        }
      });
    }
    const status2 = iter.status;
    if ("fulfilled" === status2) {
      return iter.value;
    } else if ("rejected" === status2) {
      const reason = iter.reason;
      checkIfUseWrappedInAsyncCatch(reason);
      throw reason;
    } else {
      throw closure_110;
    }
  }
}
function getSuspendedThenable() {
  if (null === c114) {
    const _Error = Error;
    throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
  } else {
    c114 = null;
    return c114;
  }
}
function checkIfUseWrappedInAsyncCatch(arg0) {
  throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
}
function finishQueueingConcurrentUpdates() {
  let sum3;
  let tmp2;
  c116 = 0;
  c117 = 0;
  let num = 0;
  if (0 < c116) {
    do {
      let tmp6 = +num;
      let sum = tmp6 + 1;
      closure_115[tmp6] = null;
      let tmp9 = closure_115[sum];
      let tmp11 = +sum;
      let sum1 = tmp11 + 1;
      closure_115[tmp11] = null;
      let tmp14 = closure_115[sum1];
      let tmp16 = +sum1;
      let sum2 = tmp16 + 1;
      closure_115[tmp16] = null;
      let tmp19 = closure_115[sum2];
      let tmp21 = +sum2;
      sum3 = tmp21 + 1;
      closure_115[tmp21] = null;
      let tmp24 = tmp2;
      let tmp4 = closure_115[num];
      if (null !== tmp9) {
        tmp24 = tmp2;
        if (null !== tmp14) {
          let iter = tmp9.pending;
          if (null === iter) {
            tmp14.next = tmp14;
          } else {
            tmp14.next = iter.next;
            iter.next = tmp14;
          }
          tmp9.pending = tmp14;
          tmp24 = iter;
        }
      }
      if (0 !== tmp19) {
        let tmp26 = markUpdateLaneFromFiberToRoot(tmp4, tmp14, tmp19);
      }
      tmp2 = tmp24;
      num = sum3;
    } while (sum3 < tmp);
  }
}
function enqueueUpdate$1(lanes, arg1, arg2, arg3) {
  let closure_116 = tmp + 1;
  closure_115[+closure_116] = lanes;
  closure_116 = tmp2 + 1;
  closure_115[+closure_116] = arg1;
  closure_116 = tmp3 + 1;
  closure_115[+closure_116] = arg2;
  closure_116 = tmp4 + 1;
  closure_115[+closure_116] = arg3;
  closure_117 = closure_117 | arg3;
  lanes.lanes = lanes.lanes | arg3;
  const alternate = lanes.alternate;
  if (null !== alternate) {
    alternate.lanes = alternate.lanes | arg3;
  }
}
function enqueueConcurrentHookUpdate(arg0, arg1, arg2, arg3) {
  enqueueUpdate$1(arg0, arg1, arg2, arg3);
  return getRootForUpdatedFiber(arg0);
}
function enqueueConcurrentRenderForLane(arg0, arg1) {
  enqueueUpdate$1(arg0, null, null, arg1);
  return getRootForUpdatedFiber(arg0);
}
function markUpdateLaneFromFiberToRoot(lanes, arg1, arg2) {
  let tmp = lanes;
  lanes.lanes = lanes.lanes | arg2;
  const alternate = lanes.alternate;
  if (null !== alternate) {
    alternate.lanes = alternate.lanes | arg2;
  }
  let _return = tmp.return;
  let flag = false;
  let flag2 = false;
  if (null !== _return) {
    do {
      _return.childLanes = _return.childLanes | arg2;
      let alternate2 = _return.alternate;
      let flag3 = flag;
      let tmp2 = _return;
      if (null !== alternate2) {
        alternate2.childLanes = alternate2.childLanes | arg2;
      }
      let tmp3 = flag3;
      if (22 === _return.tag) {
        let stateNode = _return.stateNode;
        let tmp4 = null === stateNode || stateNode._visibility & 1;
        if (!tmp4) {
          flag3 = true;
        }
        tmp3 = flag3;
      }
      _return = _return.return;
      flag = tmp3;
      tmp = tmp2;
      flag2 = tmp3;
    } while (null !== _return);
  }
  let tmp5 = null;
  if (3 === tmp.tag) {
    const stateNode2 = tmp.stateNode;
    if (flag2) {
      flag2 = null !== arg1;
    }
    tmp5 = stateNode2;
    if (flag2) {
      const diff = 31 - clz32Fallback(arg2);
      const hiddenUpdates = stateNode2.hiddenUpdates;
      if (null === hiddenUpdates[diff]) {
        const items = [arg1];
        hiddenUpdates[diff] = items;
      } else {
        hiddenUpdates[diff].push(arg1);
      }
      arg1.lane = arg2 | 536870912;
      tmp5 = stateNode2;
    }
  }
  return tmp5;
}
function getRootForUpdatedFiber(arg0) {
  let tmp = arg0;
  if (50 < c187) {
    c187 = 0;
    c188 = null;
    const _Error = Error;
    throw Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
  } else {
    let _return = tmp.return;
    if (null !== _return) {
      do {
        tmp = _return;
        _return = _return.return;
      } while (null !== tmp3);
    }
    let stateNode = null;
    if (3 === tmp.tag) {
      stateNode = tmp.stateNode;
    }
    return stateNode;
  }
}
function initializeUpdateQueue(baseState) {
  baseState.updateQueue = { baseState: baseState.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
}
function cloneUpdateQueue(updateQueue, updateQueue2) {
  updateQueue = updateQueue.updateQueue;
  if (updateQueue2.updateQueue === updateQueue) {
    const obj = { callbacks: null };
    ({ baseState: obj.baseState, firstBaseUpdate: obj.firstBaseUpdate, lastBaseUpdate: obj.lastBaseUpdate, shared: obj.shared } = updateQueue);
    updateQueue2.updateQueue = obj;
  }
}
function createUpdate(lane) {
  return { lane, tag: 0, payload: null, callback: null, next: null };
}
function enqueueUpdate(updateQueue, next, arg2) {
  updateQueue = updateQueue.updateQueue;
  if (null === updateQueue) {
    return null;
  } else {
    const shared = updateQueue.shared;
    if (0 !== (c157 & 2)) {
      if (null === shared.pending) {
        next.next = next;
      } else {
        next.next = shared.pending.next;
        shared.pending.next = next;
      }
      shared.pending = next;
      const tmp9 = getRootForUpdatedFiber(updateQueue);
      markUpdateLaneFromFiberToRoot(updateQueue, null, arg2);
      return tmp9;
    } else {
      enqueueUpdate$1(updateQueue, shared, next, arg2);
      return getRootForUpdatedFiber(updateQueue);
    }
  }
}
function entangleTransitions(pendingLanes, updateQueue, arg2) {
  updateQueue = updateQueue.updateQueue;
  if (null !== updateQueue) {
    const shared = updateQueue.shared;
    if (0 !== (arg2 & 4194048)) {
      shared.lanes = arg2 | shared.lanes & pendingLanes.pendingLanes;
      markRootEntangled(pendingLanes, arg2 | shared.lanes & pendingLanes.pendingLanes);
    }
  }
}
function enqueueCapturedUpdate(arg0, next) {
  let alternate;
  let obj;
  let tmp7;
  let updateQueue;
  ({ updateQueue, alternate } = arg0);
  if (null !== alternate) {
    const updateQueue2 = alternate.updateQueue;
    if (updateQueue === updateQueue2) {
      let iter = updateQueue.firstBaseUpdate;
      let tmp = null;
      let tmp2 = next;
      let tmp3 = null;
      if (null !== iter) {
        do {
          obj = { callback: null, next: null };
          ({ lane: obj.lane, tag: obj.tag, payload: obj.payload } = iter);
          tmp7 = obj;
          if (null !== tmp3) {
            tmp3.next = obj;
            tmp7 = tmp;
          }
          iter = iter.next;
          tmp = tmp7;
          tmp3 = obj;
        } while (null !== iter);
        tmp2 = next;
        if (null !== obj) {
          obj.next = next;
          tmp2 = tmp7;
        }
      }
      const obj3 = { baseState: updateQueue2.baseState, firstBaseUpdate: tmp2, lastBaseUpdate: next };
      ({ shared: obj2.shared, callbacks: obj2.callbacks } = updateQueue2);
      arg0.updateQueue = obj3;
    }
  }
  const lastBaseUpdate = updateQueue.lastBaseUpdate;
  if (null === lastBaseUpdate) {
    updateQueue.firstBaseUpdate = next;
  } else {
    lastBaseUpdate.next = next;
  }
  updateQueue.lastBaseUpdate = next;
}
function suspendIfUpdateReadFromEntangledAsyncAction() {
  const tmp = c119;
  if (tmp) {
    if (null !== c106) {
      throw c106;
    }
  }
}
function processUpdateQueue(updateQueue, item10030, arr, arg3) {
  let firstBaseUpdate;
  let lastBaseUpdate;
  let obj;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp31;
  let tmp32;
  let tmp33;
  c119 = false;
  updateQueue = updateQueue.updateQueue;
  c118 = false;
  ({ firstBaseUpdate, lastBaseUpdate } = updateQueue);
  let tmp = firstBaseUpdate;
  if (null !== updateQueue.shared.pending) {
    updateQueue.shared.pending = null;
    const next = iter.next;
    updateQueue.shared.pending.next = null;
    let tmp2 = next;
    if (null !== lastBaseUpdate) {
      lastBaseUpdate.next = next;
      tmp2 = firstBaseUpdate;
    }
    const alternate = updateQueue.alternate;
    tmp = tmp2;
    if (null !== alternate) {
      const updateQueue2 = alternate.updateQueue;
      const lastBaseUpdate2 = updateQueue2.lastBaseUpdate;
      tmp = tmp2;
      if (lastBaseUpdate2 !== updateQueue.shared.pending) {
        if (null === lastBaseUpdate2) {
          updateQueue2.firstBaseUpdate = next;
        } else {
          lastBaseUpdate2.next = next;
        }
        updateQueue2.lastBaseUpdate = updateQueue.shared.pending;
        tmp = tmp2;
      }
    }
  }
  if (null !== tmp) {
    let tmp16;
    let baseState = updateQueue.baseState;
    let num = 0;
    let iter2 = tmp;
    let tmp28 = null;
    let tmp29 = null;
    let tmp30 = null;
    while (true) {
      let tmp14;
      let tmp3 = iter2.lane & -536870913;
      let tmp4 = tmp3 !== iter2.lane;
      let tmp11 = tmp31;
      let tmp12 = tmp32;
      let tmp13 = tmp33;
      if (tmp4) {
        tmp14 = (c160 & tmp3) === tmp3;
      } else {
        tmp14 = (arg3 & tmp3) === tmp3;
      }
      if (tmp14) {
        let callResult;
        let tmp24;
        let tmp20 = 0 !== tmp3;
        if (tmp20) {
          tmp20 = tmp3 === c105;
        }
        if (tmp20) {
          c119 = true;
        }
        let tmp22 = tmp30;
        if (null !== tmp30) {
          let obj3 = { lane: 0, tag: null, payload: null, callback: null, next: null };
          ({ tag: obj2.tag, payload: obj2.payload } = iter2);
          tmp30.next = obj3;
          tmp22 = obj3;
        }
        let tag = iter2.tag;
        if (1 === tag) {
          let payload2 = iter2.payload;
          callResult = payload2;
          tmp24 = payload2;
          if ("function" === typeof payload2) {
            callResult = payload2.call(arr, baseState, item10030);
            tmp24 = payload2;
          }
        } else {
          if (3 === tag) {
            updateQueue.flags = updateQueue.flags & -65537 | 128;
          } else if (0 !== tag) {
            callResult = baseState;
            tmp24 = updateQueue;
            if (2 === tag) {
              c118 = true;
              callResult = baseState;
              tmp24 = updateQueue;
            }
          }
          let payload = iter2.payload;
          let callResult1 = payload;
          if ("function" === typeof payload) {
            callResult1 = payload.call(arr, baseState, item10030);
          }
          callResult = baseState;
          tmp24 = payload;
          if (null !== callResult1) {
            callResult = baseState;
            tmp24 = payload;
            if (undefined !== callResult1) {
              callResult = assign({}, baseState, callResult1);
              tmp24 = payload;
            }
          }
        }
        let callback = iter2.callback;
        tmp18 = num;
        tmp16 = tmp28;
        tmp17 = tmp29;
        obj = tmp22;
        tmp19 = callResult;
        tmp11 = tmp24;
        tmp12 = iter2;
        tmp13 = arr;
        if (null !== callback) {
          updateQueue.flags = updateQueue.flags | 64;
          if (tmp4) {
            updateQueue.flags = updateQueue.flags | 8192;
          }
          let callbacks = updateQueue.callbacks;
          if (null === callbacks) {
            let items = [callback];
            updateQueue.callbacks = items;
            tmp18 = num;
            tmp16 = tmp28;
            tmp17 = tmp29;
            obj = tmp22;
            tmp19 = callResult;
            tmp11 = tmp24;
            tmp12 = iter2;
            tmp13 = arr;
          } else {
            arr = callbacks.push(callback);
            tmp18 = num;
            tmp16 = tmp28;
            tmp17 = tmp29;
            obj = tmp22;
            tmp19 = callResult;
            tmp11 = tmp24;
            tmp12 = iter2;
            tmp13 = arr;
          }
        }
      } else {
        obj = { lane: tmp3, next: null };
        ({ tag: obj.tag, payload: obj.payload, callback: obj.callback } = iter2);
        tmp16 = baseState;
        tmp17 = obj;
        if (null !== tmp30) {
          tmp30.next = obj;
          tmp16 = tmp28;
          tmp17 = tmp29;
        }
        tmp18 = num | tmp3;
        tmp19 = baseState;
      }
      iter2 = iter2.next;
      num = tmp18;
      tmp28 = tmp16;
      tmp29 = tmp17;
      tmp30 = obj;
      baseState = tmp19;
      tmp31 = tmp11;
      tmp32 = tmp12;
      tmp33 = tmp13;
      if (null !== iter2) {
        continue;
      } else {
        let iter3 = updateQueue.shared.pending;
        if (null === iter3) {
          break;
        } else {
          iter2 = iter3.next;
          iter3.next = null;
          updateQueue.lastBaseUpdate = iter3;
          updateQueue.shared.pending = null;
          num = tmp18;
          tmp28 = tmp16;
          tmp29 = tmp17;
          tmp30 = obj;
          baseState = tmp19;
          tmp31 = tmp11;
          tmp32 = tmp12;
          tmp33 = tmp13;
          continue;
        }
      }
      continue;
    }
    if (null === obj) {
      tmp16 = tmp19;
    }
    updateQueue.baseState = tmp16;
    updateQueue.firstBaseUpdate = tmp17;
    updateQueue.lastBaseUpdate = obj;
    if (null === tmp) {
      updateQueue.shared.lanes = 0;
    }
    closure_168 = closure_168 | tmp18;
    updateQueue.lanes = tmp18;
    updateQueue.memoizedState = tmp19;
  }
}
function callCallback(call, arr) {
  if ("function" !== typeof call) {
    const _Error = Error;
    throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + call);
  } else {
    call.call(arr);
  }
}
function commitCallbacks(callbacks, arg1) {
  let length;
  callbacks = callbacks.callbacks;
  if (null !== callbacks) {
    callbacks.callbacks = null;
    let num = 0;
    if (0 < callbacks.length) {
      do {
        let tmp2 = callCallback(callbacks[num], arg1);
        num = num + 1;
        length = callbacks.length;
      } while (num < length);
    }
  }
}
function pushHiddenContext(arg0, baseLanes) {
  push(closure_121, closure_166);
  push(closure_120, baseLanes);
  closure_166 = closure_166 | baseLanes.baseLanes;
}
function reuseHiddenContextOnStack() {
  push(closure_121, c166);
  push(ref7, ref7.current);
}
function popHiddenContext() {
  const current = ref8.current;
  pop(closure_120);
  pop(ref8);
}
function throwInvalidHookError() {
  throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
}
function areHookInputsEqual(arg0, arg1) {
  if (null === arg1) {
    return false;
  } else {
    if (0 < arg1.length) {
      let num2 = 0;
      if (0 < arg0.length) {
        while (is(arg0[num2], arg1[num2])) {
          let sum = num2 + 1;
          if (sum < arg1.length) {
            num2 = sum;
          }
        }
        return false;
      }
    }
    return true;
  }
}
function renderWithHooks(memoizedState, arg1, fn, arg3, arg4, arg5) {
  let closure_122 = arg5;
  let closure_123 = arg1;
  arg1.memoizedState = null;
  arg1.updateQueue = null;
  arg1.lanes = 0;
  if (null !== memoizedState) {
    let tmp2;
    if (null !== memoizedState.memoizedState) {
      tmp2 = closure_134;
    }
    tmp.H = tmp2;
    let tmp3 = fn(arg3, arg4);
    c128 = false;
    const tmp4 = c127;
    if (tmp4) {
      tmp3 = renderWithHooksAgain(arg1, fn, arg3, arg4);
    }
    finishRenderingHooks(memoizedState);
    return tmp3;
  }
  tmp2 = closure_133;
}
function finishRenderingHooks(dependencies) {
  let c124;
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = H;
  c122 = 0;
  let c123 = null;
  const tmp = null !== _null4 && null !== _null4.next;
  _null4 = null;
  let c125 = null;
  c126 = false;
  c129 = 0;
  c130 = null;
  if (tmp) {
    const _Error = Error;
    throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
  } else {
    const tmp3 = null === dependencies || c146;
    if (!tmp3) {
      dependencies = dependencies.dependencies;
      const tmp4 = null !== dependencies && checkIfContextChanged(dependencies);
      if (tmp4) {
        c146 = true;
      }
    }
  }
}
function renderWithHooksAgain(updateQueue, arg1, arg2, arg3) {
  let closure_123 = updateQueue;
  let num = 0;
  while (true) {
    if (c127) {
      c130 = null;
    }
    c129 = 0;
    c127 = false;
    if (25 <= num) {
      break;
    } else {
      let c124 = null;
      let c125 = null;
      let sum = num + 1;
      if (null != updateQueue.updateQueue) {
        updateQueue = updateQueue.updateQueue;
        updateQueue.lastEffect = null;
        updateQueue.events = null;
        updateQueue.stores = null;
        if (null != updateQueue.memoCache) {
          updateQueue.memoCache.index = 0;
        }
      }
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = H2;
      num = sum;
      if (c127) {
        continue;
      } else {
        return tmp6;
      }
    }
  }
  throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
}
function TransitionAwareHostComponent() {
  const H = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H;
  const first = H.useState()[0];
  let tmp = first;
  if ("function" === typeof first.then) {
    tmp = useThenable(first);
  }
  memoizedState = null;
  const first1 = H.useState()[0];
  if (null !== _null4) {
    memoizedState = _null4.memoizedState;
  }
  if (memoizedState !== first1) {
    _null3.flags = _null3.flags | 1024;
  }
  return tmp;
}
function bailoutHooks(updateQueue, flags, arg2) {
  flags.updateQueue = updateQueue.updateQueue;
  flags.flags = flags.flags & -2053;
  updateQueue.lanes = updateQueue.lanes & ~arg2;
}
function resetHooksOnUnwind(memoizedState) {
  const tmp = c126;
  if (tmp) {
    let iter = memoizedState.memoizedState;
    if (null !== iter) {
      do {
        let queue = iter.queue;
        if (null !== queue) {
          queue.pending = null;
        }
        iter = iter.next;
      } while (null !== iter);
    }
    c126 = false;
  }
  c122 = 0;
  let c123 = null;
  let c124 = null;
  let c125 = null;
  c127 = false;
  c129 = 0;
  c130 = null;
}
function mountWorkInProgressHook() {
  let obj;
  const next = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  if (null === next) {
    c123.memoizedState = next;
  } else {
    next.next = next;
  }
  return next;
}
function updateWorkInProgressHook() {
  let next;
  let next2;
  let obj;
  if (null === next) {
    const alternate = _null3.alternate;
    memoizedState = null;
    if (null !== alternate) {
      memoizedState = alternate.memoizedState;
    }
    next = memoizedState;
  } else {
    next = next.next;
  }
  if (null === next) {
    next2 = _null3.memoizedState;
  } else {
    next2 = next.next;
  }
  if (null !== next2) {
    next = next2;
  } else if (null === next) {
    if (null === _null3.alternate) {
      const _Error2 = Error;
      throw Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.");
    } else {
      const _Error = Error;
      throw Error("Rendered more hooks than during the previous render.");
    }
  } else {
    next = { memoizedState: next.memoizedState, baseState: next.baseState, baseQueue: next.baseQueue, queue: next.queue, next: null };
    if (null === next) {
      _null3.memoizedState = next;
    } else {
      next.next = next;
    }
  }
  return next;
}
function createFunctionComponentUpdateQueue() {
  return { lastEffect: null, events: null, stores: null, memoCache: null };
}
function useThenable(arg0) {
  let next;
  closure_129 = closure_129 + 1;
  const tmp = closure_129;
  if (null === closure_130) {
    closure_130 = [];
  }
  const tmp2 = trackUsedThenable(closure_130, arg0, tmp);
  if (null === _null5) {
    next = tmp3.memoizedState;
  } else {
    next = _null5.next;
  }
  if (null === next) {
    const alternate = tmp3.alternate;
    if (null !== alternate) {
      let tmp6;
      if (null !== alternate.memoizedState) {
        tmp6 = closure_134;
      }
      tmp5.H = tmp6;
    }
    tmp6 = closure_133;
  }
  return tmp2;
}
function use($$typeof) {
  if (null !== $$typeof) {
    if ("object" === typeof $$typeof) {
      if ("function" === typeof $$typeof.then) {
        return useThenable($$typeof);
      } else if ($$typeof.$$typeof === closure_15) {
        return readContext($$typeof);
      }
    }
  }
  throw Error("An unsupported type was passed to use(): " + String($$typeof));
}
function useMemoCache(arg0) {
  let data;
  let data1;
  let index;
  let updateQueue = _null3.updateQueue;
  let memoCache1 = null;
  if (null !== updateQueue) {
    memoCache1 = updateQueue.memoCache;
  }
  let tmp2 = memoCache1;
  if (null == memoCache1) {
    const alternate = _null3.alternate;
    tmp2 = memoCache1;
    if (null !== alternate) {
      const updateQueue2 = alternate.updateQueue;
      let tmp4 = memoCache1;
      if (null !== updateQueue2) {
        const memoCache = updateQueue2.memoCache;
        if (null != memoCache) {
          const obj = { data: data1.map((arr) => arr.slice()), index: 0 };
          data1 = memoCache.data;
          memoCache1 = obj;
        }
        tmp4 = memoCache1;
      }
      tmp2 = tmp4;
    }
  }
  if (null == tmp2) {
    tmp2 = { data: [], index: 0 };
    const obj2 = { data: [], index: 0 };
  }
  if (null === updateQueue) {
    const tmp6 = createFunctionComponentUpdateQueue();
    _null3.updateQueue = tmp6;
    updateQueue = tmp6;
  }
  updateQueue.memoCache = tmp2;
  let tmp8 = tmp2.data[tmp2.index];
  if (undefined === tmp8) {
    const _Array = Array;
    ({ data, index } = tmp2);
    const ArrayResult = Array(arg0);
    data[index] = ArrayResult;
    let num3 = 0;
    tmp8 = ArrayResult;
    if (0 < arg0) {
      do {
        ArrayResult[num3] = closure_22;
        num3 = num3 + 1;
        tmp8 = ArrayResult;
      } while (num3 < arg0);
    }
  }
  tmp2.index = tmp2.index + 1;
  return tmp8;
}
function basicStateReducer(arg0, fn) {
  let tmp = fn;
  if ("function" === typeof fn) {
    tmp = fn(arg0);
  }
  return tmp;
}
function updateReducer(arg0) {
  return updateReducerImpl(updateWorkInProgressHook(), c124, arg0);
}
function updateReducerImpl(queue, arg1, lastRenderedReducer) {
  let flag4;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  queue = queue.queue;
  if (null === queue) {
    const _Error = Error;
    throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
  } else {
    queue.lastRenderedReducer = lastRenderedReducer;
    let iter = iter3;
    if (null !== queue.pending) {
      if (null !== queue.baseQueue) {
        queue.baseQueue.next = queue.pending.next;
        queue.pending.next = queue.baseQueue.next;
      }
      arg1.baseQueue = queue.pending;
      queue.pending = null;
      iter = iter4;
    }
    const baseState = queue.baseState;
    if (null === iter) {
      queue.memoizedState = baseState;
    } else {
      const next = iter.next;
      let tmp3 = baseState;
      let tmp4 = null;
      let tmp5 = null;
      let tmp6 = null;
      let iter2 = next;
      let flag2 = false;
      while (true) {
        let tmp15;
        let tmp21;
        let tmp17;
        let tmp18;
        let obj;
        let tmp22;
        let tmp7 = iter2.lane & -536870913;
        if (tmp7 !== iter2.lane) {
          tmp15 = (c160 & tmp7) === tmp7;
        } else {
          tmp15 = (c122 & tmp7) === tmp7;
        }
        if (tmp15) {
          let next3;
          let tmp23;
          let tmp24;
          let flag3;
          let revertLane = iter2.revertLane;
          if (0 === revertLane) {
            let tmp32 = tmp6;
            if (null !== tmp6) {
              obj5 = { lane: 0, revertLane: 0, next: null };
              ({ action: obj3.action, hasEagerState: obj3.hasEagerState, eagerState: obj3.eagerState } = iter2);
              tmp6.next = obj5;
              tmp32 = obj5;
            }
            tmp23 = tmp4;
            tmp24 = tmp5;
            obj6 = tmp32;
            flag3 = flag2;
            if (tmp7 === c105) {
              tmp23 = tmp4;
              tmp24 = tmp5;
              obj6 = tmp32;
              flag3 = true;
            }
            let action = iter2.action;
            let tmp34 = c128;
            if (tmp34) {
              let tmp35 = lastRenderedReducer(tmp3, action);
            }
            tmp21 = iter2.hasEagerState ? iter2.eagerState : lastRenderedReducer(tmp3, action);
            tmp17 = tmp23;
            tmp18 = tmp24;
            obj = obj6;
            tmp22 = flag3;
          } else if ((c122 & revertLane) === revertLane) {
            let next2 = iter2.next;
            tmp28 = tmp3;
            tmp29 = tmp4;
            tmp30 = tmp5;
            tmp31 = tmp6;
            next3 = next2;
            flag4 = flag2;
            if (revertLane === c105) {
              tmp28 = tmp3;
              tmp29 = tmp4;
              tmp30 = tmp5;
              tmp31 = tmp6;
              next3 = next2;
              flag4 = true;
            }
          } else {
            obj6 = { lane: 0, next: null };
            ({ revertLane: obj2.revertLane, action: obj2.action, hasEagerState: obj2.hasEagerState, eagerState: obj2.eagerState } = iter2);
            tmp23 = tmp3;
            tmp24 = obj6;
            if (null !== tmp6) {
              tmp6.next = obj6;
              tmp23 = tmp4;
              tmp24 = tmp5;
            }
            _null3.lanes = _null3.lanes | revertLane;
            closure_168 = closure_168 | revertLane;
            flag3 = flag2;
          }
          if (null === next3) {
            break;
          } else {
            tmp3 = tmp28;
            tmp4 = tmp29;
            tmp5 = tmp30;
            tmp6 = tmp31;
            flag2 = flag4;
            iter2 = next3;
            if (next3 === next) {
              break;
            }
          }
        } else {
          obj = { lane: tmp7, next: null };
          ({ revertLane: obj.revertLane, action: obj.action, hasEagerState: obj.hasEagerState, eagerState: obj.eagerState } = iter2);
          tmp17 = tmp3;
          tmp18 = obj;
          if (null !== tmp6) {
            tmp6.next = obj;
            tmp17 = tmp4;
            tmp18 = tmp5;
          }
          _null3.lanes = _null3.lanes | tmp7;
          closure_168 = closure_168 | tmp7;
          tmp21 = tmp3;
          tmp22 = flag2;
        }
        next3 = iter2.next;
        tmp28 = tmp21;
        tmp29 = tmp17;
        tmp30 = tmp18;
        tmp31 = obj;
        flag4 = tmp22;
      }
      let tmp36 = tmp28;
      if (null !== tmp31) {
        tmp31.next = tmp30;
        tmp36 = tmp29;
      }
      if (!is(tmp28, queue.memoizedState)) {
        c146 = true;
        if (flag4) {
          if (null !== c106) {
            throw c106;
          }
        }
      }
      queue.memoizedState = tmp28;
      queue.baseState = tmp36;
      queue.baseQueue = tmp31;
      queue.lastRenderedState = tmp28;
    }
    if (null === iter) {
      queue.lanes = 0;
    }
    const items = [queue.memoizedState, queue.dispatch];
    return items;
  }
}
function rerenderReducer(lastRenderedReducer) {
  let tmp2;
  const tmp = updateWorkInProgressHook();
  const queue = tmp.queue;
  if (null === queue) {
    const _Error = Error;
    throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
  } else {
    queue.lastRenderedReducer = lastRenderedReducer;
    memoizedState = tmp.memoizedState;
    let tmp4 = memoizedState;
    const dispatch = queue.dispatch;
    if (null !== queue.pending) {
      queue.pending = null;
      const next = iter2.next;
      let iter = next;
      do {
        tmp2 = lastRenderedReducer(memoizedState, iter.action);
        iter = iter.next;
        memoizedState = tmp2;
      } while (iter !== next);
      if (!is(tmp2, tmp.memoizedState)) {
        c146 = true;
      }
      tmp.memoizedState = tmp2;
      if (null === tmp.baseQueue) {
        tmp.baseState = tmp2;
      }
      queue.lastRenderedState = tmp2;
      tmp4 = tmp2;
    }
    const items = [tmp4, dispatch];
    return items;
  }
}
function updateSyncExternalStore(bindResult1, fn) {
  const tmp2 = updateWorkInProgressHook();
  const tmp3 = fn();
  let tmp5 = c124;
  const tmp4 = is;
  if (!c124) {
    tmp5 = tmp2;
  }
  const tmp6 = !tmp4(tmp5.memoizedState, tmp3);
  if (tmp6) {
    tmp2.memoizedState = tmp3;
    c146 = true;
  }
  const queue = tmp2.queue;
  const items = [bindResult1];
  updateEffectImpl(2048, 8, subscribeToStore.bind(null, _null3, queue, bindResult1), items);
  if (queue.getSnapshot === fn) {
    return tmp3;
  }
  _null3.flags = _null3.flags | 2048;
  const tmp9 = createEffectInstance();
  pushSimpleEffect(9, tmp9, updateStoreInstance.bind(null, _null3, queue, tmp3, fn), null);
  if (null === c158) {
    const _Error = Error;
    throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
  } else if (0 === (c122 & 124)) {
    pushStoreConsistencyCheck(_null3, fn, tmp3);
  }
}
function pushStoreConsistencyCheck(flags, getSnapshot, value) {
  flags.flags = flags.flags | 16384;
  const obj = { getSnapshot, value };
  const updateQueue = _null3.updateQueue;
  if (null === updateQueue) {
    const tmp3 = createFunctionComponentUpdateQueue();
    _null3.updateQueue = tmp3;
    const items = [obj];
    tmp3.stores = items;
  } else {
    const stores = updateQueue.stores;
    if (null === stores) {
      const items1 = [obj];
      updateQueue.stores = items1;
    } else {
      stores.push(obj);
    }
  }
}
function updateStoreInstance(arg0, arg1, value, getSnapshot) {
  arg1.value = value;
  arg1.getSnapshot = getSnapshot;
  if (checkIfSnapshotChanged(arg1)) {
    forceStoreRerender(arg0);
  }
}
function subscribeToStore(arg0, arg1, fn) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  return fn(() => {
    if (checkIfSnapshotChanged(closure_1)) {
      forceStoreRerender(closure_0);
    }
  });
}
function checkIfSnapshotChanged(getSnapshot) {
  try {
    return !is(tmp, getSnapshot.getSnapshot());
  } catch (err) {
    return true;
  }
}
function forceStoreRerender(arg0) {
  const tmp = enqueueConcurrentRenderForLane(arg0, 2);
  if (null !== tmp) {
    scheduleUpdateOnFiber(tmp, arg0, 2);
  }
}
function mountStateImpl(fn) {
  const tmp = mountWorkInProgressHook();
  let tmp2 = fn;
  if ("function" === typeof fn) {
    const tmp4 = fn();
    tmp2 = tmp4;
    if (c128) {
      setIsStrictModeForDevtools(true);
      try {
        fn();
        setIsStrictModeForDevtools(false);
        tmp2 = tmp4;
      } catch (tmp11) {
        setIsStrictModeForDevtools(false);
        throw tmp11;
      }
    }
  }
  tmp.baseState = tmp2;
  tmp.memoizedState = tmp2;
  const obj = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: basicStateReducer, lastRenderedState: tmp2 };
  tmp.queue = obj;
  return tmp;
}
function updateOptimisticImpl(arg0, arg1, baseState, arg3) {
  let tmp = arg3;
  arg0.baseState = baseState;
  const tmp2 = updateReducerImpl;
  const tmp3 = c124;
  if ("function" !== typeof arg3) {
    tmp = basicStateReducer;
  }
  return tmp2(arg0, tmp3, tmp);
}
function dispatchActionState(arg0, action, fn, fn2, payload) {
  let obj;
  if (isRenderPhaseUpdate(arg0)) {
    const _Error = Error;
    throw Error("Cannot update form state while rendering.");
  } else {
    action = action.action;
    if (null !== action) {
      const pending = {
        payload,
        action,
        next: null,
        isTransition: true,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then(arg0) {
              const listeners = obj.listeners;
              listeners.push(arg0);
            }
      };
      if (null !== __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T) {
        fn(true);
      } else {
        pending.isTransition = false;
      }
      fn2(pending);
      if (null === action.pending) {
        action.pending = pending;
        pending.next = pending;
        runActionStateAction(action, pending);
      } else {
        pending.next = action.pending.next;
        action.pending.next = pending;
        action.pending = pending;
      }
    }
  }
}
function runActionStateAction(state, isTransition) {
  let action;
  let payload;
  ({ action, payload } = isTransition);
  state = state.state;
  if (isTransition.isTransition) {
    const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    const obj = {};
    __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = obj;
    try {
      const actionResult = action(state, payload);
      const S = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
      if (null !== S) {
        tmp20(tmp16, actionResult);
      }
      handleActionReturnValue(state, isTransition, actionResult);
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
    } catch (tmp32) {
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
      throw tmp32;
    }
  } else {
    try {
      const actionResult1 = action(state, payload);
      handleActionReturnValue(state, isTransition, actionResult1);
    } catch (tmp10) {
      onActionError(state, isTransition, tmp10);
    }
  }
}
function handleActionReturnValue(arg0, arg1, promise) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  if (null !== promise) {
    if ("object" === typeof promise) {
      if ("function" === typeof promise.then) {
        promise.then((result) => {
          onActionSuccess(closure_0, closure_1, result);
        }, (arg0) => {
          onActionError(closure_0, closure_1, arg0);
        });
      }
    }
  }
  onActionSuccess(arg0, arg1, promise);
}
function onActionSuccess(pending, arg1, value) {
  arg1.status = "fulfilled";
  arg1.value = value;
  notifyActionListeners(arg1);
  pending.state = value;
  if (null !== pending.pending) {
    if (pending.pending.next === pending.pending) {
      pending.pending = null;
    } else {
      const next = iter2.next;
      pending.pending.next = next;
      runActionStateAction(pending, next);
    }
  }
}
function onActionError(pending, arg1, reason) {
  let iter = arg1;
  pending.pending = null;
  if (null !== pending.pending) {
    do {
      iter.status = "rejected";
      iter.reason = reason;
      let tmp2 = notifyActionListeners(iter);
      iter = iter.next;
    } while (iter !== pending.pending.next);
  }
  pending.action = null;
}
function notifyActionListeners(listeners) {
  let length;
  listeners = listeners.listeners;
  let num = 0;
  if (0 < listeners.length) {
    do {
      let tmp = listeners[num]();
      num = num + 1;
      length = listeners.length;
    } while (num < length);
  }
}
function actionStateReducer(arg0, arg1) {
  return arg1;
}
function mountActionState(action, baseState) {
  let bindResult;
  let bindResult2;
  const tmp = mountWorkInProgressHook();
  tmp.baseState = baseState;
  tmp.memoizedState = baseState;
  const obj = { pending: null, lanes: 0, dispatch: bindResult, lastRenderedReducer: actionStateReducer, lastRenderedState: baseState };
  tmp.queue = obj;
  bindResult = dispatchSetState.bind(null, c123, obj);
  const bindResult1 = dispatchOptimisticSetState.bind(null, c123, false, mountStateImpl(false).queue);
  const tmp4 = mountWorkInProgressHook();
  const obj2 = { state: baseState, dispatch: bindResult2, action, pending: null };
  tmp4.queue = obj2;
  bindResult2 = dispatchActionState.bind(null, c123, obj2, bindResult1, bindResult);
  tmp4.memoizedState = action;
  const items = [baseState, bindResult2, false];
  return items;
}
function updateActionState(arg0) {
  return updateActionStateImpl(updateWorkInProgressHook(), c124, arg0);
}
function updateActionStateImpl(arg0, arg1, queue) {
  const first = updateReducerImpl(arg0, arg1, actionStateReducer)[0];
  if ("object" === typeof first) {
    if (null !== first) {
      let tmp6;
      if ("function" === typeof first.then) {
        try {
          tmp6 = useThenable(promise);
        } catch (tmp22) {
          if (tmp22 === closure_110) {
            throw closure_112;
          } else {
            throw tmp22;
          }
        }
      }
      const tmp10 = updateWorkInProgressHook();
      queue = tmp10.queue;
      const dispatch = queue.dispatch;
      if (queue !== tmp10.memoizedState) {
        _null3.flags = _null3.flags | 2048;
        const tmp15 = createEffectInstance();
        pushSimpleEffect(9, tmp15, actionStateActionEffect.bind(null, queue, queue), null);
      }
      const items = [tmp6, dispatch, tmp2];
      return items;
    }
  }
  tmp6 = first;
}
function actionStateActionEffect(arg0, action) {
  arg0.action = action;
}
function rerenderActionState(memoizedState) {
  const tmp = updateWorkInProgressHook();
  if (null !== c124) {
    return updateActionStateImpl(tmp, tmp2, memoizedState);
  } else {
    updateWorkInProgressHook();
    memoizedState = tmp.memoizedState;
    const tmp5 = updateWorkInProgressHook();
    tmp5.memoizedState = memoizedState;
    const items = [memoizedState, tmp5.queue.dispatch, false];
    return items;
  }
}
function pushSimpleEffect(tag, inst, create, deps) {
  const obj = { tag, create, deps, inst, next: null };
  let updateQueue = _null3.updateQueue;
  if (null === updateQueue) {
    const tmp2 = createFunctionComponentUpdateQueue();
    _null3.updateQueue = tmp2;
    updateQueue = tmp2;
  }
  if (null === updateQueue.lastEffect) {
    obj.next = obj;
    updateQueue.lastEffect = obj;
  } else {
    updateQueue.lastEffect.next = obj;
    obj.next = updateQueue.lastEffect.next;
    updateQueue.lastEffect = obj;
  }
  return obj;
}
function createEffectInstance() {
  return { destroy: undefined, resource: undefined };
}
function updateRef() {
  return updateWorkInProgressHook().memoizedState;
}
function mountEffectImpl(arg0, arg1, arg2, arg3) {
  let tmp2 = null;
  const tmp = mountWorkInProgressHook();
  if (undefined !== arg3) {
    tmp2 = arg3;
  }
  _null3.flags = _null3.flags | arg0;
  const tmp3 = 1 | arg1;
  tmp.memoizedState = pushSimpleEffect(tmp3, createEffectInstance(), arg2, tmp2);
}
function updateEffectImpl(arg0, arg1, arg2, arg3) {
  const tmp = updateWorkInProgressHook();
  let tmp2 = null;
  if (undefined !== arg3) {
    tmp2 = arg3;
  }
  const inst = tmp.memoizedState.inst;
  if (null !== _null4) {
    if (null !== tmp2) {
      if (areHookInputsEqual(tmp2, _null4.memoizedState.deps)) {
        tmp.memoizedState = pushSimpleEffect(arg1, inst, arg2, tmp2);
      }
    }
  }
  _null3.flags = _null3.flags | arg0;
  tmp.memoizedState = pushSimpleEffect(1 | arg1, inst, arg2, tmp2);
}
function mountEffect(arg0, arg1) {
  mountEffectImpl(8390656, 8, arg0, arg1);
}
function updateEffect(arg0, arg1) {
  updateEffectImpl(2048, 8, arg0, arg1);
}
function updateInsertionEffect(arg0, arg1) {
  updateEffectImpl(4, 2, arg0, arg1);
}
function updateLayoutEffect(arg0, arg1) {
  updateEffectImpl(4, 4, arg0, arg1);
}
function imperativeHandleEffect(fn, fn2) {
  let closure_0 = fn2;
  if ("function" === typeof fn2) {
    let closure_1 = fn2(fn());
    return () => {
      if ("function" === typeof closure_1) {
        closure_1();
      } else {
        closure_0(null);
      }
    };
  } else if (null !== fn2) {
    if (undefined !== fn2) {
      fn2.current = fn();
      return () => {
        closure_0.current = null;
      };
    }
  }
}
function updateImperativeHandle(queue, c113, arr) {
  let combined = null;
  if (null !== arr) {
    combined = null;
    if (undefined !== arr) {
      const items = [queue];
      combined = arr.concat(items);
    }
  }
  updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, c113, queue), combined);
}
function mountDebugValue() {

}
function updateCallback(arg0, arg1) {
  const tmp = updateWorkInProgressHook();
  let tmp2 = null;
  if (undefined !== arg1) {
    tmp2 = arg1;
  }
  memoizedState = tmp.memoizedState;
  if (null !== tmp2) {
    if (areHookInputsEqual(tmp2, memoizedState[1])) {
      return memoizedState[0];
    }
  }
  const items = [arg0, tmp2];
  tmp.memoizedState = items;
  return arg0;
}
function updateMemo(fn, arg1) {
  const tmp = updateWorkInProgressHook();
  let tmp2 = null;
  if (undefined !== arg1) {
    tmp2 = arg1;
  }
  memoizedState = tmp.memoizedState;
  if (null !== tmp2) {
    if (areHookInputsEqual(tmp2, memoizedState[1])) {
      return memoizedState[0];
    }
  }
  const tmp4 = fn();
  const tmp5 = c128;
  if (tmp5) {
    setIsStrictModeForDevtools(true);
    try {
      fn();
      setIsStrictModeForDevtools(false);
    } catch (tmp11) {
      setIsStrictModeForDevtools(false);
      throw tmp11;
    }
  }
  const items = [tmp4, tmp2];
  tmp.memoizedState = items;
  return tmp4;
}
function mountDeferredValueImpl(arg0, memoizedState, memoizedState2) {
  if (undefined !== memoizedState2) {
    if (0 === (c122 & 1073741824)) {
      arg0.memoizedState = memoizedState2;
      const tmp3 = requestDeferredLane();
      _null3.lanes = _null3.lanes | tmp3;
      closure_168 = closure_168 | tmp3;
      return memoizedState2;
    }
  }
  arg0.memoizedState = memoizedState;
  return memoizedState;
}
function updateDeferredValueImpl(arg0, arg1, memoizedState, arg3) {
  if (is(memoizedState, arg1)) {
    return memoizedState;
  } else if (null !== ref7.current) {
    const tmp10 = mountDeferredValueImpl(arg0, memoizedState, arg3);
    if (!is(tmp10, arg1)) {
      c146 = true;
    }
    return tmp10;
  } else if (0 === (c122 & 42)) {
    c146 = true;
    arg0.memoizedState = memoizedState;
    return memoizedState;
  } else {
    const tmp5 = requestDeferredLane();
    _null3.lanes = _null3.lanes | tmp5;
    closure_168 = closure_168 | tmp5;
    return arg1;
  }
}
function startTransition(arg0, arg1, arg2, arg3, fn) {
  let num = 8;
  if (0 !== closure_78) {
    num = 8;
    if (8 > closure_78) {
      num = tmp;
    }
  }
  closure_78 = num;
  const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
  const obj = {};
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = obj;
  dispatchOptimisticSetState(arg0, false, arg1, arg2);
  try {
    const promise = fn();
    const S = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
    if (null !== S) {
      tmp6(obj, promise);
    }
    if (null !== promise) {
      if ("object" === typeof promise) {
        if ("function" === typeof promise.then) {
          const tmp23 = chainThenableValue(promise, arg3);
          dispatchSetStateInternal(arg0, arg1, tmp23, requestUpdateLane(arg0));
        }
        closure_78 = tmp2;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
      }
    }
    dispatchSetStateInternal(arg0, arg1, arg3, requestUpdateLane(arg0));
  } catch (tmp33) {
    closure_78 = tmp;
    __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
    throw tmp33;
  }
}
function useHostTransitionStatus() {
  return readContext(closure_79);
}
function updateId() {
  return updateWorkInProgressHook().memoizedState;
}
function updateRefresh() {
  return updateWorkInProgressHook().memoizedState;
}
function refreshCache(arg0) {
  let _return = arg0.return;
  if (null !== _return) {
    const tag = _return.tag;
    while (24 !== tag) {
      if (3 === tag) {
        break;
      } else {
        _return = _return.return;
      }
    }
    const tmp3 = requestUpdateLane(_return);
    const tmp5 = createUpdate(tmp3);
    const tmp7 = enqueueUpdate(_return, tmp5, tmp3);
    if (null !== tmp7) {
      scheduleUpdateOnFiber(tmp7, _return, tmp3);
      entangleTransitions(tmp7, _return, tmp3);
    }
    tmp5.payload = { cache: createCache() };
    const obj = { cache: createCache() };
  }
}
function dispatchReducerAction(arg0, arg1, action) {
  const tmp = requestUpdateLane(arg0);
  const obj = { lane: tmp, revertLane: 0, action, hasEagerState: false, eagerState: null, next: null };
  if (isRenderPhaseUpdate(arg0)) {
    enqueueRenderPhaseUpdate(arg1, obj);
  } else {
    const tmp7 = enqueueConcurrentHookUpdate(arg0, arg1, obj, tmp);
    if (null !== tmp7) {
      scheduleUpdateOnFiber(tmp7, arg0, tmp);
      entangleTransitionUpdate(tmp7, arg1, tmp);
    }
  }
}
function dispatchSetState(arg0, arg1, arg2) {
  dispatchSetStateInternal(arg0, arg1, arg2, requestUpdateLane(arg0));
}
function dispatchSetStateInternal(alternate, lastRenderedReducer, action, lane) {
  const obj = { lane, revertLane: 0, action, hasEagerState: false, eagerState: null, next: null };
  if (isRenderPhaseUpdate(alternate)) {
    enqueueRenderPhaseUpdate(lastRenderedReducer, obj);
  } else {
    alternate = alternate.alternate;
    if (0 === alternate.lanes) {
      if (null === alternate) {
        lastRenderedReducer = lastRenderedReducer.lastRenderedReducer;
        if (null !== lastRenderedReducer) {
          try {
            const lastRenderedState = lastRenderedReducer.lastRenderedState;
            const tmp5Result = tmp5(lastRenderedState, action);
            obj.hasEagerState = true;
            obj.eagerState = tmp5Result;
            if (is(tmp5Result, lastRenderedState)) {
              enqueueUpdate$1(alternate, lastRenderedReducer, obj, 0);
              if (null === c158) {
                finishQueueingConcurrentUpdates();
              }
              return false;
            }
          } catch (err) {
          }
        }
      }
    }
    const tmp25 = enqueueConcurrentHookUpdate(alternate, lastRenderedReducer, obj, lane);
    if (null !== tmp25) {
      scheduleUpdateOnFiber(tmp25, alternate, lane);
      entangleTransitionUpdate(tmp25, lastRenderedReducer, lane);
      return true;
    }
  }
  return false;
}
function dispatchOptimisticSetState(arg0, arg1, arg2, action) {
  const obj = { lane: 2, revertLane: requestTransitionLane(), action, hasEagerState: false, eagerState: null, next: null };
  if (isRenderPhaseUpdate(arg0)) {
    const tmp8 = arg1;
    if (tmp8) {
      const _Error = Error;
      throw Error("Cannot update optimistic state while rendering.");
    }
  } else {
    const tmp5 = enqueueConcurrentHookUpdate(arg0, arg2, obj, 2);
    if (null !== tmp5) {
      scheduleUpdateOnFiber(tmp5, arg0, 2);
    }
  }
}
function isRenderPhaseUpdate(alternate) {
  alternate = alternate.alternate;
  let tmp = alternate === c123;
  if (!tmp) {
    tmp = null !== alternate && alternate === c123;
    const tmp3 = null !== alternate && alternate === c123;
  }
  return tmp;
}
function enqueueRenderPhaseUpdate(pending, next) {
  c126 = true;
  c127 = true;
  if (null === pending.pending) {
    next.next = next;
  } else {
    next.next = pending.pending.next;
    pending.pending.next = next;
  }
  pending.pending = next;
}
function entangleTransitionUpdate(pendingLanes, lanes, arg2) {
  if (0 !== (arg2 & 4194048)) {
    lanes.lanes = arg2 | lanes.lanes & pendingLanes.pendingLanes;
    markRootEntangled(pendingLanes, arg2 | lanes.lanes & pendingLanes.pendingLanes);
  }
}
function unwrapThenable(arg0) {
  closure_137 = closure_137 + 1;
  const tmp = closure_137;
  if (null === closure_136) {
    closure_136 = [];
  }
  return trackUsedThenable(closure_136, arg0, tmp);
}
function coerceRef(arg0, props) {
  let tmp = null;
  if (undefined !== props.props.ref) {
    tmp = ref;
  }
  arg0.ref = tmp;
}
function throwOnInvalidObjectType(arg0, $$typeof) {
  if ($$typeof.$$typeof === closure_7) {
    const _Error2 = Error;
    throw Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.");
  } else {
    const _Object = Object;
    let callResult = toString.call($$typeof);
    const _Error = Error;
    if ("[object Object]" === callResult) {
      const _Object2 = Object;
      const keys = Object.keys($$typeof);
      callResult = `${"object with keys {" + obj.join(", ")}}`;
    }
    throw _Error("Objects are not valid as a React child (found: " + callResult + "). If you meant to render a collection of children, use an array instead.");
  }
}
function resolveLazy(_init) {
  return _init._init(_init._payload);
}
function createChildReconciler(arg0) {
  let closure_0 = arg0;
  function deleteChild(deletions, arg1) {
    const tmp = closure_0;
    if (tmp) {
      deletions = deletions.deletions;
      if (null === deletions) {
        const items = [arg1];
        deletions.deletions = items;
        deletions.flags = deletions.flags | 16;
      } else {
        deletions.push(arg1);
      }
    }
  }
  function deleteRemainingChildren(arg0, arg1) {
    let sibling = arg1;
    if (closure_0) {
      if (null !== sibling) {
        do {
          let tmp2 = deleteChild(arg0, sibling);
          sibling = sibling.sibling;
        } while (null !== sibling);
      }
      return null;
    } else {
      return null;
    }
  }
  function mapRemainingChildren(arg0) {
    let sibling = arg0;
    map = new Map();
    if (null !== arg0) {
      do {
        if (null !== sibling.key) {
          let result = map.set(sibling.key, sibling);
        } else {
          let result1 = map.set(sibling.index, sibling);
        }
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
    return map;
  }
  function useFiber(arg0, arg1) {
    const tmp = createWorkInProgress(arg0, arg1);
    tmp.index = 0;
    tmp.sibling = null;
    return tmp;
  }
  function placeChild(alternate, arg1, index) {
    alternate.index = index;
    const tmp = closure_0;
    if (tmp) {
      alternate = alternate.alternate;
      if (null !== alternate) {
        index = alternate.index;
        if (index < arg1) {
          alternate.flags = alternate.flags | 67108866;
          index = arg1;
        }
        return index;
      } else {
        alternate.flags = alternate.flags | 67108866;
        return arg1;
      }
    } else {
      alternate.flags = alternate.flags | 1048576;
      return arg1;
    }
  }
  function placeSingleChild(alternate) {
    const tmp = closure_0 && null === alternate.alternate;
    if (tmp) {
      alternate.flags = alternate.flags | 67108866;
    }
    return alternate;
  }
  function updateTextNode(_return, tag, arg2, arg3) {
    if (null !== tag) {
      if (6 === tag.tag) {
        const tmp2 = useFiber(tag, arg2);
        tmp2.return = _return;
        return tmp2;
      }
    }
    const tmp3 = createFiberFromText(arg2, _return.mode, arg3);
    tmp3.return = _return;
    return tmp3;
  }
  function updateElement(_return, elementType, type, arg3) {
    type = type.type;
    if (type === updateFragment) {
      return updateFragment(_return, elementType, type.props.children, arg3, type.key);
    } else {
      if (null !== elementType) {
        const tmp9 = useFiber(elementType, type.props);
        coerceRef(tmp9, type);
        tmp9.return = _return;
        return tmp9;
      }
      const tmp5 = createFiberFromTypeAndProps(type.type, type.key, type.props, undefined, _return.mode, arg3);
      coerceRef(tmp5, type);
      tmp5.return = _return;
      return tmp5;
    }
  }
  function updatePortal(_return, tag, containerInfo, arg3) {
    if (null !== tag) {
      if (4 === tag.tag) {
        if (tag.stateNode.containerInfo === containerInfo.containerInfo) {
          if (tag.stateNode.implementation === containerInfo.implementation) {
            let children = containerInfo.children;
            const tmp = useFiber;
            if (!children) {
              children = [];
            }
            const tmpResult = tmp(tag, children);
            tmpResult.return = _return;
            return tmpResult;
          }
        }
      }
    }
    const tmp3 = createFiberFromPortal(containerInfo, _return.mode, arg3);
    tmp3.return = _return;
    return tmp3;
  }
  function updateFragment(_return, tag, arg2, arg3, arg4) {
    if (null !== tag) {
      if (7 === tag.tag) {
        const tmp2 = useFiber(tag, arg2);
        tmp2.return = _return;
        return tmp2;
      }
    }
    const tmp3 = createFiberFromFragment(arg2, _return.mode, arg3, arg4);
    tmp3.return = _return;
    return tmp3;
  }
  function createChild(mode, $$typeof, arg2) {
    if ("string" !== typeof $$typeof) {
      if ("number" !== typeof $$typeof) {
        if ("bigint" !== typeof $$typeof) {
          if ("object" === typeof $$typeof) {
            if (null !== $$typeof) {
              $$typeof = $$typeof.$$typeof;
              if (updateElement === $$typeof) {
                const tmp23 = createFiberFromTypeAndProps($$typeof.type, $$typeof.key, $$typeof.props, undefined, mode.mode, arg2);
                coerceRef(tmp23, $$typeof);
                tmp23.return = mode;
                return tmp23;
              } else if (updatePortal === $$typeof) {
                const tmp20 = createFiberFromPortal($$typeof, mode.mode, arg2);
                tmp20.return = mode;
                return tmp20;
              } else if (closure_1_20 === $$typeof) {
                return createChild(mode, $$typeof._init($$typeof._payload), arg2);
              } else {
                if (!deleteChild($$typeof)) {
                  if (!getIteratorFn($$typeof)) {
                    if ("function" === typeof $$typeof.then) {
                      return createChild(mode, unwrapThenable($$typeof), arg2);
                    } else if ($$typeof.$$typeof === reconcileChildrenIterator) {
                      return createChild(mode, readContextDuringReconciliation(mode, $$typeof), arg2);
                    } else {
                      throwOnInvalidObjectType(undefined, $$typeof);
                    }
                  }
                }
                const tmp17 = createFiberFromFragment($$typeof, mode.mode, arg2, null);
                tmp17.return = mode;
                return tmp17;
              }
            }
          }
          return null;
        }
      }
    }
    const tmp26 = createFiberFromText("" + $$typeof, mode.mode, arg2);
    tmp26.return = mode;
    return tmp26;
  }
  function updateSlot(arg0, key, $$typeof, arg3) {
    key = null;
    if (null !== key) {
      key = key.key;
    }
    if ("string" !== typeof $$typeof) {
      if ("number" !== typeof $$typeof) {
        if ("bigint" !== typeof $$typeof) {
          if ("object" === typeof $$typeof) {
            if (null !== $$typeof) {
              $$typeof = $$typeof.$$typeof;
              if (updateElement === $$typeof) {
                let tmp35 = null;
                if ($$typeof.key === key) {
                  tmp35 = updateElement(arg0, key, $$typeof, arg3);
                }
                return tmp35;
              } else if (updatePortal === $$typeof) {
                let tmp29 = null;
                if ($$typeof.key === key) {
                  tmp29 = updatePortal(arg0, key, $$typeof, arg3);
                }
                return tmp29;
              } else if (closure_1_20 === $$typeof) {
                return updateSlot(arg0, key, $$typeof._init($$typeof._payload), arg3);
              } else {
                if (!deleteChild($$typeof)) {
                  if (!getIteratorFn($$typeof)) {
                    if ("function" === typeof $$typeof.then) {
                      return updateSlot(arg0, key, unwrapThenable($$typeof), arg3);
                    } else if ($$typeof.$$typeof === reconcileChildrenIterator) {
                      return updateSlot(arg0, key, readContextDuringReconciliation(arg0, $$typeof), arg3);
                    } else {
                      throwOnInvalidObjectType(undefined, $$typeof);
                    }
                  }
                }
                let tmp18 = null;
                if (null === key) {
                  tmp18 = updateFragment(arg0, key, $$typeof, arg3, null);
                }
                return tmp18;
              }
            }
          }
          return null;
        }
      }
    }
    let tmp41 = null;
    if (null === key) {
      tmp41 = updateTextNode(arg0, key, "" + $$typeof, arg3);
    }
    return tmp41;
  }
  function updateFromMap(get, arg1, arg2, $$typeof, arg4) {
    if ("string" !== typeof $$typeof) {
      if ("number" !== typeof $$typeof) {
        if ("bigint" !== typeof $$typeof) {
          if ("object" === typeof $$typeof) {
            if (null !== $$typeof) {
              $$typeof = $$typeof.$$typeof;
              if (updateElement === $$typeof) {
                let key2 = arg2;
                const get2 = get.get;
                if (null !== $$typeof.key) {
                  key2 = $$typeof.key;
                }
                const tmp39 = get2(key2) || null;
                return updateElement(arg1, tmp39, $$typeof, arg4);
              } else if (updatePortal === $$typeof) {
                let key = arg2;
                get = get.get;
                if (null !== $$typeof.key) {
                  key = $$typeof.key;
                }
                const tmp33 = get(key) || null;
                return updatePortal(arg1, tmp33, $$typeof, arg4);
              } else if (closure_1_20 === $$typeof) {
                return updateFromMap(get, arg1, arg2, $$typeof._init($$typeof._payload), arg4);
              } else {
                if (!deleteChild($$typeof)) {
                  if (!getIteratorFn($$typeof)) {
                    if ("function" === typeof $$typeof.then) {
                      return updateFromMap(get, arg1, arg2, unwrapThenable($$typeof), arg4);
                    } else if ($$typeof.$$typeof === reconcileChildrenIterator) {
                      return updateFromMap(get, arg1, arg2, readContextDuringReconciliation(arg1, $$typeof), arg4);
                    } else {
                      throwOnInvalidObjectType(undefined, $$typeof);
                    }
                  }
                }
                const tmp21 = get.get(arg2) || null;
                return updateFragment(arg1, tmp21, $$typeof, arg4, null);
              }
            }
          }
          return null;
        }
      }
    }
    const tmp45 = get.get(arg2) || null;
    return updateTextNode(arg1, tmp45, "" + $$typeof, arg4);
  }
  function reconcileChildrenArray(arg0, arg1, arg2, arg3) {
    let sibling;
    let tmp9;
    closure_0 = arg0;
    let num = 0;
    let tmp = null;
    let tmp2 = null;
    let tmp3 = arg1;
    let num2 = 0;
    if (null !== arg1) {
      let num3 = 0;
      let tmp22 = null;
      let tmp23 = null;
      let tmp24 = arg1;
      let num4 = 0;
      num = 0;
      tmp = null;
      tmp2 = null;
      tmp3 = arg1;
      num2 = 0;
      if (0 < arg2.length) {
        while (true) {
          tmp9 = null;
          sibling = tmp24;
          if (tmp24.index <= num4) {
            sibling = tmp24.sibling;
            tmp9 = tmp24;
          }
          let tmp14 = updateSlot(arg0, tmp9, arg2[num4], arg3);
          if (null === tmp14) {
            break;
          } else {
            let tmp15 = closure_0 && tmp9 && null === tmp14.alternate;
            if (tmp15) {
              let tmp17 = deleteChild(arg0, tmp9);
            }
            let tmp19 = placeChild(tmp14, num3, num4);
            let tmp20 = tmp14;
            if (null !== tmp23) {
              tmp23.sibling = tmp14;
              tmp20 = tmp22;
            }
            let sum = num4 + 1;
            num = tmp19;
            tmp = tmp20;
            tmp2 = tmp14;
            tmp3 = sibling;
            num2 = sum;
            if (null !== sibling) {
              num3 = tmp19;
              tmp22 = tmp20;
              tmp23 = tmp14;
              tmp24 = sibling;
              num4 = sum;
              num = tmp19;
              tmp = tmp20;
              tmp2 = tmp14;
              tmp3 = sibling;
              num2 = sum;
            }
          }
        }
        num = num3;
        tmp = tmp22;
        tmp2 = tmp23;
        num2 = num4;
        tmp3 = tmp9;
        if (null === tmp9) {
          num = num3;
          tmp = tmp22;
          tmp2 = tmp23;
          tmp3 = sibling;
          num2 = num4;
        }
      }
    }
    if (num2 === arg2.length) {
      deleteRemainingChildren(arg0, tmp3);
      return tmp;
    } else if (null === tmp3) {
      let tmp50 = tmp;
      let tmp51 = tmp;
      if (num2 < arg2.length) {
        do {
          let tmp53 = createChild(arg0, arg2[num2], arg3);
          let tmp58 = num;
          let tmp59 = tmp50;
          let tmp60 = tmp2;
          if (null !== tmp53) {
            let tmp63 = tmp53;
            let tmp62 = placeChild(tmp53, num, num2);
            if (null !== tmp2) {
              tmp2.sibling = tmp53;
              tmp63 = tmp50;
            }
            tmp59 = tmp63;
            tmp58 = tmp62;
            tmp60 = tmp53;
          }
          num2 = num2 + 1;
          num = tmp58;
          tmp50 = tmp59;
          tmp2 = tmp60;
          tmp51 = tmp59;
        } while (num2 < arg2.length);
      }
      return tmp51;
    } else {
      const arr = mapRemainingChildren(tmp3);
      let tmp44 = num;
      let tmp45 = tmp;
      let tmp46 = tmp2;
      let sum1 = num2;
      let tmp47 = tmp;
      if (num2 < arg2.length) {
        do {
          let tmp30 = updateFromMap(arr, arg0, sum1, arg2[sum1], arg3);
          let tmp35 = tmp44;
          let tmp36 = tmp45;
          let tmp37 = tmp46;
          if (null !== tmp30) {
            let tmp38 = closure_0 && null !== tmp30.alternate;
            if (tmp38) {
              let key = sum1;
              let _delete = arr.delete;
              if (null !== tmp30.key) {
                key = tmp30.key;
              }
              let _deleteResult = _delete(key);
            }
            let tmp42 = tmp30;
            let tmp41 = placeChild(tmp30, tmp44, sum1);
            if (null !== tmp46) {
              tmp46.sibling = tmp30;
              tmp42 = tmp45;
            }
            tmp36 = tmp42;
            tmp35 = tmp41;
            tmp37 = tmp30;
          }
          sum1 = sum1 + 1;
          tmp44 = tmp35;
          tmp45 = tmp36;
          tmp46 = tmp37;
          tmp47 = tmp36;
        } while (sum1 < arg2.length);
      }
      const tmp48 = closure_0;
      if (tmp48) {
        const item = arr.forEach((item) => {
          deleteChild(closure_0, item);
        });
      }
      return tmp47;
    }
  }
  function reconcileChildrenIterator(arg0, arg1, next, arg3) {
    let iter4;
    let iter6;
    let sibling;
    let tmp7;
    closure_0 = arg0;
    if (null == next) {
      const _Error = Error;
      throw Error("An iterable object provided no iterator.");
    } else {
      const iter7 = next.next();
      let num = 0;
      let tmp20 = null;
      let tmp21 = null;
      let tmp22 = arg1;
      let num2 = 0;
      let iter2 = iter7;
      if (null !== arg1) {
        let num3 = 0;
        let tmp23 = null;
        let tmp24 = null;
        let tmp25 = arg1;
        let num4 = 0;
        let iter3 = iter7;
        num = 0;
        tmp20 = null;
        tmp21 = null;
        tmp22 = arg1;
        num2 = 0;
        iter2 = iter7;
        if (!iter7.done) {
          while (true) {
            tmp7 = null;
            sibling = tmp25;
            if (tmp25.index <= num4) {
              sibling = tmp25.sibling;
              tmp7 = tmp25;
            }
            let tmp12 = updateSlot(arg0, tmp7, iter3.value, arg3);
            if (null === tmp12) {
              break;
            } else {
              let tmp13 = closure_0 && tmp7 && null === tmp12.alternate;
              if (tmp13) {
                let tmp15 = deleteChild(arg0, tmp7);
              }
              let tmp17 = placeChild(tmp12, num3, num4);
              let tmp18 = tmp12;
              if (null !== tmp24) {
                tmp24.sibling = tmp12;
                tmp18 = tmp23;
              }
              let sum = num4 + 1;
              let iter = next.next();
              num = tmp17;
              tmp20 = tmp18;
              tmp21 = tmp12;
              tmp22 = sibling;
              num2 = sum;
              iter2 = iter;
              if (null !== sibling) {
                num3 = tmp17;
                tmp23 = tmp18;
                tmp24 = tmp12;
                tmp25 = sibling;
                num4 = sum;
                iter3 = iter;
                num = tmp17;
                tmp20 = tmp18;
                tmp21 = tmp12;
                tmp22 = sibling;
                num2 = sum;
                iter2 = iter;
              }
            }
          }
          num = num3;
          tmp20 = tmp23;
          tmp21 = tmp24;
          num2 = num4;
          iter2 = iter3;
          tmp22 = tmp7;
          if (null === tmp7) {
            num = num3;
            tmp20 = tmp23;
            tmp21 = tmp24;
            tmp22 = sibling;
            num2 = num4;
            iter2 = iter3;
          }
        }
      }
      if (iter2.done) {
        deleteRemainingChildren(arg0, tmp22);
        return tmp20;
      } else if (null === tmp22) {
        let tmp51 = tmp20;
        let tmp52 = tmp20;
        if (!iter2.done) {
          do {
            let tmp54 = createChild(arg0, iter2.value, arg3);
            let tmp59 = num;
            let tmp60 = tmp51;
            let tmp61 = tmp21;
            if (null !== tmp54) {
              let tmp64 = tmp54;
              let tmp63 = placeChild(tmp54, num, num2);
              if (null !== tmp21) {
                tmp21.sibling = tmp54;
                tmp64 = tmp51;
              }
              tmp60 = tmp64;
              tmp59 = tmp63;
              tmp61 = tmp54;
            }
            num2 = num2 + 1;
            iter6 = next.next();
            num = tmp59;
            tmp51 = tmp60;
            tmp21 = tmp61;
            iter2 = iter6;
            tmp52 = tmp60;
          } while (!iter6.done);
        }
        return tmp52;
      } else {
        const arr = mapRemainingChildren(tmp22);
        let tmp45 = num;
        let tmp46 = tmp20;
        let tmp47 = tmp21;
        let sum1 = num2;
        let iter5 = iter2;
        let tmp48 = tmp20;
        if (!iter2.done) {
          do {
            let tmp31 = updateFromMap(arr, arg0, sum1, iter5.value, arg3);
            let tmp36 = tmp45;
            let tmp37 = tmp46;
            let tmp38 = tmp47;
            if (null !== tmp31) {
              let tmp39 = closure_0 && null !== tmp31.alternate;
              if (tmp39) {
                let key = sum1;
                let _delete = arr.delete;
                if (null !== tmp31.key) {
                  key = tmp31.key;
                }
                let _deleteResult = _delete(key);
              }
              let tmp43 = tmp31;
              let tmp42 = placeChild(tmp31, tmp45, sum1);
              if (null !== tmp47) {
                tmp47.sibling = tmp31;
                tmp43 = tmp46;
              }
              tmp37 = tmp43;
              tmp36 = tmp42;
              tmp38 = tmp31;
            }
            sum1 = sum1 + 1;
            iter4 = next.next();
            tmp45 = tmp36;
            tmp46 = tmp37;
            tmp47 = tmp38;
            iter5 = iter4;
            tmp48 = tmp37;
          } while (!iter4.done);
        }
        const tmp49 = closure_0;
        if (tmp49) {
          const item = arr.forEach((item) => {
            deleteChild(closure_0, item);
          });
        }
        return tmp48;
      }
    }
  }
  function reconcileChildFibersImpl(_return, tag, type, arg3) {
    let tmp10;
    let tmp13;
    let children = type;
    const tmp = "object" === typeof type && null !== type && type.type === updateFragment && null === type.key;
    if (tmp) {
      children = type.props.children;
    }
    if ("object" === typeof children) {
      if (null !== children) {
        const $$typeof = children.$$typeof;
        if (updateElement === $$typeof) {
          let tmp69;
          let sibling2 = tag;
          if (null !== tag) {
            while (sibling2.key !== tmp59) {
              let tmp62 = deleteChild(_return, sibling2);
              sibling2 = sibling2.sibling;
            }
            type = children.type;
            if (type === updateFragment) {
              if (7 === sibling2.tag) {
                deleteRemainingChildren(_return, sibling2.sibling);
                const tmp86 = useFiber(sibling2, children.props.children);
                tmp86.return = _return;
                tmp69 = tmp86;
              } else {
                deleteRemainingChildren(_return, sibling2);
              }
            } else if (sibling2.elementType === type) {
              deleteRemainingChildren(_return, sibling2.sibling);
              tmp69 = useFiber(sibling2, children.props);
              coerceRef(tmp69, children);
              tmp69.return = _return;
            }
            placeSingleChild(tmp69);
            return tmp69;
          }
          if (children.type === updateFragment) {
            const tmp82 = createFiberFromFragment(children.props.children, _return.mode, arg3, children.key);
            tmp82.return = _return;
            tmp69 = tmp82;
          } else {
            const tmp77 = createFiberFromTypeAndProps(children.type, children.key, children.props, undefined, _return.mode, arg3);
            coerceRef(tmp77, children);
            tmp77.return = _return;
            tmp69 = tmp77;
          }
        } else if (updatePortal === $$typeof) {
          let tmp52;
          let sibling = tag;
          if (null !== tag) {
            while (sibling.key !== tmp45) {
              let tmp48 = deleteChild(_return, sibling);
              sibling = sibling.sibling;
            }
            if (4 === sibling.tag) {
              if (sibling.stateNode.containerInfo === children.containerInfo) {
                if (sibling.stateNode.implementation === children.implementation) {
                  deleteRemainingChildren(_return, sibling.sibling);
                  let children1 = children.children;
                  const tmp55 = useFiber;
                  if (!children1) {
                    children1 = [];
                  }
                  const tmp55Result = tmp55(sibling, children1);
                  tmp55Result.return = _return;
                  tmp52 = tmp55Result;
                }
                placeSingleChild(tmp52);
                return tmp52;
              }
            }
            deleteRemainingChildren(_return, sibling);
          }
          tmp52 = createFiberFromPortal(children, _return.mode, arg3);
          tmp52.return = _return;
        } else if (closure_1_20 === $$typeof) {
          return reconcileChildFibersImpl(_return, tag, children._init(children._payload), arg3);
        } else if (deleteChild(children)) {
          return reconcileChildrenArray(_return, tag, children, arg3);
        } else if (getIteratorFn(children)) {
          const obj = getIteratorFn(children);
          if ("function" !== typeof obj) {
            const _Error = Error;
            throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
          } else {
            return reconcileChildrenIterator(_return, tag, obj.call(children), arg3);
          }
        } else if ("function" === typeof children.then) {
          return reconcileChildFibersImpl(_return, tag, unwrapThenable(children), arg3);
        } else if (children.$$typeof === reconcileChildrenIterator) {
          return reconcileChildFibersImpl(_return, tag, readContextDuringReconciliation(_return, children), arg3);
        } else {
          throwOnInvalidObjectType(undefined, children);
        }
      }
    }
    if ("string" !== typeof children) {
      if ("number" !== typeof children) {
        if ("bigint" !== typeof children) {
          deleteRemainingChildren(_return, tag);
          tmp10 = null;
        }
        return tmp10;
      }
    }
    const text = `${promise}`;
    if (null !== tag) {
      if (6 === tag.tag) {
        deleteRemainingChildren(_return, tag.sibling);
        const tmp17 = useFiber(tag, `${promise}`);
        tmp17.return = _return;
        tmp13 = tmp17;
      }
      placeSingleChild(tmp13);
      tmp10 = tmp13;
    }
    deleteRemainingChildren(_return, tag);
    tmp13 = createFiberFromText(text, _return.mode, arg3);
    tmp13.return = _return;
  }
  return (mode, arg1, arg2, lanes) => {
    try {
      c137 = 0;
      c136 = null;
      return reconcileChildFibersImpl(mode, arg1, arg2, lanes);
    } catch (tmp7) {
      if (tmp7 !== closure_1_110) {
        if (tmp7 !== closure_1_112) {
          const tmp20 = createFiberImplClass(29, tmp7, null, mode.mode);
          tmp20.lanes = lanes;
          tmp20.return = mode;
          return tmp20;
        }
      }
      throw tmp7;
    }
  };
}
function pushPrimaryTreeSuspenseHandler(alternate) {
  alternate = alternate.alternate;
  push(closure_142, closure_142.current & 1);
  push(closure_140, alternate);
  if (null === closure_141) {
    if (null !== alternate) {
      if (null === ref7.current) {
        if (null !== alternate.memoizedState) {
          closure_141 = alternate;
        }
      }
    }
    closure_141 = alternate;
  }
}
function pushOffscreenSuspenseHandler(tag) {
  if (22 === tag.tag) {
    push(closure_142, closure_142.current);
    push(closure_140, tag);
    if (null === closure_141) {
      const alternate = tag.alternate;
      const tmp10 = null !== alternate && null !== alternate.memoizedState;
      if (tmp10) {
        closure_141 = tag;
      }
    }
  } else {
    reuseSuspenseHandlerOnStack(undefined);
  }
}
function reuseSuspenseHandlerOnStack() {
  push(closure_142, closure_142.current);
  push(closure_140, closure_140.current);
}
function popSuspenseHandler(arg0) {
  pop(closure_140);
  if (c141 === arg0) {
    c141 = null;
  }
  pop(closure_142);
}
function findFirstSuspended(arg0) {
  let sibling;
  let tmp;
  let tmp2 = arg0;
  if (null !== arg0) {
    while (true) {
      let tmp5;
      let tmp6;
      if (13 === tmp2.tag) {
        memoizedState = tmp2.memoizedState;
        tmp5 = memoizedState;
        if (null !== memoizedState) {
          if (null === memoizedState.dehydrated) {
            return tmp2;
          } else {
            let tmp8 = shim$1();
            let tmp9 = shim$1();
            tmp5 = memoizedState;
          }
        }
      } else {
        if (19 === tmp2.tag) {
          if (undefined !== tmp2.memoizedProps.revealOrder) {
            tmp5 = tmp;
            if (0 !== (tmp2.flags & 128)) {
              break;
            }
          }
        }
        tmp5 = tmp;
        if (null !== tmp2.child) {
          tmp2.child.return = tmp2;
          sibling = tmp2.child;
          tmp6 = tmp;
        }
        tmp2 = sibling;
        tmp = tmp6;
      }
      if (tmp2 !== arg0) {
        let tmp10 = tmp2;
        let tmp11 = tmp2;
        if (null === tmp2.sibling) {
          while (null !== tmp10.return) {
            if (tmp10.return === arg0) {
              break;
            } else {
              let _return = tmp10.return;
              tmp10 = _return;
              tmp11 = _return;
              continue;
            }
          }
          return null;
        }
        ({ return: tmp11.sibling.return, sibling } = tmp11);
        tmp6 = tmp5;
      }
    }
    return tmp2;
  }
  return null;
}
function applyDerivedStateFromProps(memoizedState, arg1, fn, arg3) {
  memoizedState = memoizedState.memoizedState;
  const tmp = fn(arg3, memoizedState);
  let tmp2 = memoizedState;
  if (null !== tmp) {
    tmp2 = memoizedState;
    if (undefined !== tmp) {
      tmp2 = assign({}, memoizedState, tmp);
    }
  }
  memoizedState.memoizedState = tmp2;
  if (0 === memoizedState.lanes) {
    memoizedState.updateQueue.baseState = tmp2;
  }
}
function checkShouldComponentUpdate(stateNode, arg1, arg2, arg3, arg4, arg5, arg6) {
  let flag;
  stateNode = stateNode.stateNode;
  if ("function" === typeof stateNode.shouldComponentUpdate) {
    flag = stateNode.shouldComponentUpdate(arg3, arg5, arg6);
  } else {
    flag = true;
    if (arg1.prototype) {
      flag = true;
      if (arg1.prototype.isPureReactComponent) {
        const tmp3 = shallowEqual(arg2, arg3);
        let tmp4 = !tmp3;
        if (tmp3) {
          tmp4 = !shallowEqual(arg4, arg5);
        }
        flag = tmp4;
      }
    }
  }
  return flag;
}
function constructClassInstance(_reactInternals, contextType, arg2) {
  let tmp = closure_82;
  contextType = contextType.contextType;
  const tmp2 = "object" === typeof contextType && null !== contextType;
  if (tmp2) {
    tmp = readContext(contextType);
  }
  const tmp5 = new contextType(arg2, tmp);
  let state = null;
  if (null !== tmp5.state) {
    state = null;
    if (undefined !== tmp5.state) {
      state = tmp5.state;
    }
  }
  _reactInternals.memoizedState = state;
  tmp5.updater = updater;
  _reactInternals.stateNode = tmp5;
  tmp5._reactInternals = _reactInternals;
  return tmp5;
}
function callComponentWillReceiveProps(arg0, state, arg2, arg3) {
  state = state.state;
  if ("function" === typeof state.componentWillReceiveProps) {
    const result = state.componentWillReceiveProps(arg2, arg3);
  }
  if ("function" === typeof state.UNSAFE_componentWillReceiveProps) {
    const result1 = state.UNSAFE_componentWillReceiveProps(arg2, arg3);
  }
  if (state.state !== state) {
    updater.enqueueReplaceState(state, state.state, null);
  }
}
function mountClassInstance(stateNode, contextType, props, arg3) {
  stateNode = stateNode.stateNode;
  stateNode.props = props;
  stateNode.state = stateNode.memoizedState;
  stateNode.refs = {};
  initializeUpdateQueue(stateNode);
  contextType = contextType.contextType;
  if ("object" === typeof contextType) {
    let tmp3;
    if (null !== contextType) {
      tmp3 = readContext(contextType);
    }
    stateNode.context = tmp3;
    stateNode.state = stateNode.memoizedState;
    const getDerivedStateFromProps = contextType.getDerivedStateFromProps;
    if ("function" === typeof getDerivedStateFromProps) {
      applyDerivedStateFromProps(stateNode, undefined, getDerivedStateFromProps, props);
      stateNode.state = stateNode.memoizedState;
    }
    let tmp10 = "function" === typeof contextType.getDerivedStateFromProps || "function" === typeof stateNode.getSnapshotBeforeUpdate;
    if (!tmp10) {
      tmp10 = "function" !== typeof stateNode.UNSAFE_componentWillMount && "function" !== typeof stateNode.componentWillMount;
    }
    if (!tmp10) {
      const state = stateNode.state;
      if ("function" === typeof stateNode.componentWillMount) {
        stateNode.componentWillMount();
      }
      if ("function" === typeof stateNode.UNSAFE_componentWillMount) {
        const result = stateNode.UNSAFE_componentWillMount();
      }
      if (state !== stateNode.state) {
        updater.enqueueReplaceState(stateNode, stateNode.state, null);
      }
      processUpdateQueue(stateNode, props, stateNode, arg3);
      suspendIfUpdateReadFromEntangledAsyncAction();
      stateNode.state = stateNode.memoizedState;
    }
    if ("function" === typeof stateNode.componentDidMount) {
      stateNode.flags = stateNode.flags | 4194308;
    }
  }
  tmp3 = closure_82;
}
function resolveClassComponentProps(defaultProps, prototype) {
  let tmp2 = prototype;
  if ("ref" in prototype) {
    const obj = {};
    tmp2 = obj;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp2 = obj;
      while (keys[tmp] !== undefined) {
        if ("ref" === tmp5) {
          continue;
        } else {
          obj[tmp5] = prototype[tmp5];
          continue;
        }
        continue;
      }
    }
  }
  defaultProps = defaultProps.defaultProps;
  let tmp6 = tmp2;
  if (defaultProps) {
    let tmp7 = tmp2;
    if (tmp2 === prototype) {
      tmp7 = assign({}, tmp2);
    }
    tmp6 = tmp7;
    const keys1 = Object.keys();
    if (keys1 !== undefined) {
      tmp6 = tmp7;
      while (keys1[tmp2] !== undefined) {
        if (undefined !== tmp7[tmp11]) {
          continue;
        } else {
          tmp7[tmp11] = defaultProps[tmp11];
          continue;
        }
        continue;
      }
    }
  }
  return tmp6;
}
function defaultOnRecoverableError(arg0) {
  closure_144(arg0);
}
function logUncaughtError(onUncaughtError, stack) {
  let closure_0;
  try {
    const obj = { componentStack: stack.stack };
    onUncaughtError.onUncaughtError(stack.value, obj);
  } catch (tmp2) {
    get_BatchedBridge = tmp2;
    const _setTimeout = setTimeout;
    const timerId = setTimeout(() => {
      throw closure_0;
    });
  }
}
function logCaughtError(onCaughtError, tag, stack) {
  let closure_0;
  let stateNode;
  try {
    const obj = { componentStack: stack.stack, errorBoundary: stateNode };
    stateNode = null;
    onCaughtError = onCaughtError.onCaughtError;
    const value = stack.value;
    if (1 === tag.tag) {
      stateNode = tag.stateNode;
    }
    onCaughtError(value, obj);
  } catch (tmp4) {
    get_BatchedBridge = tmp4;
    const _setTimeout = setTimeout;
    const timerId = setTimeout(() => {
      throw closure_0;
    });
  }
}
function createRootErrorUpdate(arg0, arg1, arg2) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  const tmp = createUpdate(arg2);
  tmp.tag = 3;
  tmp.payload = { element: null };
  tmp.callback = () => {
    logUncaughtError(closure_0, closure_1);
  };
  return tmp;
}
function createClassErrorUpdate(arg0) {
  const tmp = createUpdate(arg0);
  tmp.tag = 3;
  return tmp;
}
function initializeClassErrorUpdate(arg0, arg1, type, value) {
  let closure_0 = arg1;
  let closure_1 = type;
  const getDerivedStateFromError = type.type.getDerivedStateFromError;
  if ("function" === typeof getDerivedStateFromError) {
    value = value.value;
    arg0.payload = () => getDerivedStateFromError(closure_4);
    arg0.callback = () => {
      logCaughtError(closure_0, closure_1, closure_2);
    };
  }
  const stateNode = type.stateNode;
  const tmp = null !== stateNode && "function" === typeof stateNode.componentDidCatch;
  if (tmp) {
    arg0.callback = function() {
      let str;
      const self = this;
      logCaughtError(closure_0, closure_1, value);
      if ("function" !== typeof getDerivedStateFromError) {
        if (null === set) {
          const _Set = Set;
          const items = [self];
          const self2 = this;
          const self3 = this;
          set = new Set(items);
        } else {
          set.add(self);
        }
      }
      const stack = value.stack;
      const obj = { componentStack: str };
      str = "";
      const componentDidCatch = self.componentDidCatch;
      value = value.value;
      if (null !== stack) {
        str = stack;
      }
      componentDidCatch(value, obj);
    };
  }
}
function throwException(tag, arg1, flags, arg3, lanes) {
  let set1;
  let stateNode;
  let type;
  flags.flags = flags.flags | 32768;
  let ErrorResult = arg3;
  if (null !== arg3) {
    ErrorResult = arg3;
    if ("object" === typeof arg3) {
      ErrorResult = arg3;
      if ("function" === typeof arg3.then) {
        if (null !== flags.alternate) {
          propagateParentContextChanges(undefined, flags, lanes, true);
        }
        tag = flags.tag;
        let tmp6 = 0 !== (flags.mode & 1);
        if (!tmp6) {
          tmp6 = 0 !== tag && 11 !== tag && 15 !== tag;
          const tmp7 = 0 !== tag && 11 !== tag && 15 !== tag;
        }
        if (!tmp6) {
          const alternate = flags.alternate;
          if (alternate) {
            ({ updateQueue: flags.updateQueue, memoizedState: flags.memoizedState, lanes: flags.lanes } = alternate);
          } else {
            flags.updateQueue = null;
            flags.memoizedState = null;
          }
        }
        const current = closure_140.current;
        if (null !== current) {
          const tag3 = current.tag;
          if (13 === tag3) {
            if (flags.mode & 1) {
              if (null === c141) {
                renderDidSuspendDelayIfPossible();
              } else {
                const tmp51 = null === current.alternate && 0 === c167;
                if (tmp51) {
                  c167 = 3;
                }
              }
            }
            current.flags = current.flags & -257;
            if (0 === (current.mode & 1)) {
              if (current === arg1) {
                current.flags = current.flags | 65536;
              } else {
                current.flags = current.flags | 128;
                flags.flags = flags.flags | 131072;
                flags.flags = flags.flags & -52805;
                if (1 === flags.tag) {
                  if (null === flags.alternate) {
                    flags.tag = 17;
                  } else {
                    const tmp57 = createUpdate(2);
                    tmp57.tag = 2;
                    enqueueUpdate(flags, tmp57, 2);
                  }
                } else {
                  const tmp55 = 0 === flags.tag && null === flags.alternate;
                  if (tmp55) {
                    flags.tag = 28;
                  }
                }
                flags.lanes = flags.lanes | 2;
              }
            } else {
              current.flags = current.flags | 65536;
              current.lanes = lanes;
            }
            if (arg3 === closure_113) {
              current.flags = current.flags | 16384;
            } else {
              const updateQueue = current.updateQueue;
              if (null === updateQueue) {
                const _Set3 = Set;
                const items = [arg3];
                const prototype3 = Set.prototype;
                const self5 = this;
                const self6 = this;
                current.updateQueue = new Set(items);
                const set = new Set(items);
              } else {
                updateQueue.add(arg3);
              }
              if (current.mode & 1) {
                attachPingListener(tag, arg3, lanes);
              }
            }
            return false;
          } else {
            if (22 === tag3) {
              if (current.mode & 1) {
                current.flags = current.flags | 65536;
                if (arg3 === closure_113) {
                  current.flags = current.flags | 16384;
                } else {
                  const updateQueue2 = current.updateQueue;
                  if (null === updateQueue2) {
                    const _Set2 = Set;
                    const items1 = [arg3];
                    const prototype2 = Set.prototype;
                    const self3 = this;
                    const self4 = this;
                    const obj2 = { transitions: null, markerInstances: null, retryQueue: set1 };
                    current.updateQueue = obj2;
                    set1 = new Set(items1);
                  } else {
                    const retryQueue = updateQueue2.retryQueue;
                    if (null === retryQueue) {
                      const _Set = Set;
                      const items2 = [arg3];
                      const self = this;
                      const self2 = this;
                      updateQueue2.retryQueue = new Set(items2);
                      const set2 = new Set(items2);
                    } else {
                      retryQueue.add(arg3);
                    }
                  }
                  attachPingListener(tag, arg3, lanes);
                }
                return false;
              }
            }
            const _Error = Error;
            throw Error("Unexpected Suspense handler tag (" + current.tag + "). This is a bug in React.");
          }
        } else if (1 === tag.tag) {
          attachPingListener(tag, arg3, lanes);
          renderDidSuspendDelayIfPossible();
          return false;
        } else {
          const _Error2 = Error;
          ErrorResult = Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
        }
      }
    }
  }
  const obj = { cause: ErrorResult };
  let tmp9 = createCapturedValueAtFiber(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", obj), flags);
  if (null === items3) {
    items3 = [tmp9];
  } else {
    items3.push(tmp9);
  }
  if (4 !== c167) {
    c167 = 2;
  }
  if (null === arg1) {
    return true;
  } else {
    const tmp70 = createCapturedValueAtFiber(ErrorResult, flags);
    let _return = arg1;
    let tmp17 = flags;
    const tag2 = _return.tag;
    let tmp13 = tmp17;
    let tmp14 = tmp9;
    while (3 !== tag2) {
      if (1 === tag2) {
        ({ type, stateNode } = _return);
        tmp13 = type;
        tmp14 = stateNode;
        if (0 === (_return.flags & 128)) {
          if ("function" !== typeof type.getDerivedStateFromError) {
            tmp13 = type;
            tmp14 = stateNode;
            if (null !== stateNode) {
              tmp13 = type;
              tmp14 = stateNode;
              if ("function" === typeof stateNode.componentDidCatch) {
                if (null !== _null11) {
                  tmp13 = type;
                  tmp14 = stateNode;
                }
              }
            }
          }
          _return.flags = _return.flags | 65536;
          let tmp18 = lanes & -lanes;
          _return.lanes = _return.lanes | tmp18;
          let tmp20 = createClassErrorUpdate(tmp18);
          let tmp26 = initializeClassErrorUpdate(tmp20, tag, tmp12, tmp70);
          let tmp28 = enqueueCapturedUpdate(_return, tmp20);
          let flag2 = false;
          return false;
        }
      }
      _return = _return.return;
      tmp17 = tmp13;
      tmp9 = tmp14;
      if (null !== _return) {
        continue;
      } else {
        let flag8 = false;
        return false;
      }
    }
    _return.flags = _return.flags | 65536;
    _return.lanes = _return.lanes | lanes & -lanes;
    enqueueCapturedUpdate(_return, createRootErrorUpdate(_return.stateNode, tmp70, lanes & -lanes));
    return false;
  }
}
function reconcileChildren(child, arg1, arg2, arg3) {
  let tmp5;
  if (null === child) {
    tmp5 = closure_139(arg1, null, arg2, arg3);
  } else {
    tmp5 = closure_138(arg1, child.child, arg2, arg3);
  }
  arg1.child = tmp5;
}
function updateForwardRef(arg0, ref, render, arg3, arg4) {
  render = render.render;
  let tmp2 = arg3;
  ref = ref.ref;
  if ("ref" in arg3) {
    const obj = {};
    tmp2 = obj;
    const keys = Object.keys();
    if (keys !== undefined) {
      tmp2 = obj;
      while (keys[tmp] !== undefined) {
        if ("ref" === tmp5) {
          continue;
        } else {
          obj[tmp5] = arg3[tmp5];
          continue;
        }
        continue;
      }
    }
  }
  prepareToReadContext(ref);
  const tmp7 = renderWithHooks(arg0, ref, render, tmp2, ref, arg4);
  if (null !== arg0) {
    const tmp8 = c146;
    if (!tmp8) {
      bailoutHooks(arg0, ref, arg4);
      return bailoutOnAlreadyFinishedWork(arg0, ref, arg4);
    }
  }
  ref.flags = ref.flags | 1;
  reconcileChildren(arg0, ref, tmp7, arg4);
  return ref.child;
}
function updateMemoComponent(child, mode, type, arg3, arg4) {
  if (null === child) {
    type = type.type;
    if ("function" === typeof type) {
      if (!shouldConstruct(type)) {
        if (undefined === type.defaultProps) {
          if (null === type.compare) {
            mode.tag = 15;
            mode.type = type;
            return updateSimpleMemoComponent(child, mode, type, arg3, arg4);
          }
        }
      }
    }
    const tmp15 = createFiberFromTypeAndProps(type.type, null, arg3, undefined, mode.mode, arg4);
    tmp15.ref = mode.ref;
    tmp15.return = mode;
    mode.child = tmp15;
    return tmp15;
  } else {
    child = child.child;
    if (!checkScheduledUpdateOrContext(child, arg4)) {
      let compare = type.compare;
      const memoizedProps = child.memoizedProps;
      if (null === compare) {
        compare = shallowEqual;
      }
      if (compare(memoizedProps, arg3)) {
        if (child.ref === mode.ref) {
          return bailoutOnAlreadyFinishedWork(child, mode, arg4);
        }
      }
    }
    mode.flags = mode.flags | 1;
    const tmp3 = createWorkInProgress(child, arg3);
    tmp3.ref = mode.ref;
    tmp3.return = mode;
    mode.child = tmp3;
    return tmp3;
  }
}
function updateSimpleMemoComponent(memoizedProps, ref, arg2, arg3, arg4) {
  let tmp = arg3;
  if (null !== memoizedProps) {
    memoizedProps = memoizedProps.memoizedProps;
    tmp = arg3;
    if (shallowEqual(memoizedProps, arg3)) {
      tmp = arg3;
      if (memoizedProps.ref === ref.ref) {
        c146 = false;
        ref.pendingProps = memoizedProps;
        if (checkScheduledUpdateOrContext(memoizedProps, arg4)) {
          tmp = memoizedProps;
          if (0 !== (memoizedProps.flags & 131072)) {
            c146 = true;
            tmp = memoizedProps;
          }
        } else {
          ref.lanes = memoizedProps.lanes;
          return bailoutOnAlreadyFinishedWork(memoizedProps, ref, arg4);
        }
      }
    }
  }
  return updateFunctionComponent(memoizedProps, ref, arg2, tmp, arg4);
}
function updateOffscreenComponent(memoizedState, pendingProps, arg2) {
  pendingProps = pendingProps.pendingProps;
  const children = pendingProps.children;
  memoizedState = null;
  if (null !== memoizedState) {
    memoizedState = memoizedState.memoizedState;
  }
  if ("hidden" === pendingProps.mode) {
    if (0 !== (pendingProps.flags & 128)) {
      let tmp38 = arg2;
      if (null !== memoizedState) {
        tmp38 = memoizedState.baseLanes | arg2;
      }
      if (null !== memoizedState) {
        let sibling = memoizedState.child;
        pendingProps.child = sibling;
        let num3 = 0;
        let num4 = 0;
        if (null !== sibling) {
          do {
            num3 = num3 | sibling.lanes | sibling.childLanes;
            sibling = sibling.sibling;
            num4 = num3;
          } while (null !== sibling);
        }
        pendingProps.childLanes = num4 & ~tmp38;
      } else {
        pendingProps.childLanes = 0;
        pendingProps.child = null;
      }
      deferHiddenOffscreenComponent(memoizedState, pendingProps, tmp38, arg2);
      return null;
    } else if (0 === (pendingProps.mode & 1)) {
      pendingProps.memoizedState = { baseLanes: 0, cachePool: null };
      if (null !== memoizedState) {
        pushTransition(undefined, null);
      }
      reuseHiddenContextOnStack();
      pushOffscreenSuspenseHandler(pendingProps);
    } else if (0 !== (arg2 & 536870912)) {
      pendingProps.memoizedState = { baseLanes: 0, cachePool: null };
      if (null !== memoizedState) {
        let cachePool = null;
        const tmp22 = pushTransition;
        if (null !== memoizedState) {
          cachePool = memoizedState.cachePool;
        }
        tmp22(undefined, cachePool);
      }
      if (null !== memoizedState) {
        pushHiddenContext(undefined, memoizedState);
      } else {
        reuseHiddenContextOnStack();
      }
      pushOffscreenSuspenseHandler(pendingProps);
    } else {
      pendingProps.childLanes = 536870912;
      pendingProps.lanes = 536870912;
      let tmp16 = arg2;
      const tmp15 = deferHiddenOffscreenComponent;
      if (null !== memoizedState) {
        tmp16 = memoizedState.baseLanes | arg2;
      }
      tmp15(memoizedState, pendingProps, tmp16, arg2);
      return null;
    }
  } else if (null !== memoizedState) {
    pushTransition(undefined, memoizedState.cachePool);
    pushHiddenContext(undefined, memoizedState);
    reuseSuspenseHandlerOnStack(undefined);
    pendingProps.memoizedState = null;
  } else {
    if (null !== memoizedState) {
      pushTransition(undefined, null);
    }
    reuseHiddenContextOnStack();
    reuseSuspenseHandlerOnStack(undefined);
  }
  reconcileChildren(memoizedState, pendingProps, children, arg2);
  return pendingProps.child;
}
function deferHiddenOffscreenComponent(arg0, arg1, baseLanes, arg3) {
  const tmp = peekCacheFromPool();
  let tmp2 = null;
  if (null !== tmp) {
    tmp2 = { parent: closure_96._currentValue, pool: tmp };
    const obj = { parent: closure_96._currentValue, pool: tmp };
  }
  const obj2 = { baseLanes, cachePool: tmp2 };
  arg1.memoizedState = obj2;
  if (null !== arg0) {
    pushTransition(undefined, null);
  }
  reuseHiddenContextOnStack();
  pushOffscreenSuspenseHandler(arg1);
  if (null !== arg0) {
    propagateParentContextChanges(undefined, arg1, arg3, true);
  }
  return null;
}
function markRef(ref, ref2) {
  if (null === ref2.ref) {
    const tmp3 = null !== ref && null !== ref.ref;
    if (tmp3) {
      ref2.flags = ref2.flags | 4194816;
    }
  } else {
    if ("function" !== typeof ref2.ref) {
      if ("object" !== typeof ref2.ref) {
        const _Error = Error;
        throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
      }
    }
    if (null === ref) {
      ref2.flags = ref2.flags | 4194816;
    }
  }
}
function updateFunctionComponent(arg0, flags, arg2, arg3, arg4) {
  prepareToReadContext(flags);
  const tmp2 = renderWithHooks(arg0, flags, arg2, arg3, undefined, arg4);
  if (null !== arg0) {
    const tmp3 = c146;
    if (!tmp3) {
      bailoutHooks(arg0, flags, arg4);
      return bailoutOnAlreadyFinishedWork(arg0, flags, arg4);
    }
  }
  flags.flags = flags.flags | 1;
  reconcileChildren(arg0, flags, tmp2, arg4);
  return flags.child;
}
function replayFunctionComponent(arg0, flags, arg2, arg3, arg4, arg5) {
  prepareToReadContext(flags);
  flags.updateQueue = null;
  const tmp2 = renderWithHooksAgain(flags, arg3, arg2, arg4);
  finishRenderingHooks(arg0);
  if (null !== arg0) {
    const tmp4 = c146;
    if (!tmp4) {
      bailoutHooks(arg0, flags, arg5);
      return bailoutOnAlreadyFinishedWork(arg0, flags, arg5);
    }
  }
  flags.flags = flags.flags | 1;
  reconcileChildren(arg0, flags, tmp2, arg5);
  return flags.child;
}
function updateClassComponent(dependencies, stateNode, contextType, memoizedProps, arg4) {
  let flag2;
  prepareToReadContext(stateNode);
  if (null === stateNode.stateNode) {
    resetSuspendedCurrentOnMountInLegacyMode(dependencies, stateNode);
    constructClassInstance(stateNode, contextType, memoizedProps);
    mountClassInstance(stateNode, contextType, memoizedProps, arg4);
    flag2 = true;
  } else if (null === dependencies) {
    ({ stateNode, memoizedProps } = stateNode);
    const tmp52 = resolveClassComponentProps(contextType, memoizedProps);
    stateNode.props = tmp52;
    contextType = contextType.contextType;
    let tmp53 = closure_82;
    let tmp54 = "object" === typeof contextType;
    const context = stateNode.context;
    if (tmp54) {
      tmp54 = null !== contextType;
    }
    if (tmp54) {
      tmp53 = readContext(contextType);
    }
    const getDerivedStateFromProps2 = contextType.getDerivedStateFromProps;
    let tmp57 = tmp56 || "function" === typeof stateNode.getSnapshotBeforeUpdate;
    let tmp59 = tmp57;
    if (!tmp59) {
      tmp59 = "function" !== typeof stateNode.UNSAFE_componentWillReceiveProps && "function" !== typeof stateNode.componentWillReceiveProps;
    }
    if (!tmp59) {
      const tmp61 = stateNode.pendingProps !== memoizedProps || context !== tmp53;
      if (tmp61) {
        callComponentWillReceiveProps(undefined, stateNode, memoizedProps, tmp53);
      }
    }
    c118 = false;
    const memoizedState3 = stateNode.memoizedState;
    stateNode.state = memoizedState3;
    processUpdateQueue(stateNode, memoizedProps, stateNode, arg4);
    suspendIfUpdateReadFromEntangledAsyncAction();
    let memoizedState4 = stateNode.memoizedState;
    if (stateNode.pendingProps === memoizedProps) {
      if (memoizedState3 === memoizedState4) {
        const tmp75 = c118;
        if (!tmp75) {
          flag2 = false;
          if ("function" === typeof stateNode.componentDidMount) {
            stateNode.flags = stateNode.flags | 4194308;
            flag2 = false;
          }
        }
      }
    }
    if ("function" === typeof getDerivedStateFromProps2) {
      applyDerivedStateFromProps(stateNode, undefined, getDerivedStateFromProps2, memoizedProps);
      memoizedState4 = stateNode.memoizedState;
    }
    const tmp81 = c118 || checkShouldComponentUpdate(stateNode, contextType, tmp52, memoizedProps, memoizedState3, memoizedState4, tmp53);
    if (tmp81) {
      if (!tmp57) {
        tmp57 = "function" !== typeof stateNode.UNSAFE_componentWillMount && "function" !== typeof stateNode.componentWillMount;
      }
      if (!tmp57) {
        if ("function" === typeof stateNode.componentWillMount) {
          stateNode.componentWillMount();
        }
        if ("function" === typeof stateNode.UNSAFE_componentWillMount) {
          const result = stateNode.UNSAFE_componentWillMount();
        }
      }
      if ("function" === typeof stateNode.componentDidMount) {
        stateNode.flags = stateNode.flags | 4194308;
      }
    } else {
      if ("function" === typeof stateNode.componentDidMount) {
        stateNode.flags = stateNode.flags | 4194308;
      }
      stateNode.memoizedProps = memoizedProps;
      stateNode.memoizedState = memoizedState4;
    }
    stateNode.props = memoizedProps;
    stateNode.state = memoizedState4;
    stateNode.context = tmp53;
    flag2 = tmp81;
  } else {
    const stateNode2 = stateNode.stateNode;
    cloneUpdateQueue(dependencies, stateNode);
    const memoizedProps2 = stateNode.memoizedProps;
    const tmp106 = resolveClassComponentProps(contextType, memoizedProps2);
    stateNode2.props = tmp106;
    const pendingProps = stateNode.pendingProps;
    const contextType2 = contextType.contextType;
    let tmp4 = closure_82;
    let tmp2 = "object" === typeof contextType2;
    const context2 = stateNode2.context;
    if (tmp2) {
      tmp2 = null !== contextType2;
    }
    if (tmp2) {
      tmp4 = readContext(contextType2);
    }
    const getDerivedStateFromProps = contextType.getDerivedStateFromProps;
    let tmp6 = tmp5 || "function" === typeof stateNode2.getSnapshotBeforeUpdate;
    let tmp7 = tmp6;
    if (!tmp7) {
      tmp7 = "function" !== typeof stateNode2.UNSAFE_componentWillReceiveProps && "function" !== typeof stateNode2.componentWillReceiveProps;
    }
    if (!tmp7) {
      const tmp9 = memoizedProps2 !== pendingProps || context2 !== tmp4;
      if (tmp9) {
        callComponentWillReceiveProps(undefined, stateNode2, memoizedProps, tmp4);
      }
    }
    c118 = false;
    memoizedState = stateNode.memoizedState;
    stateNode2.state = memoizedState;
    processUpdateQueue(stateNode, memoizedProps, stateNode2, arg4);
    suspendIfUpdateReadFromEntangledAsyncAction();
    let memoizedState2 = stateNode.memoizedState;
    if (memoizedProps2 === pendingProps) {
      if (memoizedState === memoizedState2) {
        const tmp107 = c118;
        if (!tmp107) {
          let tmp24 = "function" !== typeof stateNode2.componentDidUpdate;
          if (!tmp24) {
            tmp24 = memoizedProps2 === dependencies.memoizedProps && memoizedState === dependencies.memoizedState;
          }
          if (!tmp24) {
            stateNode.flags = stateNode.flags | 4;
          }
          let tmp26 = "function" !== typeof stateNode2.getSnapshotBeforeUpdate;
          if (!tmp26) {
            tmp26 = memoizedProps2 === dependencies.memoizedProps && memoizedState === dependencies.memoizedState;
          }
          flag2 = false;
          if (!tmp26) {
            stateNode.flags = stateNode.flags | 1024;
            flag2 = false;
          }
        }
      }
    }
    if ("function" === typeof getDerivedStateFromProps) {
      applyDerivedStateFromProps(stateNode, undefined, getDerivedStateFromProps, memoizedProps);
      memoizedState2 = stateNode.memoizedState;
    }
    let tmp33 = c118 || checkShouldComponentUpdate(stateNode, contextType, tmp106, memoizedProps, memoizedState, memoizedState2, tmp4);
    if (!tmp33) {
      tmp33 = null !== dependencies && null !== dependencies.dependencies && checkIfContextChanged(dependencies.dependencies);
      const tmp42 = null !== dependencies && null !== dependencies.dependencies && checkIfContextChanged(dependencies.dependencies);
    }
    if (tmp33) {
      if (!tmp6) {
        tmp6 = "function" !== typeof stateNode2.UNSAFE_componentWillUpdate && "function" !== typeof stateNode2.componentWillUpdate;
      }
      if (!tmp6) {
        if ("function" === typeof stateNode2.componentWillUpdate) {
          stateNode2.componentWillUpdate(memoizedProps, memoizedState2, tmp4);
        }
        if ("function" === typeof stateNode2.UNSAFE_componentWillUpdate) {
          const result1 = stateNode2.UNSAFE_componentWillUpdate(memoizedProps, memoizedState2, tmp4);
        }
      }
      if ("function" === typeof stateNode2.componentDidUpdate) {
        stateNode.flags = stateNode.flags | 4;
      }
      if ("function" === typeof stateNode2.getSnapshotBeforeUpdate) {
        stateNode.flags = stateNode.flags | 1024;
      }
    } else {
      let tmp44 = "function" !== typeof stateNode2.componentDidUpdate;
      if (!tmp44) {
        tmp44 = memoizedProps2 === dependencies.memoizedProps && memoizedState === dependencies.memoizedState;
      }
      if (!tmp44) {
        stateNode.flags = stateNode.flags | 4;
      }
      let tmp46 = "function" !== typeof stateNode2.getSnapshotBeforeUpdate;
      if (!tmp46) {
        tmp46 = memoizedProps2 === dependencies.memoizedProps && memoizedState === dependencies.memoizedState;
      }
      if (!tmp46) {
        stateNode.flags = stateNode.flags | 1024;
      }
      stateNode.memoizedProps = memoizedProps;
      stateNode.memoizedState = memoizedState2;
    }
    stateNode2.props = memoizedProps;
    stateNode2.state = memoizedState2;
    stateNode2.context = tmp4;
    flag2 = tmp33;
  }
  return finishClassComponent(dependencies, stateNode, contextType, flag2, undefined, arg4);
}
function finishClassComponent(child, flags, getDerivedStateFromError, arg3, arg4, arg5) {
  let renderResult;
  markRef(child, flags);
  const tmp3 = arg3;
  if (!tmp3) {
    if (0 === (flags.flags & 128)) {
      return bailoutOnAlreadyFinishedWork(child, flags, arg5);
    }
  }
  const stateNode = flags.stateNode;
  if (0 === (flags.flags & 128)) {
    renderResult = stateNode.render();
  } else {
    renderResult = null;
  }
  flags.flags = flags.flags | 1;
  if (null !== child) {
    if (0 !== (flags.flags & 128)) {
      flags.child = closure_138(flags, child.child, null, arg5);
      flags.child = closure_138(flags, null, renderResult, arg5);
    }
    flags.memoizedState = stateNode.state;
    return flags.child;
  }
  reconcileChildren(child, flags, renderResult, arg5);
}
function mountSuspenseOffscreenState(baseLanes) {
  const obj = { baseLanes, cachePool: getSuspendedCache() };
  return obj;
}
function getRemainingWorkInPrimaryTree(childLanes, arg1, arg2) {
  let num = 0;
  if (null !== childLanes) {
    num = childLanes.childLanes & ~arg2;
  }
  let tmp2 = num;
  if (arg1) {
    tmp2 = num | c171;
  }
  return tmp2;
}
function updateSuspenseComponent(memoizedState, pendingProps, lanes) {
  let child6;
  let children;
  let fallback2;
  let mode2;
  pendingProps = pendingProps.pendingProps;
  let tmp2 = tmp;
  if (!tmp2) {
    let flag;
    if (null === memoizedState) {
      flag = 0 !== (closure_142.current & 2);
    } else {
      flag = false;
    }
    tmp2 = flag;
  }
  let flag2 = false;
  if (tmp2) {
    pendingProps.flags = pendingProps.flags & -129;
    flag2 = true;
  }
  pendingProps.flags = pendingProps.flags & -33;
  if (null === memoizedState) {
    ({ children, fallback: fallback2 } = pendingProps);
    if (flag2) {
      reuseSuspenseHandlerOnStack(undefined);
      ({ mode: mode2, child: child6 } = pendingProps);
      const obj2 = { mode: "hidden", children };
      if (0 === (mode2 & 1)) {
        let tmp73;
        if (null !== child6) {
          child6.childLanes = 0;
          child6.pendingProps = obj2;
          tmp73 = child6;
        }
        const tmp79 = createFiberFromFragment(fallback2, mode2, lanes, null);
        tmp73.return = pendingProps;
        tmp79.return = pendingProps;
        tmp73.sibling = tmp79;
        pendingProps.child = tmp73;
        const child7 = pendingProps.child;
        child7.memoizedState = mountSuspenseOffscreenState(lanes);
        child7.childLanes = getRemainingWorkInPrimaryTree(memoizedState, 0 !== (pendingProps.flags & 32), lanes);
        pendingProps.memoizedState = memoizedState;
        return tmp79;
      }
      tmp73 = mountWorkInProgressOffscreenFiber(obj2, mode2);
    } else {
      pushPrimaryTreeSuspenseHandler(pendingProps);
      return mountSuspensePrimaryChildren(pendingProps, children);
    }
  } else {
    const memoizedState2 = memoizedState.memoizedState;
    if (null !== memoizedState2) {
      if (null !== memoizedState2.dehydrated) {
        let tmp42;
        if (0 !== (pendingProps.flags & 128)) {
          if (pendingProps.flags & 256) {
            pushPrimaryTreeSuspenseHandler(pendingProps);
            pendingProps.flags = pendingProps.flags & -257;
            tmp42 = retrySuspenseComponentWithoutHydrating(memoizedState, pendingProps, lanes);
          } else if (null !== pendingProps.memoizedState) {
            reuseSuspenseHandlerOnStack(undefined);
            pendingProps.child = memoizedState.child;
            pendingProps.flags = pendingProps.flags | 128;
            tmp42 = null;
          } else {
            reuseSuspenseHandlerOnStack(undefined);
            const fallback3 = pendingProps.fallback;
            const mode3 = pendingProps.mode;
            const obj3 = { mode: "visible", children: pendingProps.children };
            const tmp87 = mountWorkInProgressOffscreenFiber(obj3, mode3);
            const tmp93 = createFiberFromFragment(fallback3, mode3, lanes, null);
            tmp93.flags = tmp93.flags | 2;
            tmp87.return = pendingProps;
            tmp93.return = pendingProps;
            tmp87.sibling = tmp93;
            pendingProps.child = tmp87;
            if (0 !== (pendingProps.mode & 1)) {
              closure_138(pendingProps, memoizedState.child, null, lanes);
            }
            const child5 = pendingProps.child;
            child5.memoizedState = mountSuspenseOffscreenState(lanes);
            child5.childLanes = getRemainingWorkInPrimaryTree(memoizedState, 0 !== (pendingProps.flags & 32), lanes);
            pendingProps.memoizedState = memoizedState;
            tmp42 = tmp93;
          }
        } else {
          pushPrimaryTreeSuspenseHandler(pendingProps);
          shim$1();
          const tmp33 = c146;
          if (!tmp33) {
            propagateParentContextChanges(undefined, pendingProps, lanes, false);
          }
          const tmp38 = c146;
          if (!tmp38) {
            if (0 === (lanes & memoizedState.childLanes)) {
              shim$1();
              tmp42 = mountSuspensePrimaryChildren(pendingProps, pendingProps.children);
              tmp42.flags = tmp42.flags | 4096;
            }
          }
          if (null !== _null8) {
            let num19 = 1;
            if (0 === (lanes & -lanes & 42)) {
              num19 = 1;
              if (2 !== (lanes & -lanes)) {
                if (8 === (lanes & -lanes)) {
                  num19 = 4;
                } else if (32 === (lanes & -lanes)) {
                  num19 = 16;
                } else {
                  if (256 !== (lanes & -lanes)) {
                    if (512 !== (lanes & -lanes)) {
                      if (1024 !== (lanes & -lanes)) {
                        if (2048 !== (lanes & -lanes)) {
                          if (4096 !== (lanes & -lanes)) {
                            if (8192 !== (lanes & -lanes)) {
                              if (16384 !== (lanes & -lanes)) {
                                if (32768 !== (lanes & -lanes)) {
                                  if (65536 !== (lanes & -lanes)) {
                                    if (131072 !== (lanes & -lanes)) {
                                      if (262144 !== (lanes & -lanes)) {
                                        if (524288 !== (lanes & -lanes)) {
                                          if (1048576 !== (lanes & -lanes)) {
                                            if (2097152 !== (lanes & -lanes)) {
                                              if (4194304 !== (lanes & -lanes)) {
                                                if (8388608 !== (lanes & -lanes)) {
                                                  if (16777216 !== (lanes & -lanes)) {
                                                    if (33554432 !== (lanes & -lanes)) {
                                                      num19 = 268435456 === tmp83 ? 134217728 : 0;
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
                      }
                    }
                  }
                  num19 = 128;
                }
              }
            }
            let num20 = 0;
            if (0 === (num19 & (_null8.suspendedLanes | lanes))) {
              num20 = num19;
            }
            if (0 !== num20) {
              if (num20 !== memoizedState2.retryLane) {
                memoizedState2.retryLane = num20;
                enqueueConcurrentRenderForLane(memoizedState, num20);
                scheduleUpdateOnFiber(_null8, memoizedState, num20);
                throw closure_145;
              }
            }
          }
          shim$1();
          renderDidSuspendDelayIfPossible();
          tmp42 = retrySuspenseComponentWithoutHydrating(memoizedState, pendingProps, lanes);
        }
        return tmp42;
      }
    }
    if (flag2) {
      reuseSuspenseHandlerOnStack(undefined);
      const fallback = pendingProps.fallback;
      const mode = pendingProps.mode;
      const child2 = memoizedState.child;
      const sibling2 = child2.sibling;
      obj4 = { mode: "hidden", children: pendingProps.children };
      if (0 === (mode & 1)) {
        let tmp15;
        let tmp21;
        if (pendingProps.child !== child2) {
          const child3 = pendingProps.child;
          child3.childLanes = 0;
          child3.pendingProps = obj4;
          pendingProps.deletions = null;
          tmp15 = child3;
        }
        if (null !== sibling2) {
          tmp21 = createWorkInProgress(sibling2, fallback);
        } else {
          tmp21 = createFiberFromFragment(fallback, mode, lanes, null);
          tmp21.flags = tmp21.flags | 2;
        }
        tmp21.return = pendingProps;
        tmp15.return = pendingProps;
        tmp15.sibling = tmp21;
        pendingProps.child = tmp15;
        const child4 = pendingProps.child;
        memoizedState = memoizedState.child.memoizedState;
        if (null === memoizedState) {
          obj6 = mountSuspenseOffscreenState(lanes);
        } else {
          let tmp24;
          let cachePool = memoizedState.cachePool;
          if (null !== cachePool) {
            const _currentValue = closure_96._currentValue;
            if (cachePool.parent !== _currentValue) {
              cachePool = { parent: _currentValue, pool: _currentValue };
              obj5 = { parent: _currentValue, pool: _currentValue };
            }
            tmp24 = cachePool;
          } else {
            tmp24 = getSuspendedCache();
          }
          obj6 = { baseLanes: memoizedState.baseLanes | lanes, cachePool: tmp24 };
        }
        child4.memoizedState = obj6;
        child4.childLanes = getRemainingWorkInPrimaryTree(memoizedState, 0 !== (pendingProps.flags & 32), lanes);
        pendingProps.memoizedState = memoizedState;
        return tmp21;
      }
      const tmp14 = createWorkInProgress(child2, obj4);
      tmp14.subtreeFlags = child2.subtreeFlags & 65011712;
      tmp15 = tmp14;
    } else {
      pushPrimaryTreeSuspenseHandler(pendingProps);
      const child = memoizedState.child;
      const sibling = child.sibling;
      const obj = { mode: "visible", children: pendingProps.children };
      const tmp9 = createWorkInProgress(child, obj);
      if (0 === (pendingProps.mode & 1)) {
        tmp9.lanes = lanes;
      }
      tmp9.return = pendingProps;
      tmp9.sibling = null;
      if (null !== sibling) {
        const deletions = pendingProps.deletions;
        if (null === deletions) {
          const items = [sibling];
          pendingProps.deletions = items;
          pendingProps.flags = pendingProps.flags | 16;
        } else {
          deletions.push(sibling);
        }
      }
      pendingProps.child = tmp9;
      pendingProps.memoizedState = null;
      return tmp9;
    }
  }
}
function mountSuspensePrimaryChildren(mode, children) {
  const obj = { mode: "visible", children };
  const tmp = mountWorkInProgressOffscreenFiber(obj, mode.mode);
  tmp.return = mode;
  mode.child = tmp;
  return tmp;
}
function mountWorkInProgressOffscreenFiber(arg0, arg1) {
  const tmp = createFiberImplClass(22, arg0, null, arg1);
  tmp.lanes = 0;
  tmp.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null };
  return tmp;
}
function retrySuspenseComponentWithoutHydrating(child, pendingProps, arg2) {
  closure_138(pendingProps, child.child, null, arg2);
  const tmp2 = mountSuspensePrimaryChildren(pendingProps, pendingProps.pendingProps.children);
  tmp2.flags = tmp2.flags | 2;
  pendingProps.memoizedState = null;
  return tmp2;
}
function scheduleSuspenseWorkOnFiber(lanes, arg1, arg2) {
  lanes.lanes = lanes.lanes | arg1;
  const alternate = lanes.alternate;
  if (null !== alternate) {
    alternate.lanes = alternate.lanes | arg1;
  }
  scheduleContextWorkOnParentPath(lanes.return, arg1, arg2);
}
function initSuspenseListRenderState(memoizedState, isBackwards, tail, arg3, tailMode) {
  memoizedState = memoizedState.memoizedState;
  if (null === memoizedState) {
    const obj = { isBackwards, rendering: null, renderingStartTime: 0, last: arg3, tail, tailMode };
    memoizedState.memoizedState = obj;
  } else {
    memoizedState.isBackwards = isBackwards;
    memoizedState.rendering = null;
    memoizedState.renderingStartTime = 0;
    memoizedState.last = arg3;
    memoizedState.tail = tail;
    memoizedState.tailMode = tailMode;
  }
}
function updateSuspenseListComponent(flags, pendingProps, arg2) {
  let revealOrder;
  let sibling;
  let tail;
  let tmp10;
  pendingProps = pendingProps.pendingProps;
  ({ revealOrder, tail } = pendingProps);
  reconcileChildren(flags, pendingProps, pendingProps.children, arg2);
  const current = closure_142.current;
  if (0 !== (current & 2)) {
    tmp10 = current & 1 | 2;
    pendingProps.flags = pendingProps.flags | 128;
  } else {
    if (null !== flags) {
      if (0 !== (flags.flags & 128)) {
        let child = pendingProps.child;
        if (null !== child) {
          while (true) {
            if (13 === child.tag) {
              if (null !== child.memoizedState) {
                let tmp6 = scheduleSuspenseWorkOnFiber(child, arg2, pendingProps);
              }
            } else if (19 === child.tag) {
              let tmp4 = scheduleSuspenseWorkOnFiber(child, arg2, pendingProps);
            } else {
              if (null !== child.child) {
                child.child.return = child;
                sibling = child.child;
              }
              child = sibling;
              if (null === sibling) {
                break;
              }
            }
            if (child === pendingProps) {
              break;
            } else {
              let tmp7 = child;
              let tmp8 = child;
              if (null !== child.sibling) {
                ({ return: tmp8.sibling.return, sibling } = tmp8);
              } else {
                while (null !== tmp7.return) {
                  if (tmp7.return === pendingProps) {
                    break;
                  } else {
                    let _return = tmp7.return;
                    tmp7 = _return;
                    tmp8 = _return;
                    break;
                  }
                }
              }
              break;
            }
          }
        }
      }
    }
    tmp10 = current & 1;
  }
  push(closure_142, tmp10);
  if (0 === (pendingProps.mode & 1)) {
    pendingProps.memoizedState = null;
  } else if ("forwards" === revealOrder) {
    let sibling4;
    let sibling3 = pendingProps.child;
    let tmp31 = null;
    let tmp32 = null;
    if (null !== sibling3) {
      do {
        let alternate2 = sibling3.alternate;
        let tmp33 = null !== alternate2;
        let tmp35 = tmp31;
        if (tmp33) {
          tmp33 = null === findFirstSuspended(alternate2);
        }
        if (tmp33) {
          tmp35 = sibling3;
        }
        sibling3 = sibling3.sibling;
        tmp31 = tmp35;
        tmp32 = tmp35;
      } while (null !== sibling3);
    }
    if (null === tmp32) {
      sibling4 = pendingProps.child;
      pendingProps.child = null;
    } else {
      sibling4 = tmp32.sibling;
      tmp32.sibling = null;
    }
    initSuspenseListRenderState(pendingProps, false, sibling4, tmp32, tail);
  } else if ("backwards" === revealOrder) {
    let sibling2 = pendingProps.child;
    pendingProps.child = null;
    let tmp19 = null;
    let tmp20 = null;
    if (null !== sibling2) {
      while (true) {
        let alternate = sibling2.alternate;
        let tmp22 = sibling2;
        if (null !== alternate) {
          if (null === findFirstSuspended(alternate)) {
            break;
          }
        }
        sibling2 = sibling2.sibling;
        tmp22.sibling = tmp19;
        tmp19 = tmp22;
        tmp20 = tmp22;
      }
      pendingProps.child = sibling2;
      tmp20 = tmp19;
    }
    initSuspenseListRenderState(pendingProps, true, tmp20, null, tail);
  } else if ("together" === revealOrder) {
    initSuspenseListRenderState(pendingProps, false, null, null, undefined);
  } else {
    pendingProps.memoizedState = null;
  }
  return pendingProps.child;
}
function resetSuspendedCurrentOnMountInLegacyMode(arg0, mode) {
  const tmp = 0 === (mode.mode & 1) && null !== arg0;
  if (tmp) {
    arg0.alternate = null;
    mode.alternate = null;
    mode.flags = mode.flags | 2;
  }
}
function bailoutOnAlreadyFinishedWork(dependencies, lanes, arg2) {
  let sibling2;
  if (null !== dependencies) {
    lanes.dependencies = dependencies.dependencies;
  }
  closure_168 = closure_168 | lanes.lanes;
  if (0 === (arg2 & lanes.childLanes)) {
    if (null !== dependencies) {
      propagateParentContextChanges(undefined, lanes, arg2, false);
      if (0 === (arg2 & lanes.childLanes)) {
        return null;
      }
    } else {
      return null;
    }
  }
  if (null !== dependencies) {
    if (lanes.child !== dependencies.child) {
      const _Error = Error;
      throw Error("Resuming work not yet implemented.");
    }
  }
  if (null !== lanes.child) {
    const child = lanes.child;
    const tmp7 = createWorkInProgress(child, child.pendingProps);
    lanes.child = tmp7;
    tmp7.return = lanes;
    let tmp8 = child;
    let tmp9 = tmp7;
    let tmp10 = tmp7;
    if (null !== child.sibling) {
      do {
        let sibling = tmp8.sibling;
        let tmp12 = createWorkInProgress(sibling, sibling.pendingProps);
        tmp9.sibling = tmp12;
        tmp12.return = lanes;
        tmp8 = sibling;
        tmp9 = tmp12;
        tmp10 = tmp12;
        sibling2 = sibling.sibling;
      } while (null !== sibling2);
    }
    tmp10.sibling = null;
  }
  return lanes.child;
}
function checkScheduledUpdateOrContext(lanes, arg1) {
  if (0 !== (lanes.lanes & arg1)) {
    return true;
  } else {
    const dependencies = lanes.dependencies;
    let flag = false;
    if (null !== dependencies) {
      flag = false;
      if (checkIfContextChanged(dependencies)) {
        flag = true;
      }
    }
    return flag;
  }
}
function attemptEarlyBailoutIfNoScheduledUpdate(memoizedState, tag, arg2) {
  let tmp5;
  switch (tag.tag) {
    case 3:
    {
      pushHostContainer(tag, tag.stateNode.containerInfo);
      pushProvider(undefined, closure_96, memoizedState.memoizedState.cache);
      return bailoutOnAlreadyFinishedWork(memoizedState, tag, arg2);
    }
    case 4:
    {
      pushHostContainer(tag, tag.stateNode.containerInfo);
      break;
    }
    case 5:
    {
      pushHostContext(tag);
      break;
    }
    case 6:
    {
      break;
    }
    case 7:
    {
      break;
    }
    case 8:
    {
      break;
    }
    case 9:
    {
      break;
    }
    case 10:
    {
      pushProvider(undefined, tag.type, tag.memoizedProps.value);
      break;
    }
    case 11:
    {
      break;
    }
    case 12:
    {
      break;
    }
    case 13:
    {
      const memoizedState2 = tag.memoizedState;
      if (null !== memoizedState2) {
        if (null !== memoizedState2.dehydrated) {
          pushPrimaryTreeSuspenseHandler(tag);
          tag.flags = tag.flags | 128;
          return null;
        } else if (0 !== (arg2 & tag.child.childLanes)) {
          return updateSuspenseComponent(memoizedState, tag, arg2);
        } else {
          pushPrimaryTreeSuspenseHandler(tag);
          const tmp23 = bailoutOnAlreadyFinishedWork(memoizedState, tag, arg2);
          let sibling = null;
          if (null !== tmp23) {
            sibling = tmp23.sibling;
          }
          return sibling;
        }
      } else {
        pushPrimaryTreeSuspenseHandler(tag);
      }
      break;
    }
    case 14:
    {
      break;
    }
    case 15:
    {
      break;
    }
    case 16:
    {
      break;
    }
    case 17:
    {
      break;
    }
    case 18:
    {
      break;
    }
    case 19:
    {
      let tmp7 = 0 !== (arg2 & tag.childLanes);
      const tmp6 = memoizedState.flags & 128;
      if (!tmp7) {
        propagateParentContextChanges(undefined, tag, arg2, false);
        tmp7 = 0 !== (arg2 & tag.childLanes);
      }
      if (0 !== tmp6) {
        if (tmp7) {
          return updateSuspenseListComponent(memoizedState, tag, arg2);
        } else {
          tag.flags = tag.flags | 128;
        }
      }
      memoizedState = tag.memoizedState;
      if (null !== memoizedState) {
        memoizedState.rendering = null;
        memoizedState.tail = null;
        memoizedState.lastEffect = null;
      }
      push(closure_142, closure_142.current);
      if (!tmp7) {
        return null;
      }
      break;
    }
    case 20:
    {
      break;
    }
    case 21:
    {
      break;
    }
    case 22:
    {
      tag.lanes = 0;
      tmp5 = updateOffscreenComponent(memoizedState, tag, arg2);
      return tmp5;
    }
    case 23:
    {
      tag.lanes = 0;
      tmp5 = updateOffscreenComponent(memoizedState, tag, arg2);
      return tmp5;
    }
    case 24:
    {
      pushProvider(undefined, closure_96, memoizedState.memoizedState.cache);
      break;
    }
    case 25:
    {
      break;
    }
    case 26:
    {
      break;
    }
    case 27:
    {
      pushHostContext(tag);
      break;
    }
  }
}
function beginWork(memoizedProps, pendingProps, arg2) {
  let ErrorResult;
  let children2;
  let tag;
  let tmp140;
  if (null !== memoizedProps) {
    if (memoizedProps.memoizedProps !== pendingProps.pendingProps) {
      c146 = true;
    } else {
      if (!checkScheduledUpdateOrContext(memoizedProps, arg2)) {
        if (0 === (pendingProps.flags & 128)) {
          c146 = false;
          return attemptEarlyBailoutIfNoScheduledUpdate(memoizedProps, pendingProps, arg2);
        }
      }
      let flag3 = false;
      if (0 !== (memoizedProps.flags & 131072)) {
        flag3 = true;
      }
      c146 = flag3;
    }
  } else {
    c146 = false;
  }
  pendingProps.lanes = 0;
  switch (pendingProps.tag) {
    case 0:
    {
      return updateFunctionComponent(memoizedProps, pendingProps, pendingProps.type, pendingProps.pendingProps, arg2);
    }
    case 1:
    {
      const type3 = pendingProps.type;
      return updateClassComponent(memoizedProps, pendingProps, type3, resolveClassComponentProps(type3, pendingProps.pendingProps), arg2);
    }
    case 2:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 3:
    {
      let memoizedState2;
      let pendingProps3;
      pushHostContainer(pendingProps, pendingProps.stateNode.containerInfo);
      if (null === memoizedProps) {
        const _Error = Error;
        throw Error("Should have a current fiber. This is a bug in React.");
      } else {
        let child;
        ({ pendingProps: pendingProps3, memoizedState: memoizedState2 } = pendingProps);
        const element2 = memoizedState2.element;
        cloneUpdateQueue(memoizedProps, pendingProps);
        processUpdateQueue(pendingProps, pendingProps3, null, arg2);
        const memoizedState3 = pendingProps.memoizedState;
        const cache2 = memoizedState3.cache;
        pushProvider(undefined, closure_96, cache2);
        if (cache2 !== memoizedState2.cache) {
          const items = [closure_96];
          propagateContextChanges(pendingProps, items, arg2, true);
        }
        suspendIfUpdateReadFromEntangledAsyncAction();
        const element = memoizedState3.element;
        if (element === element2) {
          child = bailoutOnAlreadyFinishedWork(memoizedProps, pendingProps, arg2);
        } else {
          reconcileChildren(memoizedProps, pendingProps, element, arg2);
          child = pendingProps.child;
        }
        return child;
      }
      break;
    }
    case 4:
    {
      pushHostContainer(pendingProps, pendingProps.stateNode.containerInfo);
      const pendingPropsValue = pendingProps.pendingProps;
      if (null === memoizedProps) {
        pendingProps.child = closure_138(pendingPropsValue, null, pendingPropsValue, arg2);
      } else {
        reconcileChildren(memoizedProps, pendingPropsValue, pendingPropsValue, arg2);
      }
      return pendingProps.child;
    }
    case 5:
    {
      pushHostContext(pendingProps);
      children2 = pendingProps.pendingProps.children;
      if (null !== pendingProps.memoizedState) {
        tmp140 = renderWithHooks(memoizedProps, pendingProps, TransitionAwareHostComponent, null, null, arg2);
        closure_79._currentValue = tmp140;
      }
      markRef(memoizedProps, pendingProps);
      reconcileChildren(memoizedProps, pendingProps, children2, arg2);
      return pendingProps.child;
    }
    case 6:
    {
      return null;
    }
    case 7:
    {
      reconcileChildren(memoizedProps, pendingProps, pendingProps.pendingProps, arg2);
      return pendingProps.child;
    }
    case 8:
    {
      reconcileChildren(memoizedProps, pendingProps, pendingProps.pendingProps.children, arg2);
      return pendingProps.child;
    }
    case 9:
    {
      const _context = pendingProps.type._context;
      const children = pendingProps.pendingProps.children;
      prepareToReadContext(pendingProps);
      pendingProps.flags = pendingProps.flags | 1;
      reconcileChildren(memoizedProps, pendingProps, children(readContext(_context)), arg2);
      return pendingProps.child;
    }
    case 10:
    {
      pushProvider(undefined, pendingProps.type, pendingProps.pendingProps.value);
      reconcileChildren(memoizedProps, pendingProps, pendingProps.pendingProps.children, arg2);
      return pendingProps.child;
    }
    case 11:
    {
      return updateForwardRef(memoizedProps, pendingProps, pendingProps.type, pendingProps.pendingProps, arg2);
    }
    case 12:
    {
      reconcileChildren(memoizedProps, pendingProps, pendingProps.pendingProps.children, arg2);
      return pendingProps.child;
    }
    case 13:
    {
      return updateSuspenseComponent(memoizedProps, pendingProps, arg2);
    }
    case 14:
    {
      return updateMemoComponent(memoizedProps, pendingProps, pendingProps.type, pendingProps.pendingProps, arg2);
    }
    case 15:
    {
      return updateSimpleMemoComponent(memoizedProps, pendingProps, pendingProps.type, pendingProps.pendingProps, arg2);
    }
    case 16:
    {
      let tmp192;
      elementType = pendingProps.elementType;
      resetSuspendedCurrentOnMountInLegacyMode(memoizedProps, pendingProps);
      const pendingProps2 = pendingProps.pendingProps;
      const _initResult = elementType._init(elementType._payload);
      pendingProps.type = _initResult;
      if ("function" === typeof _initResult) {
        if (shouldConstruct(_initResult)) {
          pendingProps.tag = 1;
          tmp192 = updateClassComponent(null, pendingProps, _initResult, resolveClassComponentProps(_initResult, pendingProps2), arg2);
        } else {
          pendingProps.tag = 0;
          tmp192 = updateFunctionComponent(null, pendingProps, _initResult, pendingProps2, arg2);
        }
      } else {
        if (undefined !== _initResult) {
          if (null !== _initResult) {
            const $$typeof = _initResult.$$typeof;
            if ($$typeof === closure_16) {
              pendingProps.tag = 11;
              tmp192 = updateForwardRef(null, pendingProps, _initResult, pendingProps2, arg2);
            } else if ($$typeof === closure_19) {
              pendingProps.tag = 14;
              tmp192 = updateMemoComponent(null, pendingProps, _initResult, pendingProps2, arg2);
            }
          }
        }
        const _Error2 = Error;
        const tmp184 = getComponentNameFromType(_initResult) || _initResult;
        throw Error("Element type is invalid. Received a promise that resolves to: " + tmp184 + ". Lazy element type must resolve to a class or function.");
      }
      return tmp192;
    }
    case 17:
    {
      const type2 = pendingProps.type;
      const tmp57 = resolveClassComponentProps(type2, pendingProps.pendingProps);
      resetSuspendedCurrentOnMountInLegacyMode(memoizedProps, pendingProps);
      pendingProps.tag = 1;
      prepareToReadContext(pendingProps);
      constructClassInstance(pendingProps, type2, tmp57);
      mountClassInstance(pendingProps, type2, tmp57, arg2);
      return finishClassComponent(null, pendingProps, type2, true, undefined, arg2);
    }
    case 18:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 19:
    {
      return updateSuspenseListComponent(memoizedProps, pendingProps, arg2);
    }
    case 20:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 21:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 22:
    {
      return updateOffscreenComponent(memoizedProps, pendingProps, arg2);
    }
    case 23:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 24:
    {
      prepareToReadContext(pendingProps);
      const tmp7 = readContext(closure_96);
      if (null === memoizedProps) {
        let tmp26 = peekCacheFromPool();
        if (null === tmp26) {
          const tmp29 = createCache();
          _null8.pooledCache = tmp29;
          tmp29.refCount = tmp29.refCount + 1;
          tmp26 = tmp29;
          if (null !== tmp29) {
            _null8.pooledCacheLanes = _null8.pooledCacheLanes | arg2;
            tmp26 = tmp29;
          }
        }
        const obj2 = { parent: tmp7, cache: tmp26 };
        pendingProps.memoizedState = obj2;
        initializeUpdateQueue(pendingProps);
        pushProvider(undefined, closure_96, tmp26);
      } else {
        if (0 !== (memoizedProps.lanes & arg2)) {
          cloneUpdateQueue(memoizedProps, pendingProps);
          processUpdateQueue(pendingProps, null, null, arg2);
          suspendIfUpdateReadFromEntangledAsyncAction();
        }
        memoizedState = memoizedProps.memoizedState;
        if (memoizedState.parent !== tmp7) {
          const obj = { parent: tmp7, cache: tmp7 };
          pendingProps.memoizedState = obj;
          if (0 === pendingProps.lanes) {
            pendingProps.updateQueue.baseState = obj;
            pendingProps.memoizedState = obj;
          }
          pushProvider(undefined, closure_96, tmp7);
        } else {
          const cache = tmp18.cache;
          pushProvider(undefined, closure_96, cache);
          if (cache !== memoizedState.cache) {
            const items1 = [closure_96];
            propagateContextChanges(pendingProps, items1, arg2, true);
          }
        }
      }
      reconcileChildren(memoizedProps, pendingProps, pendingProps.pendingProps.children, arg2);
      return pendingProps.child;
    }
    case 25:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 26:
    {
      pushHostContext(pendingProps);
      children2 = pendingProps.pendingProps.children;
      if (null !== pendingProps.memoizedState) {
        tmp140 = renderWithHooks(memoizedProps, pendingProps, TransitionAwareHostComponent, null, null, arg2);
        closure_79._currentValue = tmp140;
      }
      markRef(memoizedProps, pendingProps);
      reconcileChildren(memoizedProps, pendingProps, children2, arg2);
      return pendingProps.child;
    }
    case 27:
    {
      pushHostContext(pendingProps);
      children2 = pendingProps.pendingProps.children;
      if (null !== pendingProps.memoizedState) {
        tmp140 = renderWithHooks(memoizedProps, pendingProps, TransitionAwareHostComponent, null, null, arg2);
        closure_79._currentValue = tmp140;
      }
      markRef(memoizedProps, pendingProps);
      reconcileChildren(memoizedProps, pendingProps, children2, arg2);
      return pendingProps.child;
    }
    case 28:
    {
      const type = pendingProps.type;
      const tmp48 = resolveClassComponentProps(type, pendingProps.pendingProps);
      resetSuspendedCurrentOnMountInLegacyMode(memoizedProps, pendingProps);
      pendingProps.tag = 0;
      return updateFunctionComponent(null, pendingProps, type, tmp48, arg2);
    }
    case 29:
    {
      throw pendingProps.pendingProps;
    }
    case 30:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 31:
    {
      let tmp43;
      obj5 = {};
      ({ mode: obj3.mode, children: obj3.children } = pendingProps.pendingProps);
      if (null === memoizedProps) {
        const tmp45 = mountWorkInProgressOffscreenFiber(obj5, tmp41);
        tmp45.ref = pendingProps.ref;
        pendingProps.child = tmp45;
        tmp45.return = pendingProps;
        tmp43 = tmp45;
      } else {
        tmp43 = createWorkInProgress(memoizedProps.child, obj5);
        tmp43.ref = pendingProps.ref;
        pendingProps.child = tmp43;
        tmp43.return = pendingProps;
      }
      return tmp43;
    }
    default:
    {
      let _Error3 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
  }
}
function scheduleRetryEffect(flags, arg1) {
  if (null !== arg1) {
    flags.flags = flags.flags | 4;
  }
  if (flags.flags & 16384) {
    let num2 = 536870912;
    if (22 !== flags.tag) {
      num2 = claimNextRetryLane();
    }
    flags.lanes = flags.lanes | num2;
    closure_172 = closure_172 | num2;
  }
}
function cutOffTailIfNeeded(tailMode, arg1) {
  tailMode = tailMode.tailMode;
  if ("hidden" === tailMode) {
    let sibling2 = tailMode.tail;
    let tmp7 = null;
    let tmp8 = null;
    if (null !== sibling2) {
      do {
        let tmp10 = tmp7;
        if (null !== sibling2.alternate) {
          tmp10 = sibling2;
        }
        sibling2 = sibling2.sibling;
        tmp7 = tmp10;
        tmp8 = tmp10;
      } while (null !== sibling2);
    }
    if (null === tmp8) {
      tailMode.tail = null;
    } else {
      tmp8.sibling = null;
    }
  } else if ("collapsed" === tailMode) {
    let sibling = tailMode.tail;
    let tmp3 = null;
    let tmp4 = null;
    if (null !== sibling) {
      do {
        let tmp2 = tmp3;
        if (null !== sibling.alternate) {
          tmp2 = sibling;
        }
        sibling = sibling.sibling;
        tmp3 = tmp2;
        tmp4 = tmp2;
      } while (null !== sibling);
    }
    if (null === tmp4) {
      const tmp5 = arg1;
      if (!tmp5) {
        if (null !== tailMode.tail) {
          tailMode.tail.sibling = null;
        }
      }
      tailMode.tail = null;
    } else {
      tmp4.sibling = null;
    }
  }
}
function bubbleProperties(alternate) {
  let num3;
  let num4;
  let sibling = alternate.child;
  if (null !== alternate.alternate && alternate.alternate.child === alternate.child) {
    let num6 = 0;
    let num7 = 0;
    num3 = 0;
    num4 = 0;
    if (null !== sibling) {
      do {
        num6 = num6 | (sibling.lanes | sibling.childLanes);
        num7 = num7 | sibling.subtreeFlags & 65011712 | sibling.flags & 65011712;
        sibling.return = alternate;
        sibling = sibling.sibling;
        num3 = num6;
        num4 = num7;
      } while (null !== sibling);
    }
  } else {
    let num = 0;
    let num2 = 0;
    let sibling2 = sibling;
    num3 = 0;
    num4 = 0;
    if (null !== sibling) {
      do {
        num = num | (sibling2.lanes | sibling2.childLanes);
        num2 = num2 | sibling2.subtreeFlags | sibling2.flags;
        sibling2.return = alternate;
        sibling2 = sibling2.sibling;
        num3 = num;
        num4 = num2;
      } while (null !== sibling2);
    }
  }
  alternate.subtreeFlags = alternate.subtreeFlags | num4;
  alternate.childLanes = num3;
  return null !== alternate.alternate && alternate.alternate.child === alternate.child;
}
function completeWork(memoizedState, pendingProps, lanes) {
  let ErrorResult;
  let ErrorResult1;
  let UIManager2;
  let _children;
  let _return;
  let child3;
  let current;
  let pool2;
  let pool3;
  let sibling3;
  let tag;
  let tmp153;
  let tmp155;
  let tmp16;
  let tmp160;
  let tmp169;
  let tmp17;
  let tmp177;
  let tmp178;
  let tmp18;
  let tmp183;
  let tmp186;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp29;
  let tmp30;
  let tmp33;
  let tmp35;
  let tmp37;
  let type;
  let updateQueue;
  pendingProps = pendingProps.pendingProps;
  switch (pendingProps.tag) {
    case 0:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 1:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 2:
    {
      let _Error5 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 3:
    {
      const stateNode = pendingProps.stateNode;
      let tmp188 = null !== memoizedState;
      let cache = null;
      if (tmp188) {
        cache = memoizedState.memoizedState.cache;
      }
      if (pendingProps.memoizedState.cache !== cache) {
        pendingProps.flags = pendingProps.flags | 2048;
      }
      popProvider(closure_96);
      popHostContainer();
      if (stateNode.pendingContext) {
        stateNode.context = stateNode.pendingContext;
        stateNode.pendingContext = null;
      }
      if (tmp188) {
        tmp188 = null !== memoizedState.child;
      }
      if (!tmp188) {
        tmp188 = null === memoizedState;
      }
      if (!tmp188) {
        const isDehydrated = memoizedState.memoizedState.isDehydrated && 0 === (pendingProps.flags & 256);
        tmp188 = isDehydrated;
      }
      if (!tmp188) {
        pendingProps.flags = pendingProps.flags | 1024;
        upgradeHydrationErrorsToRecoverable();
      }
      bubbleProperties(pendingProps);
      return null;
    }
    case 4:
    {
      popHostContainer();
      bubbleProperties(pendingProps);
      return null;
    }
    case 5:
    {
      let _return2;
      let sibling4;
      popHostContext(pendingProps);
      type = pendingProps.type;
      if (null !== memoizedState) {
        if (null != pendingProps.stateNode) {
          if (memoizedState.memoizedProps !== pendingProps) {
            tmp183 = pendingProps.flags | 4;
            pendingProps.flags = tmp183;
          }
        }
        bubbleProperties(pendingProps);
        tmp186 = pendingProps.flags & -16777217;
        pendingProps.flags = tmp186;
        return null;
      }
      if (pendingProps) {
        current = ref3.current;
        tmp153 = allocateTag();
        tmp155 = get(type);
        tmp160 = diffProperties(null, closure_51, pendingProps, tmp155.validAttributes);
        UIManager2 = get_BatchedBridge.UIManager;
        let view = UIManager2.createView(tmp153, tmp155.uiViewClassName, current.containerTag, tmp160);
        let prototype = closure_55.prototype;
        let self = this;
        let self2 = this;
        tmp169 = new closure_55(tmp153, tmp155, pendingProps);
        let result = map.set(tmp153, pendingProps);
        let result1 = map1.set(tmp153, pendingProps);
        child3 = pendingProps.child;
        if (null !== child3) {
          while (true) {
            if (5 !== child3.tag) {
              if (6 !== child3.tag) {
                if (4 !== child3.tag) {
                  if (null !== child3.child) {
                    child3.child.return = child3;
                    sibling3 = child3.child;
                  }
                  child3 = sibling3;
                  if (null === sibling3) {
                    break;
                  }
                }
              }
              if (child3 === pendingProps) {
                break;
              } else {
                tmp177 = child3;
                tmp178 = child3;
                if (null !== child3.sibling) {
                  ({ sibling: sibling4, return: _return2 } = tmp178);
                  sibling4.return = _return2;
                  sibling3 = tmp178.sibling;
                } else {
                  while (null !== tmp179) {
                    if (tmp177.return === pendingProps) {
                      break;
                    } else {
                      _return = tmp177.return;
                      tmp177 = _return;
                      tmp178 = _return;
                      break;
                    }
                  }
                }
                break;
              }
            }
            _children = tmp169._children;
            let arr = _children.push(child3.stateNode);
          }
        }
        pendingProps.stateNode = tmp169;
        finalizeInitialChildren(tmp169);
      } else if (null === pendingProps.stateNode) {
        let _Error4 = Error;
        ErrorResult1 = Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        throw ErrorResult1;
      } else {
        bubbleProperties(pendingProps);
        return null;
      }
      break;
    }
    case 6:
    {
      if (memoizedState) {
        if (null != pendingProps.stateNode) {
          if (memoizedState.memoizedProps !== pendingProps) {
            pendingProps.flags = pendingProps.flags | 4;
          }
        }
        bubbleProperties(pendingProps);
        return null;
      }
      if ("string" !== typeof pendingProps) {
        if (null === pendingProps.stateNode) {
          const _Error3 = Error;
          throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        }
      }
      if (ref.current.isInAParentText) {
        const tmp132 = allocateTag();
        const UIManager = get_BatchedBridge.UIManager;
        const obj = { text: pendingProps };
        const view1 = UIManager.createView(tmp132, "RCTRawText", tmp128.containerTag, obj);
        const result2 = map.set(tmp132, pendingProps);
        pendingProps.stateNode = tmp132;
      } else {
        const _Error2 = Error;
        throw Error("Text strings must be rendered within a <Text> component.");
      }
      break;
    }
    case 7:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 8:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 9:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 10:
    {
      popProvider(pendingProps.type);
      bubbleProperties(pendingProps);
      return null;
    }
    case 11:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 12:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 13:
    {
      const memoizedState2 = pendingProps.memoizedState;
      if (null === memoizedState) {
        let flag8;
        if (null !== memoizedState2) {
          if (null !== memoizedState2.dehydrated) {
            if (null === memoizedState) {
              const _Error = Error;
              throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
            } else {
              if (0 === (pendingProps.flags & 128)) {
                pendingProps.memoizedState = null;
              }
              pendingProps.flags = pendingProps.flags | 4;
              bubbleProperties(pendingProps);
              flag8 = false;
            }
          }
          if (!flag8) {
            const tmp109 = pendingProps.flags & 256;
            popSuspenseHandler(pendingProps);
            return tmp109 ? pendingProps : null;
          }
        }
        let tmp106 = null !== memoizedState;
        const tmp105 = upgradeHydrationErrorsToRecoverable();
        if (tmp106) {
          tmp106 = null !== memoizedState.memoizedState;
        }
        flag8 = true;
        if (tmp106) {
          memoizedState.memoizedState.hydrationErrors = tmp105;
          flag8 = true;
        }
      }
      popSuspenseHandler(pendingProps);
      if (0 !== (pendingProps.flags & 128)) {
        pendingProps.lanes = lanes;
        return pendingProps;
      } else {
        const tmp114 = null !== memoizedState && null !== memoizedState.memoizedState;
        if (null !== memoizedState2) {
          const child = pendingProps.child;
          let pool = null;
          const tmp115 = null !== child.alternate && null !== child.alternate.memoizedState && null !== child.alternate.memoizedState.cachePool;
          if (tmp115) {
            pool = child.alternate.memoizedState.cachePool.pool;
          }
          let pool1 = null;
          const tmp117 = null !== child.memoizedState && null !== child.memoizedState.cachePool;
          if (tmp117) {
            pool1 = child.memoizedState.cachePool.pool;
          }
          if (pool1 !== pool) {
            child.flags = child.flags | 2048;
          }
        }
        const tmp119 = tmp210 !== tmp114 && tmp210;
        if (tmp119) {
          const child2 = pendingProps.child;
          child2.flags = child2.flags | 8192;
        }
        scheduleRetryEffect(pendingProps, pendingProps.updateQueue);
        bubbleProperties(pendingProps);
        return null;
      }
      break;
    }
    case 14:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 15:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 16:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 17:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 18:
    {
      let _Error5 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 19:
    {
      pop(closure_142);
      memoizedState = pendingProps.memoizedState;
      if (null === memoizedState) {
        bubbleProperties(pendingProps);
        return null;
      } else {
        let flag4;
        const rendering = memoizedState.rendering;
        if (null === rendering) {
          if (0 !== (pendingProps.flags & 128)) {
            cutOffTailIfNeeded(memoizedState, false);
            flag4 = tmp209;
          } else {
            if (0 !== c167) {
              const sibling = pendingProps.child;
              if (null !== sibling) {
                const tmp60 = findFirstSuspended(sibling);
                while (null === tmp60) {
                  let siblingValue = sibling.sibling;
                }
                pendingProps.flags = pendingProps.flags | 128;
                cutOffTailIfNeeded(memoizedState, false);
                const updateQueue3 = tmp60.updateQueue;
                pendingProps.updateQueue = updateQueue3;
                scheduleRetryEffect(pendingProps, updateQueue3);
                pendingProps.subtreeFlags = 0;
                let sibling2 = pendingProps.child;
                while (null !== sibling2) {
                  let tmp72 = resetWorkInProgress(sibling2, lanes);
                  sibling2 = sibling2.sibling;
                }
                push(closure_142, closure_142.current & 1 | 2);
                return pendingProps.child;
              }
            }
            flag4 = tmp209;
            const tmp62 = null !== memoizedState.tail && closure_60() > Infinity;
            if (tmp62) {
              pendingProps.flags = pendingProps.flags | 128;
              cutOffTailIfNeeded(memoizedState, false);
              pendingProps.lanes = 4194304;
              flag4 = true;
            }
          }
        } else {
          let flag = tmp209;
          if (!flag) {
            const tmp46 = findFirstSuspended(rendering);
            if (null !== tmp46) {
              pendingProps.flags = pendingProps.flags | 128;
              const updateQueue2 = tmp46.updateQueue;
              pendingProps.updateQueue = updateQueue2;
              scheduleRetryEffect(pendingProps, updateQueue2);
              cutOffTailIfNeeded(memoizedState, true);
              flag = true;
              if (null === memoizedState.tail) {
                flag = true;
                if ("hidden" === memoizedState.tailMode) {
                  flag = true;
                  if (!rendering.alternate) {
                    bubbleProperties(pendingProps);
                    return null;
                  }
                }
              }
            } else {
              flag = tmp209;
              const tmp49 = 2 * closure_60() - memoizedState.renderingStartTime > Infinity && 536870912 !== lanes;
              if (tmp49) {
                pendingProps.flags = pendingProps.flags | 128;
                cutOffTailIfNeeded(memoizedState, false);
                pendingProps.lanes = 4194304;
                flag = true;
              }
            }
          }
          if (memoizedState.isBackwards) {
            rendering.sibling = pendingProps.child;
            pendingProps.child = rendering;
            flag4 = flag;
          } else {
            const last = memoizedState.last;
            if (null !== last) {
              last.sibling = rendering;
            } else {
              pendingProps.child = rendering;
            }
            memoizedState.last = rendering;
            flag4 = flag;
          }
        }
        if (null !== memoizedState.tail) {
          let tmp85;
          const tail = memoizedState.tail;
          memoizedState.rendering = tail;
          memoizedState.tail = tail.sibling;
          memoizedState.renderingStartTime = closure_60();
          tail.sibling = null;
          const tmp82 = push;
          const tmp83 = closure_142;
          if (flag4) {
            tmp85 = tmp84 | 2;
          } else {
            tmp85 = tmp84;
          }
          tmp82(tmp83, tmp85);
          return tail;
        } else {
          bubbleProperties(pendingProps);
          return null;
        }
      }
      break;
    }
    case 20:
    {
      let _Error5 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 21:
    {
      let _Error5 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
    case 22:
    {
      popSuspenseHandler(pendingProps);
      popHiddenContext();
      tmp16 = null !== pendingProps.memoizedState;
      tmp17 = null !== memoizedState;
      if (tmp17) {
        tmp19 = null !== memoizedState.memoizedState;
        if (tmp19 !== tmp16) {
          tmp20 = pendingProps.flags | 8192;
          pendingProps.flags = tmp20;
        }
      } else if (tmp16) {
        tmp18 = pendingProps.flags | 8192;
        pendingProps.flags = tmp18;
      }
      if (tmp16) {
        tmp21 = pendingProps.mode & 1;
        if (0 !== tmp21) {
          tmp24 = lanes & 536870912;
          tmp25 = 0 !== tmp24;
          if (tmp25) {
            tmp26 = pendingProps.flags & 128;
            tmp25 = 0 === tmp26;
          }
          if (tmp25) {
            bubbleProperties(pendingProps);
            tmp29 = pendingProps.subtreeFlags & 6;
            if (tmp29) {
              tmp30 = pendingProps.flags | 8192;
              pendingProps.flags = tmp30;
            }
          }
        }
        updateQueue = pendingProps.updateQueue;
        if (null !== updateQueue) {
          scheduleRetryEffect(pendingProps, updateQueue.retryQueue);
        }
        tmp33 = tmp17 && null !== memoizedState.memoizedState && null !== memoizedState.memoizedState.cachePool;
        pool2 = null;
        if (tmp33) {
          pool2 = memoizedState.memoizedState.cachePool.pool;
        }
        tmp35 = null !== pendingProps.memoizedState && null !== pendingProps.memoizedState.cachePool;
        pool3 = null;
        if (tmp35) {
          pool3 = pendingProps.memoizedState.cachePool.pool;
        }
        if (pool3 !== pool2) {
          tmp37 = pendingProps.flags | 2048;
          pendingProps.flags = tmp37;
        }
        if (tmp17) {
          pop(closure_108);
        }
        return null;
      }
      bubbleProperties(pendingProps);
      break;
    }
    case 23:
    {
      popSuspenseHandler(pendingProps);
      popHiddenContext();
      tmp16 = null !== pendingProps.memoizedState;
      tmp17 = null !== memoizedState;
      if (tmp17) {
        tmp19 = null !== memoizedState.memoizedState;
        if (tmp19 !== tmp16) {
          tmp20 = pendingProps.flags | 8192;
          pendingProps.flags = tmp20;
        }
      } else if (tmp16) {
        tmp18 = pendingProps.flags | 8192;
        pendingProps.flags = tmp18;
      }
      if (tmp16) {
        tmp21 = pendingProps.mode & 1;
        if (0 !== tmp21) {
          tmp24 = lanes & 536870912;
          tmp25 = 0 !== tmp24;
          if (tmp25) {
            tmp26 = pendingProps.flags & 128;
            tmp25 = 0 === tmp26;
          }
          if (tmp25) {
            bubbleProperties(pendingProps);
            tmp29 = pendingProps.subtreeFlags & 6;
            if (tmp29) {
              tmp30 = pendingProps.flags | 8192;
              pendingProps.flags = tmp30;
            }
          }
        }
        updateQueue = pendingProps.updateQueue;
        if (null !== updateQueue) {
          scheduleRetryEffect(pendingProps, updateQueue.retryQueue);
        }
        tmp33 = tmp17 && null !== memoizedState.memoizedState && null !== memoizedState.memoizedState.cachePool;
        pool2 = null;
        if (tmp33) {
          pool2 = memoizedState.memoizedState.cachePool.pool;
        }
        tmp35 = null !== pendingProps.memoizedState && null !== pendingProps.memoizedState.cachePool;
        pool3 = null;
        if (tmp35) {
          pool3 = pendingProps.memoizedState.cachePool.pool;
        }
        if (pool3 !== pool2) {
          tmp37 = pendingProps.flags | 2048;
          pendingProps.flags = tmp37;
        }
        if (tmp17) {
          pop(closure_108);
        }
        return null;
      }
      bubbleProperties(pendingProps);
      break;
    }
    case 24:
    {
      let cache1 = null;
      if (null !== memoizedState) {
        cache1 = memoizedState.memoizedState.cache;
      }
      if (pendingProps.memoizedState.cache !== cache1) {
        pendingProps.flags = pendingProps.flags | 2048;
      }
      popProvider(closure_96);
      bubbleProperties(pendingProps);
      return null;
    }
    case 25:
    {
      return null;
    }
    case 26:
    {
      let _return2;
      let sibling4;
      popHostContext(pendingProps);
      type = pendingProps.type;
      if (null !== memoizedState) {
        if (null != pendingProps.stateNode) {
          if (memoizedState.memoizedProps !== pendingProps) {
            tmp183 = pendingProps.flags | 4;
            pendingProps.flags = tmp183;
          }
        }
        bubbleProperties(pendingProps);
        tmp186 = pendingProps.flags & -16777217;
        pendingProps.flags = tmp186;
        return null;
      }
      if (pendingProps) {
        current = ref3.current;
        tmp153 = allocateTag();
        tmp155 = get(type);
        tmp160 = diffProperties(null, closure_51, pendingProps, tmp155.validAttributes);
        UIManager2 = get_BatchedBridge.UIManager;
        let view = UIManager2.createView(tmp153, tmp155.uiViewClassName, current.containerTag, tmp160);
        let prototype = closure_55.prototype;
        let self = this;
        let self2 = this;
        tmp169 = new closure_55(tmp153, tmp155, pendingProps);
        let result = map.set(tmp153, pendingProps);
        let result1 = map1.set(tmp153, pendingProps);
        child3 = pendingProps.child;
        if (null !== child3) {
          while (true) {
            if (5 !== child3.tag) {
              if (6 !== child3.tag) {
                if (4 !== child3.tag) {
                  if (null !== child3.child) {
                    child3.child.return = child3;
                    sibling3 = child3.child;
                  }
                  child3 = sibling3;
                  if (null === sibling3) {
                    break;
                  }
                }
              }
              if (child3 === pendingProps) {
                break;
              } else {
                tmp177 = child3;
                tmp178 = child3;
                if (null !== child3.sibling) {
                  ({ sibling: sibling4, return: _return2 } = tmp178);
                  sibling4.return = _return2;
                  sibling3 = tmp178.sibling;
                } else {
                  while (null !== tmp179) {
                    if (tmp177.return === pendingProps) {
                      break;
                    } else {
                      _return = tmp177.return;
                      tmp177 = _return;
                      tmp178 = _return;
                      break;
                    }
                  }
                }
                break;
              }
            }
            _children = tmp169._children;
            let arr = _children.push(child3.stateNode);
          }
        }
        pendingProps.stateNode = tmp169;
        finalizeInitialChildren(tmp169);
      } else if (null === pendingProps.stateNode) {
        let _Error4 = Error;
        ErrorResult1 = Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        throw ErrorResult1;
      } else {
        bubbleProperties(pendingProps);
        return null;
      }
      break;
    }
    case 27:
    {
      let _return2;
      let sibling4;
      popHostContext(pendingProps);
      type = pendingProps.type;
      if (null !== memoizedState) {
        if (null != pendingProps.stateNode) {
          if (memoizedState.memoizedProps !== pendingProps) {
            tmp183 = pendingProps.flags | 4;
            pendingProps.flags = tmp183;
          }
        }
        bubbleProperties(pendingProps);
        tmp186 = pendingProps.flags & -16777217;
        pendingProps.flags = tmp186;
        return null;
      }
      if (pendingProps) {
        current = ref3.current;
        tmp153 = allocateTag();
        tmp155 = get(type);
        tmp160 = diffProperties(null, closure_51, pendingProps, tmp155.validAttributes);
        UIManager2 = get_BatchedBridge.UIManager;
        let view = UIManager2.createView(tmp153, tmp155.uiViewClassName, current.containerTag, tmp160);
        let prototype = closure_55.prototype;
        let self = this;
        let self2 = this;
        tmp169 = new closure_55(tmp153, tmp155, pendingProps);
        let result = map.set(tmp153, pendingProps);
        let result1 = map1.set(tmp153, pendingProps);
        child3 = pendingProps.child;
        if (null !== child3) {
          while (true) {
            if (5 !== child3.tag) {
              if (6 !== child3.tag) {
                if (4 !== child3.tag) {
                  if (null !== child3.child) {
                    child3.child.return = child3;
                    sibling3 = child3.child;
                  }
                  child3 = sibling3;
                  if (null === sibling3) {
                    break;
                  }
                }
              }
              if (child3 === pendingProps) {
                break;
              } else {
                tmp177 = child3;
                tmp178 = child3;
                if (null !== child3.sibling) {
                  ({ sibling: sibling4, return: _return2 } = tmp178);
                  sibling4.return = _return2;
                  sibling3 = tmp178.sibling;
                } else {
                  while (null !== tmp179) {
                    if (tmp177.return === pendingProps) {
                      break;
                    } else {
                      _return = tmp177.return;
                      tmp177 = _return;
                      tmp178 = _return;
                      break;
                    }
                  }
                }
                break;
              }
            }
            _children = tmp169._children;
            let arr = _children.push(child3.stateNode);
          }
        }
        pendingProps.stateNode = tmp169;
        finalizeInitialChildren(tmp169);
      } else if (null === pendingProps.stateNode) {
        let _Error4 = Error;
        ErrorResult1 = Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        throw ErrorResult1;
      } else {
        bubbleProperties(pendingProps);
        return null;
      }
      break;
    }
    case 28:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    case 29:
    {
      return null;
    }
    case 30:
    {
      return null;
    }
    case 31:
    {
      bubbleProperties(pendingProps);
      return null;
    }
    default:
    {
      let _Error5 = Error;
      tag = pendingProps.tag;
      let text = `Unknown unit of work tag (${tag}`;
      let text1 = `Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`;
      ErrorResult = Error(`Unknown unit of work tag (${tag}). This error is likely caused by a bug in React. Please file an issue.`);
      throw ErrorResult;
    }
  }
}
function unwindWork(arg0, tag) {
  let flags;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  switch (tag.tag) {
    case 1:
    {
      const flags4 = tag.flags;
      let tmp43 = null;
      if (flags4 & 65536) {
        tag.flags = flags4 & -65537 | 128;
        tmp43 = tag;
      }
      return tmp43;
    }
    case 2:
    {
      return null;
    }
    case 3:
    {
      popProvider(closure_96);
      popHostContainer();
      const flags3 = tag.flags;
      let tmp42 = null;
      if (0 !== (flags3 & 65536)) {
        tmp42 = null;
        if (0 === (flags3 & 128)) {
          tag.flags = flags3 & -65537 | 128;
          tmp42 = tag;
        }
      }
      return tmp42;
    }
    case 4:
    {
      popHostContainer();
      return null;
    }
    case 5:
    {
      popHostContext(tag);
      return null;
    }
    case 6:
    {
      return null;
    }
    case 7:
    {
      return null;
    }
    case 8:
    {
      return null;
    }
    case 9:
    {
      return null;
    }
    case 10:
    {
      popProvider(tag.type);
      return null;
    }
    case 11:
    {
      return null;
    }
    case 12:
    {
      return null;
    }
    case 13:
    {
      popSuspenseHandler(tag);
      memoizedState = tag.memoizedState;
      if (null !== memoizedState) {
        if (null !== memoizedState.dehydrated) {
          if (null === tag.alternate) {
            const _Error = Error;
            throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
          }
        }
      }
      const flags2 = tag.flags;
      let tmp32 = null;
      if (flags2 & 65536) {
        tag.flags = flags2 & -65537 | 128;
        tmp32 = tag;
      }
      return tmp32;
    }
    case 14:
    {
      return null;
    }
    case 15:
    {
      return null;
    }
    case 16:
    {
      return null;
    }
    case 17:
    {
      return null;
    }
    case 18:
    {
      return null;
    }
    case 19:
    {
      pop(closure_142);
      return null;
    }
    case 20:
    {
      return null;
    }
    case 21:
    {
      return null;
    }
    case 22:
    {
      popSuspenseHandler(tag);
      popHiddenContext();
      if (null !== arg0) {
        pop(closure_108);
      }
      flags = tag.flags;
      tmp15 = flags & 65536;
      tmp16 = null;
      if (tmp15) {
        tmp17 = flags & -65537;
        tmp18 = tmp17 | 128;
        tag.flags = tmp18;
        tmp16 = tag;
      }
      return tmp16;
    }
    case 23:
    {
      popSuspenseHandler(tag);
      popHiddenContext();
      if (null !== arg0) {
        pop(closure_108);
      }
      flags = tag.flags;
      tmp15 = flags & 65536;
      tmp16 = null;
      if (tmp15) {
        tmp17 = flags & -65537;
        tmp18 = tmp17 | 128;
        tag.flags = tmp18;
        tmp16 = tag;
      }
      return tmp16;
    }
    case 24:
    {
      popProvider(closure_96);
      return null;
    }
    case 25:
    {
      return null;
    }
    case 26:
    {
      popHostContext(tag);
      return null;
    }
    case 27:
    {
      popHostContext(tag);
      return null;
    }
    default:
    {
      return null;
    }
  }
}
function unwindInterruptedWork(arg0, tag) {
  switch (tag.tag) {
    case 3:
    {
      popProvider(closure_96);
      popHostContainer();
      break;
    }
    case 4:
    {
      popHostContainer();
      break;
    }
    case 5:
    {
      popHostContext(tag);
      break;
    }
    case 6:
    {
      break;
    }
    case 7:
    {
      break;
    }
    case 8:
    {
      break;
    }
    case 9:
    {
      break;
    }
    case 10:
    {
      popProvider(tag.type);
      break;
    }
    case 11:
    {
      break;
    }
    case 12:
    {
      break;
    }
    case 13:
    {
      popSuspenseHandler(tag);
      break;
    }
    case 14:
    {
      break;
    }
    case 15:
    {
      break;
    }
    case 16:
    {
      break;
    }
    case 17:
    {
      break;
    }
    case 18:
    {
      break;
    }
    case 19:
    {
      pop(closure_142);
      break;
    }
    case 20:
    {
      break;
    }
    case 21:
    {
      break;
    }
    case 22:
    {
      popSuspenseHandler(tag);
      popHiddenContext();
      if (null !== arg0) {
        pop(closure_108);
      }
      break;
    }
    case 23:
    {
      popSuspenseHandler(tag);
      popHiddenContext();
      if (null !== arg0) {
        pop(closure_108);
      }
      break;
    }
    case 24:
    {
      popProvider(closure_96);
      break;
    }
    case 25:
    {
      break;
    }
    case 26:
    {
      popHostContext(tag);
      break;
    }
    case 27:
    {
      popHostContext(tag);
      break;
    }
  }
}
function commitHookEffectListMount(arg0, updateQueue) {
  let next2;
  try {
    updateQueue = updateQueue.updateQueue;
    let lastEffect = null;
    if (null !== updateQueue) {
      lastEffect = tmp2.lastEffect;
    }
    if (null !== lastEffect) {
      const next = iter.next;
      let iter2 = next;
      do {
        if ((iter2.tag & arg0) === arg0) {
          let inst = iter2.inst;
          let obj = iter2.create();
          inst.destroy = obj;
        }
        next2 = iter2.next;
        iter2 = next2;
      } while (next2 !== tmp7);
    }
  } catch (tmp15) {
    captureCommitPhaseError(updateQueue, updateQueue.return, tmp15);
  }
}
function commitHookEffectListUnmount(arg0, updateQueue, arg2) {
  try {
    updateQueue = updateQueue.updateQueue;
    let lastEffect = null;
    if (null !== updateQueue) {
      lastEffect = tmp2.lastEffect;
    }
    if (null !== lastEffect) {
      const next2 = iter.next;
      let iter2 = next2;
      if ((iter2.tag & arg0) === arg0) {
        const inst = iter2.inst;
        if (undefined !== inst.destroy) {
          tmp9.destroy = undefined;
          try {
            tmp14();
          } catch (tmp17) {
            captureCommitPhaseError(updateQueue, arg2, tmp17);
          }
        }
      }
      const next = iter2.next;
      iter2 = next;
    }
  } catch (tmp24) {
    captureCommitPhaseError(updateQueue, updateQueue.return, tmp24);
  }
}
function commitClassCallbacks(updateQueue) {
  updateQueue = updateQueue.updateQueue;
  if (null !== updateQueue) {
    try {
      commitCallbacks(updateQueue, tmp2);
    } catch (tmp5) {
      captureCommitPhaseError(updateQueue, updateQueue.return, tmp5);
    }
  }
}
function safelyCallComponentWillUnmount(type, arg1, componentWillUnmount) {
  componentWillUnmount.props = resolveClassComponentProps(type.type, type.memoizedProps);
  componentWillUnmount.state = type.memoizedState;
  try {
    componentWillUnmount.componentWillUnmount();
  } catch (tmp3) {
    captureCommitPhaseError(type, arg1, tmp3);
  }
}
function safelyAttachRef(ref, arg1) {
  try {
    if (null !== ref.ref) {
      const tag = ref.tag;
      if (26 !== tag) {
        if (27 !== tag) {
          let stateNode;
          if (5 !== tag) {
            if (30 === tag) {
              stateNode = ref.stateNode;
            } else {
              stateNode = ref.stateNode;
            }
          }
          if ("function" === typeof ref.ref) {
            ref.refCleanup = ref.ref(stateNode);
          } else {
            ref.ref.current = stateNode;
          }
        }
      }
      stateNode = getPublicInstance(ref.stateNode);
    }
  } catch (tmp13) {
    captureCommitPhaseError(ref, arg1, tmp13);
  }
}
function safelyDetachRef(ref, arg1) {
  const refCleanup = ref.refCleanup;
  if (null !== ref.ref) {
    if ("function" === typeof refCleanup) {
      try {
        refCleanup();
        ref.refCleanup = null;
        const alternate = ref.alternate;
        if (null != alternate) {
          tmp12.refCleanup = null;
        }
      } catch (tmp14) {
        ref.refCleanup = null;
        const alternate2 = ref.alternate;
        if (null != alternate2) {
          alternate2.refCleanup = null;
        }
        throw tmp14;
      }
    } else if ("function" === typeof ref.ref) {
      try {
        ref.ref(null);
      } catch (tmp5) {
        captureCommitPhaseError(ref, arg1, tmp5);
      }
    } else {
      ref.ref.current = null;
    }
  }
}
function isHostParent(tag) {
  return 5 === tag.tag || 3 === tag.tag || 4 === tag.tag;
}
function getHostSibling(flags) {
  let sibling;
  let tmp = flags;
  while (true) {
    let tmp2 = tmp;
    let tmp3 = tmp;
    if (null === tmp.sibling) {
      while (null !== tmp2.return) {
        if (isHostParent(tmp2.return)) {
          break;
        } else {
          let _return = tmp2.return;
          tmp2 = _return;
          tmp3 = _return;
          continue;
        }
      }
      return null;
    }
    ({ return: tmp3.sibling.return, sibling } = tmp3);
    let tmp5 = sibling;
    if (5 !== sibling.tag) {
      tmp5 = sibling;
      if (6 !== sibling.tag) {
        let tmp7 = sibling;
        tmp5 = sibling;
        if (18 !== sibling.tag) {
          tmp = tmp7;
          while (!(tmp7.flags & 2)) {
            tmp = tmp7;
            if (null === tmp7.child) {
              break;
            } else {
              tmp = tmp7;
              if (4 === tmp7.tag) {
                break;
              } else {
                tmp7.child.return = tmp7;
                let child = tmp7.child;
                tmp5 = child;
                if (5 !== child.tag) {
                  tmp5 = child;
                  if (6 !== child.tag) {
                    tmp7 = child;
                    tmp5 = child;
                  }
                  continue;
                }
              }
            }
          }
        }
        continue;
      }
    }
    tmp = tmp5;
    if (tmp5.flags & 2) {
      continue;
    } else {
      return tmp5.stateNode;
    }
  }
}
function insertOrAppendPlacementNodeIntoContainer(child, hostSibling, containerInfo) {
  const tag = child.tag;
  if (5 !== tag) {
    if (6 !== tag) {
      if (4 !== tag) {
        child = child.child;
        if (null !== child) {
          insertOrAppendPlacementNodeIntoContainer(child, hostSibling, containerInfo);
          let sibling = child.sibling;
          if (null !== sibling) {
            do {
              let tmp2 = insertOrAppendPlacementNodeIntoContainer(sibling, hostSibling, containerInfo);
              sibling = sibling.sibling;
            } while (null !== sibling);
          }
        }
      }
    }
  }
  const stateNode = child.stateNode;
  if (hostSibling) {
    if ("number" === typeof containerInfo) {
      const _Error = Error;
      throw Error("Container does not support insertBefore operation");
    }
  } else {
    const UIManager = get_BatchedBridge.UIManager;
    let _nativeTag = stateNode;
    const setChildren = UIManager.setChildren;
    const containerTag = containerInfo.containerTag;
    if ("number" !== typeof stateNode) {
      _nativeTag = stateNode._nativeTag;
    }
    const items = [_nativeTag];
    setChildren(containerTag, items);
  }
}
function insertOrAppendPlacementNode(child, hostSibling, stateNode) {
  const tag = child.tag;
  if (5 !== tag) {
    if (6 !== tag) {
      if (4 !== tag) {
        child = child.child;
        if (null !== child) {
          insertOrAppendPlacementNode(child, hostSibling, stateNode);
          let sibling = child.sibling;
          if (null !== sibling) {
            do {
              let tmp2 = insertOrAppendPlacementNode(sibling, hostSibling, stateNode);
              sibling = sibling.sibling;
            } while (null !== sibling);
          }
        }
      }
    }
  }
  stateNode = child.stateNode;
  if (hostSibling) {
    const _children = stateNode._children;
    const index = _children.indexOf(stateNode);
    if (0 <= index) {
      _children.splice(index, 1);
      const index1 = _children.indexOf(hostSibling);
      _children.splice(index1, 0, stateNode);
      const UIManager4 = get_BatchedBridge.UIManager;
      const items = [index];
      const items1 = [index1];
      UIManager4.manageChildren(stateNode._nativeTag, items, items1, [], [], []);
    } else {
      const index2 = _children.indexOf(hostSibling);
      _children.splice(index2, 0, stateNode);
      const UIManager3 = get_BatchedBridge.UIManager;
      const _nativeTag2 = stateNode._nativeTag;
      let _nativeTag3 = stateNode;
      const manageChildren = UIManager3.manageChildren;
      if ("number" !== typeof stateNode) {
        _nativeTag3 = stateNode._nativeTag;
      }
      const items2 = [_nativeTag3];
      items3 = [index2];
      manageChildren(_nativeTag2, [], [], items2, items3, []);
    }
  } else {
    let _nativeTag = stateNode;
    if ("number" !== typeof stateNode) {
      _nativeTag = stateNode._nativeTag;
    }
    const _children1 = stateNode._children;
    const index3 = _children1.indexOf(stateNode);
    if (0 <= index3) {
      _children1.splice(index3, 1);
      _children1.push(stateNode);
      const UIManager2 = get_BatchedBridge.UIManager;
      const items4 = [index3];
      const items5 = [_children1.length - 1];
      UIManager2.manageChildren(stateNode._nativeTag, items4, items5, [], [], []);
    } else {
      _children1.push(stateNode);
      const UIManager = get_BatchedBridge.UIManager;
      const items6 = [_nativeTag];
      const items7 = [_children1.length - 1];
      UIManager.manageChildren(stateNode._nativeTag, [], [], items6, items7, []);
    }
  }
}
function commitBeforeMutationEffects(arg0, arg1) {
  let alternate;
  let flags;
  let _return = arg1;
  if (null !== arg1) {
    const child = _return.child;
    if (0 !== (_return.subtreeFlags & 1024)) {
      if (null !== child) {
        child.return = tmp2;
        _return = child;
      }
    }
    if (null !== _return) {
      let sibling;
      let tmp22;
      let tmp20;
      let ErrorResult;
      ({ alternate, flags } = _return);
      switch (_return.tag) {
        case 0:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 1:
        {
          let memoizedProps;
          let type;
          if (0 !== (flags & 1024)) {
            if (null !== alternate) {
              ({ memoizedProps, memoizedState } = alternate);
              const stateNode = tmp6.stateNode;
              try {
                ({ elementType, type } = _return);
                const snapshotBeforeUpdate = stateNode.getSnapshotBeforeUpdate(resolveClassComponentProps(tmp33.type, memoizedProps, undefined), memoizedState);
                stateNode.__reactInternalSnapshotBeforeUpdate = snapshotBeforeUpdate;
              } catch (tmp15) {
                captureCommitPhaseError(_return, _return.return, tmp15);
              }
            }
          }
          break;
        }
        case 2:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 3:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 4:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 5:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 6:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 7:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 8:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 9:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 10:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 11:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 12:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 13:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 14:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 15:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 16:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 17:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 18:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 19:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 20:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 21:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 22:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 23:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 24:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 25:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
        case 26:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        case 27:
        {
          sibling = tmp6.sibling;
          tmp22 = sibling;
          if (null !== sibling) {
            tmp22.return = _return.return;
            _return = tmp22;
          } else {
            _return = tmp6.return;
          }
          break;
        }
        default:
        {
          tmp20 = flags & 1024;
          if (0 !== tmp20) {
            let _Error = Error;
            ErrorResult = Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
            throw ErrorResult;
          }
          break;
        }
      }
    }
  }
}
function commitLayoutEffectOnFiber(arg0, memoizedProps, flags) {
  let tmp105;
  let tmp46;
  flags = flags.flags;
  switch (flags.tag) {
    case 0:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp105 = flags & 4;
      if (tmp105) {
        commitHookEffectListMount(5, flags);
      }
      break;
    }
    case 1:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      if (flags & 4) {
        const stateNode = flags.stateNode;
        if (null === memoizedProps) {
          try {
            stateNode.componentDidMount();
          } catch (tmp91) {
            captureCommitPhaseError(flags, flags.return, tmp91);
          }
        } else {
          const memoizedState2 = memoizedProps.memoizedState;
          const tmp80 = resolveClassComponentProps(flags.type, memoizedProps.memoizedProps);
          try {
            stateNode.componentDidUpdate(tmp80, memoizedState2, stateNode.__reactInternalSnapshotBeforeUpdate);
          } catch (tmp85) {
            captureCommitPhaseError(flags, flags.return, tmp85);
          }
        }
      }
      if (flags & 64) {
        commitClassCallbacks(flags);
      }
      if (flags & 512) {
        safelyAttachRef(flags, flags.return);
      }
      break;
    }
    case 2:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 3:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      if (flags & 64) {
        const updateQueue = flags.updateQueue;
        if (null !== updateQueue) {
          let stateNode1 = null;
          if (null !== flags.child) {
            const tag = flags.child.tag;
            if (27 !== tag) {
              if (5 !== tag) {
                if (1 === tag) {
                  stateNode1 = flags.child.stateNode;
                }
              }
            }
            stateNode1 = getPublicInstance(flags.child.stateNode);
          }
          try {
            commitCallbacks(tmp55, stateNode1);
          } catch (tmp66) {
            captureCommitPhaseError(flags, flags.return, tmp66);
          }
        }
      }
      break;
    }
    case 4:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 5:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp46 = flags & 512;
      if (tmp46) {
        safelyAttachRef(flags, flags.return);
      }
      break;
    }
    case 6:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 7:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 8:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 9:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 10:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 11:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp105 = flags & 4;
      if (tmp105) {
        commitHookEffectListMount(5, flags);
      }
      break;
    }
    case 12:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 13:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      if (flags & 64) {
        memoizedState = flags.memoizedState;
        const tmp31 = null !== memoizedState && null !== tmp29.dehydrated;
        if (tmp31) {
          retryDehydratedSuspenseBoundary.bind(null, flags);
          shim$1();
        }
      }
      break;
    }
    case 14:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 15:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp105 = flags & 4;
      if (tmp105) {
        commitHookEffectListMount(5, flags);
      }
      break;
    }
    case 16:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 17:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 18:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 19:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 20:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 21:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 22:
    {
      if (0 !== (flags.mode & 1)) {
        if (!(null !== flags.memoizedState || closure_148)) {
          closure_148 = tmp8;
          const tmp10 = null !== memoizedProps && null !== memoizedProps.memoizedState || closure_149;
          closure_149 = tmp10;
          if (closure_149) {
            if (!closure_149) {
              recursivelyTraverseReappearLayoutEffects(arg0, flags, 0 !== (flags.subtreeFlags & 8772));
            }
            closure_148 = tmp13;
            closure_149 = tmp14;
          }
          recursivelyTraverseLayoutEffects(arg0, flags);
        }
      } else {
        recursivelyTraverseLayoutEffects(arg0, flags);
      }
      break;
    }
    case 23:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 24:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 25:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 26:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp46 = flags & 512;
      if (tmp46) {
        safelyAttachRef(flags, flags.return);
      }
      break;
    }
    case 27:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      tmp46 = flags & 512;
      if (tmp46) {
        safelyAttachRef(flags, flags.return);
      }
      break;
    }
    case 28:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 29:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
    case 30:
    {
      break;
    }
    default:
    {
      recursivelyTraverseLayoutEffects(arg0, flags);
      break;
    }
  }
}
function detachFiberAfterEffects(alternate) {
  alternate = alternate.alternate;
  if (null !== alternate) {
    alternate.alternate = null;
    detachFiberAfterEffects(alternate);
  }
  alternate.child = null;
  alternate.deletions = null;
  alternate.sibling = null;
  alternate.stateNode = null;
  alternate.return = null;
  alternate.dependencies = null;
  alternate.memoizedProps = null;
  alternate.memoizedState = null;
  alternate.pendingProps = null;
  alternate.stateNode = null;
  alternate.updateQueue = null;
}
function recursivelyTraverseDeletionEffects(arg0, arg1, child) {
  let sibling = child.child;
  if (null !== sibling) {
    do {
      let tmp2 = commitDeletionEffectsOnFiber(arg0, arg1, sibling);
      sibling = sibling.sibling;
    } while (null !== sibling);
  }
}
function commitDeletionEffectsOnFiber(arg0, arg1, tag) {
  let UIManager;
  let UIManager2;
  let _children;
  let closure_152;
  let closure_153;
  let index;
  let items;
  let items1;
  let items2;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let stateNode2;
  let tmp116;
  let tmp44;
  let tmp49;
  let tmp69;
  const tmp = __REACT_DEVTOOLS_GLOBAL_HOOK__2;
  if (tmp) {
    if ("function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__2.onCommitFiberUnmount) {
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__2.onCommitFiberUnmount(closure_67, tag);
      } catch (err) {
      }
    }
  }
  switch (tag.tag) {
    case 0:
    {
      tmp44 = closure_149;
      if (!tmp44) {
        commitHookEffectListUnmount(2, tag, arg1);
      }
      tmp49 = closure_149;
      if (!tmp49) {
        commitHookEffectListUnmount(4, tag, arg1);
      }
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 1:
    {
      const tmp28 = closure_149;
      if (!tmp28) {
        safelyDetachRef(tag, arg1);
        const stateNode = tag.stateNode;
        if ("function" === typeof stateNode.componentWillUnmount) {
          safelyCallComponentWillUnmount(tag, arg1, tmp33);
        }
      }
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 2:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 3:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 4:
    {
      _null7 = tag.stateNode.containerInfo;
      closure_153 = true;
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 5:
    {
      tmp69 = closure_149;
      if (!tmp69) {
        safelyDetachRef(tag, arg1);
      }
      _null7 = null;
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      if (null !== _null7) {
        tmp116 = closure_153;
        if (tmp116) {
          try {
            recursivelyUncacheFiberNode(tag.stateNode);
            UIManager2 = get_BatchedBridge.UIManager;
            items = [];
            items1 = [];
            items2 = [];
            items3 = [];
            items4 = [0];
            UIManager2.manageChildren(_null7.containerTag, items, items1, items2, items3, items4);
          } catch (tmp107) {
            captureCommitPhaseError(tag, arg1, tmp107);
          }
        } else {
          try {
            stateNode2 = tag.stateNode;
            recursivelyUncacheFiberNode(stateNode2);
            _children = _null7._children;
            index = _children.indexOf(stateNode2);
            _children.splice(index, 1);
            UIManager = get_BatchedBridge.UIManager;
            items5 = [index];
            items6 = [];
            items7 = [];
            items8 = [];
            items9 = [];
            UIManager.manageChildren(_null7._nativeTag, items6, items7, items8, items9, items5);
          } catch (tmp94) {
            captureCommitPhaseError(tag, arg1, tmp94);
          }
        }
      }
      break;
    }
    case 6:
    {
      break;
    }
    case 7:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 8:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 9:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 10:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 11:
    {
      tmp44 = closure_149;
      if (!tmp44) {
        commitHookEffectListUnmount(2, tag, arg1);
      }
      tmp49 = closure_149;
      if (!tmp49) {
        commitHookEffectListUnmount(4, tag, arg1);
      }
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 12:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 13:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 14:
    {
      tmp44 = closure_149;
      if (!tmp44) {
        commitHookEffectListUnmount(2, tag, arg1);
      }
      tmp49 = closure_149;
      if (!tmp49) {
        commitHookEffectListUnmount(4, tag, arg1);
      }
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 15:
    {
      tmp44 = closure_149;
      if (!tmp44) {
        commitHookEffectListUnmount(2, tag, arg1);
      }
      tmp49 = closure_149;
      if (!tmp49) {
        commitHookEffectListUnmount(4, tag, arg1);
      }
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 16:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 17:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 18:
    {
      if (null !== _null7) {
        shim$1();
      }
      break;
    }
    case 19:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 20:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 21:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 22:
    {
      if (tag.mode & 1) {
        const tmp13 = closure_149 || null !== tag.memoizedState;
        recursivelyTraverseDeletionEffects(arg0, arg1, tag);
        closure_149 = tmp14;
      } else {
        recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      }
      break;
    }
    case 23:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 24:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 25:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
    case 26:
    {
      tmp69 = closure_149;
      if (!tmp69) {
        safelyDetachRef(tag, arg1);
      }
      _null7 = null;
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      if (null !== _null7) {
        tmp116 = closure_153;
        if (tmp116) {
          try {
            recursivelyUncacheFiberNode(tag.stateNode);
            UIManager2 = get_BatchedBridge.UIManager;
            items = [];
            items1 = [];
            items2 = [];
            items3 = [];
            items4 = [0];
            UIManager2.manageChildren(_null7.containerTag, items, items1, items2, items3, items4);
          } catch (tmp107) {
            captureCommitPhaseError(tag, arg1, tmp107);
          }
        } else {
          try {
            stateNode2 = tag.stateNode;
            recursivelyUncacheFiberNode(stateNode2);
            _children = _null7._children;
            index = _children.indexOf(stateNode2);
            _children.splice(index, 1);
            UIManager = get_BatchedBridge.UIManager;
            items5 = [index];
            items6 = [];
            items7 = [];
            items8 = [];
            items9 = [];
            UIManager.manageChildren(_null7._nativeTag, items6, items7, items8, items9, items5);
          } catch (tmp94) {
            captureCommitPhaseError(tag, arg1, tmp94);
          }
        }
      }
      break;
    }
    case 27:
    {
      tmp69 = closure_149;
      if (!tmp69) {
        safelyDetachRef(tag, arg1);
      }
      _null7 = null;
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      if (null !== _null7) {
        tmp116 = closure_153;
        if (tmp116) {
          try {
            recursivelyUncacheFiberNode(tag.stateNode);
            UIManager2 = get_BatchedBridge.UIManager;
            items = [];
            items1 = [];
            items2 = [];
            items3 = [];
            items4 = [0];
            UIManager2.manageChildren(_null7.containerTag, items, items1, items2, items3, items4);
          } catch (tmp107) {
            captureCommitPhaseError(tag, arg1, tmp107);
          }
        } else {
          try {
            stateNode2 = tag.stateNode;
            recursivelyUncacheFiberNode(stateNode2);
            _children = _null7._children;
            index = _children.indexOf(stateNode2);
            _children.splice(index, 1);
            UIManager = get_BatchedBridge.UIManager;
            items5 = [index];
            items6 = [];
            items7 = [];
            items8 = [];
            items9 = [];
            UIManager.manageChildren(_null7._nativeTag, items6, items7, items8, items9, items5);
          } catch (tmp94) {
            captureCommitPhaseError(tag, arg1, tmp94);
          }
        }
      }
      break;
    }
    default:
    {
      recursivelyTraverseDeletionEffects(arg0, arg1, tag);
      break;
    }
  }
}
function getRetryCache(handler) {
  const tag = handler.tag;
  if (13 !== tag) {
    if (19 !== tag) {
      if (22 === tag) {
        const stateNode = handler.stateNode;
        let _retryCache = stateNode._retryCache;
        if (null === _retryCache) {
          const prototype = closure_150.prototype;
          const self = this;
          const self2 = this;
          const tmp4 = new closure_150();
          stateNode._retryCache = tmp4;
          _retryCache = tmp4;
        }
        return _retryCache;
      } else {
        const _Error = Error;
        throw Error("Unexpected Suspense handler tag (" + handler.tag + "). This is a bug in React.");
      }
    }
  }
  let stateNode2 = handler.stateNode;
  if (null === stateNode2) {
    const prototype2 = closure_150.prototype;
    const self3 = this;
    const self4 = this;
    const tmp7 = new closure_150();
    handler.stateNode = tmp7;
    stateNode2 = tmp7;
  }
  return stateNode2;
}
function attachSuspenseRetryListeners(arg0, arr) {
  let closure_0 = arg0;
  const set = getRetryCache(arg0);
  const item = arr.forEach((promise) => {
    const bindResult = resolveRetryWakeable.bind(null, closure_0, promise);
    if (!set.has(promise)) {
      set.add(promise);
      promise.then(bindResult, bindResult);
    }
  });
}
function recursivelyTraverseMutationEffects(arg0, deletions) {
  let c152;
  deletions = deletions.deletions;
  if (null !== deletions) {
    let num = 0;
    if (0 < deletions.length) {
      while (true) {
        let containerInfo;
        let tmp = deletions[num];
        let _return = deletions;
        if (null !== deletions) {
          let tag = _return.tag;
          while (27 !== tag) {
            if (5 === tag) {
              break;
            } else {
              if (3 !== tag) {
                if (4 !== tag) {
                  _return = _return.return;
                }
                continue;
              }
              containerInfo = _return.stateNode.containerInfo;
              c153 = true;
            }
          }
          containerInfo = _return.stateNode;
          c153 = false;
        }
        if (null === containerInfo) {
          break;
        } else {
          let tmp6 = commitDeletionEffectsOnFiber(arg0, deletions, tmp);
          containerInfo = null;
          c153 = false;
          let alternate = tmp.alternate;
          if (null !== alternate) {
            alternate.return = null;
          }
          tmp.return = null;
          num = num + 1;
        }
      }
      const _Error = Error;
      throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
    }
  }
  if (deletions.subtreeFlags & 13878) {
    let sibling = deletions.child;
    if (null !== sibling) {
      do {
        let tmp8 = commitMutationEffectsOnFiber(sibling, arg0);
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function commitMutationEffectsOnFiber(tag, arg1) {
  let UIManager4;
  let alternate;
  let flags;
  let items;
  let memoizedProps3;
  let memoizedProps4;
  let stateNode5;
  let tmp161;
  let tmp162;
  let tmp169;
  let tmp173;
  let tmp184;
  let tmp220;
  let viewConfig3;
  ({ alternate, flags } = tag);
  switch (tag.tag) {
    case 0:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp220 = flags & 4;
      if (tmp220) {
        commitHookEffectListUnmount(3, tag, tag.return);
        commitHookEffectListMount(3, tag);
        commitHookEffectListUnmount(5, tag, tag.return);
      }
      break;
    }
    case 1:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      if (flags & 512) {
        const tmp199 = closure_149 || null === alternate;
        if (!tmp199) {
          safelyDetachRef(alternate, alternate.return);
        }
      }
      if (flags & 64) {
        const tmp206 = closure_148;
        if (tmp206) {
          const updateQueue4 = tag.updateQueue;
          if (null !== updateQueue4) {
            const callbacks = tmp208.callbacks;
            if (null !== callbacks) {
              let combined;
              const shared = tmp208.shared;
              obj6 = updateQueue4.shared.hiddenCallbacks;
              if (null === updateQueue4.shared.hiddenCallbacks) {
                combined = callbacks;
              } else {
                combined = obj6.concat(tmp254);
              }
              shared.hiddenCallbacks = combined;
            }
          }
        }
      }
      break;
    }
    case 2:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 3:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 4:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 5:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp161 = flags & 512;
      if (tmp161) {
        tmp162 = closure_149 || null === alternate;
        if (!tmp162) {
          safelyDetachRef(alternate, alternate.return);
        }
      }
      tmp169 = flags & 4;
      if (tmp169) {
        if (null != tag.stateNode) {
          memoizedProps4 = tag.memoizedProps;
          if (null !== alternate) {
            memoizedProps3 = alternate.memoizedProps;
          } else {
            memoizedProps3 = memoizedProps4;
          }
          tmp173 = memoizedProps3;
          try {
            stateNode5 = tag.stateNode;
            viewConfig3 = stateNode5.viewConfig;
            let result = map1.set(stateNode5._nativeTag, memoizedProps4);
            tmp184 = diffProperties(null, tmp173, memoizedProps4, viewConfig3.validAttributes);
            if (null != tmp184) {
              UIManager4 = get_BatchedBridge.UIManager;
              UIManager4.updateView(stateNode5._nativeTag, viewConfig3.uiViewClassName, tmp184);
            }
          } catch (tmp188) {
            captureCommitPhaseError(tag, tag.return, tmp188);
          }
        }
      }
      break;
    }
    case 6:
    {
      let memoizedProps2;
      let stateNode4;
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      if (flags & 4) {
        if (null === tag.stateNode) {
          const _Error2 = Error;
          throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
        } else {
          ({ memoizedProps: memoizedProps2, stateNode: stateNode4 } = tag);
          try {
            const UIManager3 = get_BatchedBridge.UIManager;
            const obj2 = { text: memoizedProps2 };
            UIManager3.updateView(stateNode4, "RCTRawText", obj2);
          } catch (tmp149) {
            captureCommitPhaseError(tag, tag.return, tmp149);
          }
        }
      }
      break;
    }
    case 7:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 8:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 9:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 10:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 11:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp220 = flags & 4;
      if (tmp220) {
        commitHookEffectListUnmount(3, tag, tag.return);
        commitHookEffectListMount(3, tag);
        commitHookEffectListUnmount(5, tag, tag.return);
      }
      break;
    }
    case 12:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 13:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      if (tag.child.flags & 8192) {
        const tmp111 = null === tag.memoizedState || null !== alternate && null !== alternate.memoizedState;
        if (!tmp111) {
          let closure_176 = closure_60();
        }
      }
      if (flags & 4) {
        const updateQueue3 = tag.updateQueue;
        if (null !== updateQueue3) {
          tag.updateQueue = null;
          attachSuspenseRetryListeners(tag, tmp115);
        }
      }
      break;
    }
    case 14:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp220 = flags & 4;
      if (tmp220) {
        commitHookEffectListUnmount(3, tag, tag.return);
        commitHookEffectListMount(3, tag);
        commitHookEffectListUnmount(5, tag, tag.return);
      }
      break;
    }
    case 15:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp220 = flags & 4;
      if (tmp220) {
        commitHookEffectListUnmount(3, tag, tag.return);
        commitHookEffectListMount(3, tag);
        commitHookEffectListUnmount(5, tag, tag.return);
      }
      break;
    }
    case 16:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 17:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 18:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 19:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      if (flags & 4) {
        const updateQueue = tag.updateQueue;
        if (null !== updateQueue) {
          tag.updateQueue = null;
          attachSuspenseRetryListeners(tag, tmp9);
        }
      }
      break;
    }
    case 20:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 21:
    {
      break;
    }
    case 22:
    {
      let memoizedProps;
      let sibling;
      let stateNode3;
      if (tag.mode & 1) {
        const tmp23 = closure_148 || tmp13;
        closure_149 = tmp25 || null !== alternate && null !== alternate.memoizedState;
        const tmp26 = tmp25 || null !== alternate && null !== alternate.memoizedState;
        recursivelyTraverseMutationEffects(arg1, tag);
        closure_149 = tmp25;
        closure_148 = tmp24;
      } else {
        recursivelyTraverseMutationEffects(arg1, tag);
      }
      commitReconciliationEffects(tag);
      if (flags & 8192) {
        let tmp40;
        const stateNode = tag.stateNode;
        const _visibility = stateNode._visibility;
        if (null !== tag.memoizedState) {
          tmp40 = _visibility & -2;
        } else {
          tmp40 = _visibility | 1;
        }
        stateNode._visibility = tmp40;
        const tmp41 = null !== tag.memoizedState;
        if (tmp41) {
          const tmp43 = null === alternate || null !== alternate && null !== alternate.memoizedState || closure_148 || closure_149;
          if (!tmp43) {
            if (0 !== (tag.mode & 1)) {
              recursivelyTraverseDisappearLayoutEffects(tag);
            }
          }
        }
        let tmp48 = null;
        sibling = tag;
        while (5 !== sibling.tag) {
          if (6 === sibling.tag) {
            if (null === tmp48) {
              let tmp237 = sibling;
              try {
                let tmp57 = globalThis;
                let _Error = Error;
                let str2 = "Not yet implemented.";
                throw Error("Not yet implemented.");
              } catch (tmp58) {
                let tmp61 = captureCommitPhaseError(tmp237, tmp237.return, tmp58);
              }
            }
          } else {
            if (22 === sibling.tag) {
            }
            if (null !== sibling.child) {
              sibling.child.return = sibling;
              sibling = sibling.child;
              continue;
            }
            continue;
          }
          if (sibling !== tag) {
            if (null !== sibling.sibling) {
              if (tmp48 === sibling) {
                tmp48 = null;
              }
              ({ return: sibling.sibling.return, sibling } = sibling);
              continue;
            } else {
              while (null !== sibling.return) {
                if (sibling.return === tag) {
                  break;
                } else {
                  if (tmp48 === sibling) {
                    tmp48 = null;
                  }
                  let _return = sibling.return;
                  sibling = _return;
                  break;
                }
              }
            }
          }
        }
        if (null === tmp48) {
          tmp48 = sibling;
          try {
            const stateNode2 = tmp239.stateNode;
            const tmp64 = null !== tag.memoizedState;
            if (tmp64) {
              const viewConfig2 = stateNode2.viewConfig;
              const obj3 = { style: obj4 };
              const UIManager2 = get_BatchedBridge.UIManager;
              obj4 = { display: "none" };
              UIManager2.updateView(stateNode2._nativeTag, viewConfig2.uiViewClassName, diffProperties(null, closure_51, obj3, viewConfig2.validAttributes));
            } else {
              ({ stateNode: stateNode3, memoizedProps } = sibling);
              const viewConfig = stateNode3.viewConfig;
              const obj = { style: items };
              items = [memoizedProps.style, ];
              obj5 = { display: "none" };
              items[1] = obj5;
              const UIManager = get_BatchedBridge.UIManager;
              UIManager.updateView(stateNode3._nativeTag, viewConfig.uiViewClassName, diffProperties(null, assign({}, memoizedProps, obj), memoizedProps, viewConfig.validAttributes));
            }
          } catch (tmp80) {
            captureCommitPhaseError(sibling, sibling.return, tmp80);
          }
        }
      }
      if (flags & 4) {
        const updateQueue2 = tag.updateQueue;
        if (null !== updateQueue2) {
          const retryQueue = tmp98.retryQueue;
          if (null !== retryQueue) {
            updateQueue2.retryQueue = null;
            attachSuspenseRetryListeners(tag, tmp241);
          }
        }
      }
      break;
    }
    case 23:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 24:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 25:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 26:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp161 = flags & 512;
      if (tmp161) {
        tmp162 = closure_149 || null === alternate;
        if (!tmp162) {
          safelyDetachRef(alternate, alternate.return);
        }
      }
      tmp169 = flags & 4;
      if (tmp169) {
        if (null != tag.stateNode) {
          memoizedProps4 = tag.memoizedProps;
          if (null !== alternate) {
            memoizedProps3 = alternate.memoizedProps;
          } else {
            memoizedProps3 = memoizedProps4;
          }
          tmp173 = memoizedProps3;
          try {
            stateNode5 = tag.stateNode;
            viewConfig3 = stateNode5.viewConfig;
            let result = map1.set(stateNode5._nativeTag, memoizedProps4);
            tmp184 = diffProperties(null, tmp173, memoizedProps4, viewConfig3.validAttributes);
            if (null != tmp184) {
              UIManager4 = get_BatchedBridge.UIManager;
              UIManager4.updateView(stateNode5._nativeTag, viewConfig3.uiViewClassName, tmp184);
            }
          } catch (tmp188) {
            captureCommitPhaseError(tag, tag.return, tmp188);
          }
        }
      }
      break;
    }
    case 27:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      tmp161 = flags & 512;
      if (tmp161) {
        tmp162 = closure_149 || null === alternate;
        if (!tmp162) {
          safelyDetachRef(alternate, alternate.return);
        }
      }
      tmp169 = flags & 4;
      if (tmp169) {
        if (null != tag.stateNode) {
          memoizedProps4 = tag.memoizedProps;
          if (null !== alternate) {
            memoizedProps3 = alternate.memoizedProps;
          } else {
            memoizedProps3 = memoizedProps4;
          }
          tmp173 = memoizedProps3;
          try {
            stateNode5 = tag.stateNode;
            viewConfig3 = stateNode5.viewConfig;
            let result = map1.set(stateNode5._nativeTag, memoizedProps4);
            tmp184 = diffProperties(null, tmp173, memoizedProps4, viewConfig3.validAttributes);
            if (null != tmp184) {
              UIManager4 = get_BatchedBridge.UIManager;
              UIManager4.updateView(stateNode5._nativeTag, viewConfig3.uiViewClassName, tmp184);
            }
          } catch (tmp188) {
            captureCommitPhaseError(tag, tag.return, tmp188);
          }
        }
      }
      break;
    }
    case 28:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 29:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
    case 30:
    {
      break;
    }
    default:
    {
      recursivelyTraverseMutationEffects(arg1, tag);
      commitReconciliationEffects(tag);
      break;
    }
  }
}
function commitReconciliationEffects(flags) {
  flags = flags.flags;
  if (flags & 2) {
    try {
      const _return = flags.return;
      let tmp3 = _return;
      if (null !== _return) {
        while (!isHostParent(tmp3)) {
          let _return2 = tmp3.return;
          tmp3 = _return2;
        }
      }
      if (null == tmp) {
        const _Error2 = Error;
        throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
      } else {
        const tag = tmp.tag;
        if (27 !== tag) {
          if (5 !== tag) {
            if (3 !== tag) {
              if (4 !== tag) {
                const _Error = Error;
                throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
              }
            }
            insertOrAppendPlacementNodeIntoContainer(flags, getHostSibling(flags), tmp.stateNode.containerInfo);
          }
          flags.flags = flags.flags & -3;
        }
        const stateNode = tmp.stateNode;
        if (tmp.flags & 32) {
          tmp.flags = tmp.flags & -33;
        }
        insertOrAppendPlacementNode(flags, getHostSibling(flags), stateNode);
      }
    } catch (tmp22) {
      captureCommitPhaseError(flags, flags.return, tmp22);
    }
  }
  if (flags & 4096) {
    flags.flags = flags.flags & -4097;
  }
}
function recursivelyTraverseLayoutEffects(arg0, subtreeFlags) {
  if (subtreeFlags.subtreeFlags & 8772) {
    let sibling = subtreeFlags.child;
    if (null !== sibling) {
      do {
        let tmp3 = commitLayoutEffectOnFiber(arg0, sibling.alternate, sibling);
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function recursivelyTraverseDisappearLayoutEffects(child) {
  child = child.child;
  if (null !== child) {
    const tag = child.tag;
  }
}
function recursivelyTraverseReappearLayoutEffects(arg0, subtreeFlags, arg2) {
  let length;
  let sum;
  const sibling = subtreeFlags.child;
  if (null !== sibling) {
    switch (sibling.tag) {
      case 0:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        commitHookEffectListMount(4, sibling);
        let siblingValue = sibling.sibling;
        break;
      }
      case 1:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        const stateNode = sibling.stateNode;
        const obj = stateNode;
        if ("function" === typeof stateNode.componentDidMount) {
          try {
            obj.componentDidMount();
          } catch (tmp27) {
            captureCommitPhaseError(sibling, sibling.return, tmp27);
          }
        }
        const updateQueue = sibling.updateQueue;
        if (null !== updateQueue) {
          const stateNode2 = tmp31.stateNode;
          try {
            if (null !== updateQueue.shared.hiddenCallbacks) {
              updateQueue.shared.hiddenCallbacks = null;
              let num3 = 0;
              if (0 < updateQueue.shared.hiddenCallbacks.length) {
                do {
                  let tmp41 = callCallback(arr[num3], stateNode2);
                  sum = num3 + 1;
                  num3 = sum;
                  length = arr.length;
                } while (sum < length);
              }
            }
          } catch (tmp43) {
            captureCommitPhaseError(sibling, sibling.return, tmp43);
          }
        }
        const tmp47 = arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772) && tmp3 & 64;
        if (tmp47) {
          commitClassCallbacks(sibling);
        }
        safelyAttachRef(sibling, sibling.return);
        break;
      }
      case 2:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 3:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 4:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 5:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        safelyAttachRef(sibling, sibling.return);
        break;
      }
      case 6:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 7:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 8:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 9:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 10:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 11:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        commitHookEffectListMount(4, sibling);
        let siblingValue = sibling.sibling;
        break;
      }
      case 12:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 13:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 14:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 15:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        commitHookEffectListMount(4, sibling);
        let siblingValue = sibling.sibling;
        break;
      }
      case 16:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 17:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 18:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 19:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 20:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 21:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 22:
      {
        if (null === sibling.memoizedState) {
          recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        }
        safelyAttachRef(sibling, sibling.return);
        break;
      }
      case 23:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 24:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 25:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 26:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        safelyAttachRef(sibling, sibling.return);
        break;
      }
      case 27:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        safelyAttachRef(sibling, sibling.return);
        break;
      }
      case 28:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 29:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
      case 30:
      {
        break;
      }
      default:
      {
        recursivelyTraverseReappearLayoutEffects(arg0, sibling, arg2 && 0 !== (subtreeFlags.subtreeFlags & 8772));
        break;
      }
    }
  }
}
function commitOffscreenPassiveMountEffects(memoizedState, memoizedState2) {
  let pool = null;
  const tmp = null !== memoizedState && null !== memoizedState.memoizedState && null !== memoizedState.memoizedState.cachePool;
  if (tmp) {
    pool = memoizedState.memoizedState.cachePool.pool;
  }
  let pool1 = null;
  const tmp3 = null !== memoizedState2.memoizedState && null !== memoizedState2.memoizedState.cachePool;
  if (tmp3) {
    pool1 = memoizedState2.memoizedState.cachePool.pool;
  }
  if (pool1 !== pool) {
    if (null != pool1) {
      pool1.refCount = pool1.refCount + 1;
    }
    if (null != pool) {
      releaseCache(pool);
    }
  }
}
function commitCachePassiveMountEffect(arg0, alternate) {
  let cache1 = null;
  if (null !== alternate.alternate) {
    cache1 = alternate.alternate.memoizedState.cache;
  }
  const cache = alternate.memoizedState.cache;
  if (cache !== cache1) {
    cache.refCount = cache.refCount + 1;
    if (null != cache1) {
      releaseCache(cache1);
    }
  }
}
function recursivelyTraversePassiveMountEffects(arg0, subtreeFlags, arg2, arg3) {
  if (subtreeFlags.subtreeFlags & 10256) {
    let sibling = subtreeFlags.child;
    if (null !== sibling) {
      do {
        let tmp7 = commitPassiveMountOnFiber(arg0, sibling, arg2, arg3);
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function commitPassiveMountOnFiber(arg0, flags, arg2, arg3) {
  let tmp103;
  flags = flags.flags;
  switch (flags.tag) {
    case 0:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      tmp103 = flags & 2048;
      if (tmp103) {
        commitHookEffectListMount(9, flags);
      }
      break;
    }
    case 1:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 2:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 3:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      if (flags & 2048) {
        let cache1 = null;
        if (null !== flags.alternate) {
          cache1 = flags.alternate.memoizedState.cache;
        }
        const cache = flags.memoizedState.cache;
        if (cache !== cache1) {
          cache.refCount = cache.refCount + 1;
          if (null != cache1) {
            releaseCache(cache1);
          }
        }
      }
      break;
    }
    case 4:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 5:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 6:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 7:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 8:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 9:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 10:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 11:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      tmp103 = flags & 2048;
      if (tmp103) {
        commitHookEffectListMount(9, flags);
      }
      break;
    }
    case 12:
    {
      let id;
      let onPostCommit;
      const tmp55 = flags & 2048;
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      if (tmp55) {
        const stateNode2 = flags.stateNode;
        try {
          const memoizedProps = flags.memoizedProps;
          ({ id, onPostCommit } = memoizedProps);
          if ("function" === typeof onPostCommit) {
            let str2 = "update";
            const tmp67 = id;
            if (null === flags.alternate) {
              str2 = "mount";
            }
            tmp65(tmp67, str2, stateNode2.passiveEffectDuration, -0);
          }
        } catch (tmp74) {
          captureCommitPhaseError(flags, flags.return, tmp74);
        }
      }
      break;
    }
    case 13:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 14:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 15:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      tmp103 = flags & 2048;
      if (tmp103) {
        commitHookEffectListMount(9, flags);
      }
      break;
    }
    case 16:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 17:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 18:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 19:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 20:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 21:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
    case 22:
    {
      let alternate2;
      let stateNode;
      ({ stateNode, alternate: alternate2 } = flags);
      if (null !== flags.memoizedState) {
        if (stateNode._visibility & 2) {
          recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
        } else if (flags.mode & 1) {
          recursivelyTraverseAtomicPassiveEffects(arg0, flags);
        } else {
          stateNode._visibility = stateNode._visibility | 2;
          recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
        }
      } else if (stateNode._visibility & 2) {
        recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      } else {
        stateNode._visibility = stateNode._visibility | 2;
        recursivelyTraverseReconnectPassiveEffects(arg0, flags, arg2, arg3, 0 !== (flags.subtreeFlags & 10256));
      }
      if (flags & 2048) {
        commitOffscreenPassiveMountEffects(alternate2, flags);
      }
      break;
    }
    case 23:
    {
      break;
    }
    case 24:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      if (flags & 2048) {
        const alternate = flags.alternate;
        commitCachePassiveMountEffect(undefined, flags);
      }
      break;
    }
    default:
    {
      recursivelyTraversePassiveMountEffects(arg0, flags, arg2, arg3);
      break;
    }
  }
}
function recursivelyTraverseReconnectPassiveEffects(arg0, subtreeFlags, arg2, arg3, arg4) {
  let flags;
  let tag;
  let tmp2;
  let sibling = subtreeFlags.child;
  if (null !== sibling) {
    while (true) {
      ({ flags, tag } = sibling);
      let tmp3 = sibling;
      if (0 !== tag) {
        if (11 !== tag) {
          let tmp12;
          if (15 !== tag) {
            tmp12 = tmp2;
            if (23 !== tag) {
              if (22 === tag) {
                let stateNode = sibling.stateNode;
                if (null !== sibling.memoizedState) {
                  if (stateNode._visibility & 2) {
                    let tmp45 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
                  } else if (sibling.mode & 1) {
                    let tmp38 = recursivelyTraverseAtomicPassiveEffects(arg0, sibling);
                  } else {
                    stateNode._visibility = stateNode._visibility | 2;
                    let tmp36 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
                  }
                } else {
                  stateNode._visibility = stateNode._visibility | 2;
                  let tmp29 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
                }
                let tmp46 = tmp && flags & 2048;
                tmp12 = stateNode;
                if (tmp46) {
                  let tmp48 = commitOffscreenPassiveMountEffects(sibling.alternate, sibling);
                  tmp12 = stateNode;
                }
              } else if (24 === tag) {
                let tmp19 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
                let tmp20 = tmp && flags & 2048;
                tmp12 = tmp2;
                if (tmp20) {
                  let alternate = sibling.alternate;
                  let tmp22 = commitCachePassiveMountEffect(undefined, sibling);
                  tmp12 = tmp2;
                }
              } else {
                let tmp11 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
                tmp12 = tmp2;
              }
            }
          }
          sibling = sibling.sibling;
          tmp2 = tmp12;
          if (null === sibling) {
            break;
          }
        }
      }
      let tmp55 = recursivelyTraverseReconnectPassiveEffects(arg0, tmp3, arg2, arg3, tmp);
      let tmp57 = commitHookEffectListMount(8, sibling);
      tmp12 = tmp2;
    }
  }
}
function recursivelyTraverseAtomicPassiveEffects(arg0, subtreeFlags) {
  let flags;
  let tag;
  if (subtreeFlags.subtreeFlags & 10256) {
    let sibling = subtreeFlags.child;
    if (null !== sibling) {
      do {
        ({ flags, tag } = sibling);
        if (22 === tag) {
          let tmp10 = recursivelyTraverseAtomicPassiveEffects(arg0, sibling);
          if (flags & 2048) {
            let tmp12 = commitOffscreenPassiveMountEffects(sibling.alternate, sibling);
          }
        } else if (24 === tag) {
          let tmp6 = recursivelyTraverseAtomicPassiveEffects(arg0, sibling);
          if (flags & 2048) {
            let alternate = sibling.alternate;
            let tmp8 = commitCachePassiveMountEffect(undefined, sibling);
          }
        } else {
          let tmp4 = recursivelyTraverseAtomicPassiveEffects(arg0, sibling);
        }
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function recursivelyAccumulateSuspenseyCommit(subtreeFlags) {
  if (subtreeFlags.subtreeFlags & c154) {
    let sibling = subtreeFlags.child;
    if (null !== sibling) {
      do {
        let tmp3 = accumulateSuspenseyCommitOnFiber(sibling);
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function accumulateSuspenseyCommitOnFiber(tag) {
  tag = tag.tag;
  if (26 === tag) {
    recursivelyAccumulateSuspenseyCommit(tag);
    const tmp16 = tag.flags & closure_154 && null !== tag.memoizedState;
    if (tmp16) {
      shim();
    }
  } else if (5 === tag) {
    recursivelyAccumulateSuspenseyCommit(tag);
  } else {
    if (3 !== tag) {
      if (4 !== tag) {
        if (22 === tag) {
          if (null === tag.memoizedState) {
            const alternate = tag.alternate;
            if (null !== alternate) {
              if (null !== alternate.memoizedState) {
                closure_154 = 16777216;
                recursivelyAccumulateSuspenseyCommit(tag);
              }
            }
            recursivelyAccumulateSuspenseyCommit(tag);
          }
        } else {
          recursivelyAccumulateSuspenseyCommit(tag);
        }
      }
    }
    recursivelyAccumulateSuspenseyCommit(tag);
  }
}
function detachAlternateSiblings(alternate) {
  alternate = alternate.alternate;
  if (null !== alternate) {
    let sibling = alternate.child;
    if (null !== sibling) {
      alternate.child = null;
      do {
        sibling.sibling = null;
        sibling = sibling.sibling;
      } while (null !== tmp);
    }
  }
}
function recursivelyTraversePassiveUnmountEffects(deletions) {
  let length;
  deletions = deletions.deletions;
  if (0 !== (deletions.flags & 16)) {
    if (null !== deletions) {
      let num = 0;
      if (0 < deletions.length) {
        do {
          let tmp2 = deletions[num];
          let closure_151 = tmp2;
          let tmp4 = commitPassiveUnmountEffectsInsideOfDeletedTree_begin(tmp2, deletions);
          num = num + 1;
          length = deletions.length;
        } while (num < length);
      }
    }
    detachAlternateSiblings(deletions);
  }
  if (deletions.subtreeFlags & 10256) {
    let sibling = deletions.child;
    if (null !== sibling) {
      do {
        let tmp9 = commitPassiveUnmountOnFiber(sibling);
        sibling = sibling.sibling;
      } while (null !== sibling);
    }
  }
}
function commitPassiveUnmountOnFiber(tag) {
  tag = tag.tag;
  if (0 !== tag) {
    if (11 !== tag) {
      if (15 !== tag) {
        if (3 === tag) {
          recursivelyTraversePassiveUnmountEffects(tag);
        } else if (12 === tag) {
          recursivelyTraversePassiveUnmountEffects(tag);
        } else if (22 === tag) {
          const stateNode = tag.stateNode;
          if (null !== tag.memoizedState) {
            if (stateNode._visibility & 2) {
              stateNode._visibility = stateNode._visibility & -3;
              recursivelyTraverseDisconnectPassiveEffects(tag);
            }
          }
          recursivelyTraversePassiveUnmountEffects(tag);
        } else {
          recursivelyTraversePassiveUnmountEffects(tag);
        }
      }
    }
  }
  recursivelyTraversePassiveUnmountEffects(tag);
  if (tag.flags & 2048) {
    commitHookEffectListUnmount(9, tag, tag.return);
  }
}
function recursivelyTraverseDisconnectPassiveEffects(deletions) {
  let length;
  let tmp;
  deletions = deletions.deletions;
  if (0 !== (deletions.flags & 16)) {
    let num;
    if (null !== deletions) {
      let num2 = 0;
      num = 0;
      if (0 < deletions.length) {
        do {
          let tmp3 = deletions[num2];
          let closure_151 = tmp3;
          let tmp5 = commitPassiveUnmountEffectsInsideOfDeletedTree_begin(tmp3, deletions);
          num2 = num2 + 1;
          num = num2;
          length = deletions.length;
        } while (num2 < length);
      }
    }
    detachAlternateSiblings(deletions);
    tmp = num;
  }
  let sibling = deletions.child;
  if (null !== sibling) {
    while (true) {
      let tag = sibling.tag;
      if (0 !== tag) {
        if (11 !== tag) {
          let tmp12;
          if (15 !== tag) {
            if (22 === tag) {
              let stateNode = sibling.stateNode;
              tmp12 = stateNode;
              if (stateNode._visibility & 2) {
                stateNode._visibility = stateNode._visibility & -3;
                let tmp14 = recursivelyTraverseDisconnectPassiveEffects(sibling);
                tmp12 = stateNode;
              }
            } else {
              let tmp11 = recursivelyTraverseDisconnectPassiveEffects(sibling);
              tmp12 = tmp;
            }
          }
          sibling = sibling.sibling;
          tmp = tmp12;
          if (null === sibling) {
            break;
          }
        }
      }
      let tmp16 = commitHookEffectListUnmount(8, sibling, sibling.return);
      let tmp18 = recursivelyTraverseDisconnectPassiveEffects(sibling);
      tmp12 = tmp;
    }
  }
}
function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(arg0, arg1) {
  let _return;
  let c151;
  let sibling;
  let tmp;
  let tmp2;
  if (null !== _null6) {
    while (true) {
      let tmp3 = _null6;
      let tag = _null6.tag;
      if (0 !== tag) {
        if (11 !== tag) {
          let tmp11;
          let tmp12;
          if (15 !== tag) {
            if (23 !== tag) {
              if (22 !== tag) {
                if (24 === tag) {
                  let tmp7 = releaseCache(tmp3.memoizedState.cache);
                }
              }
            }
            if (null !== tmp3.memoizedState) {
              if (null !== tmp3.memoizedState.cachePool) {
                let pool = tmp3.memoizedState.cachePool.pool;
                if (null != pool) {
                  pool.refCount = pool.refCount + 1;
                }
              }
            }
          }
          let child = tmp3.child;
          if (null !== child) {
            child.return = tmp3;
            _null6 = child;
            tmp11 = tmp;
            tmp12 = tmp2;
          } else {
            tmp11 = tmp;
            tmp12 = tmp2;
            if (null !== _null6) {
              ({ sibling, return: _return } = _null6);
              let tmp15 = detachFiberAfterEffects(_null6);
              while (_null6 !== arg0) {
                if (null !== sibling) {
                  sibling.return = _return;
                  _null6 = sibling;
                  tmp11 = sibling;
                  tmp12 = _return;
                } else {
                  _null6 = _return;
                  tmp11 = sibling;
                  tmp12 = _return;
                }
                continue;
              }
              _null6 = null;
              tmp11 = sibling;
              tmp12 = _return;
            }
          }
          tmp = tmp11;
          tmp2 = tmp12;
          if (null === _null6) {
            break;
          }
        }
      }
      let tmp9 = commitHookEffectListUnmount(8, tmp3, arg1);
    }
  }
}
function requestUpdateLane(mode) {
  if (0 === (mode.mode & 1)) {
    return 2;
  } else {
    if (0 !== (c157 & 2)) {
      if (0 !== c160) {
        return c160 & -c160;
      }
    }
    if (null !== __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T) {
      let tmp6 = c105;
      if (0 === c105) {
        tmp6 = requestTransitionLane();
      }
      return tmp6;
    } else {
      let num2 = 32;
      if (0 !== c78) {
        num2 = c78;
      }
      return num2;
    }
  }
}
function requestDeferredLane() {
  let num;
  if (0 === num) {
    num = 536870912;
    if (0 === (c160 & 536870912)) {
      num = claimNextTransitionLane();
    }
  }
  const current = closure_140.current;
  if (null !== current) {
    current.flags = current.flags | 32;
  }
  return num;
}
function scheduleUpdateOnFiber(cancelPendingCommit, mode, arg2) {
  if (cancelPendingCommit !== c158) {
    markRootUpdated$1(cancelPendingCommit, arg2);
    if (0 === (c157 & 2)) {
      if (cancelPendingCommit === c158) {
        if (0 === (c157 & 2)) {
          closure_169 = closure_169 | arg2;
        }
        if (4 === c167) {
          markRootSuspended(cancelPendingCommit, c160, c171, false);
        }
      }
      ensureRootIsScheduled(cancelPendingCommit);
      const tmp21 = 2 === arg2 && 0 === c157 && 0 === (mode.mode & 1);
      if (tmp21) {
        let closure_177 = closure_60() + 500;
        flushSyncWorkAcrossRoots_impl(0, true);
      }
    }
  }
  prepareFreshStack(cancelPendingCommit, 0);
  markRootSuspended(cancelPendingCommit, c160, c171, false);
}
function performWorkOnRoot(expiredLanes, arg1, arg2) {
  let c174;
  if (0 !== (c157 & 6)) {
    const _Error3 = Error;
    throw Error("Should not already be working.");
  } else {
    let tmp4;
    const tmp = !arg2 && 0 === (arg1 & 124) && 0 === (arg1 & expiredLanes.expiredLanes) || checkIfRootIsPrerendering(expiredLanes, arg1);
    if (tmp) {
      tmp4 = renderRootConcurrent(expiredLanes, arg1);
    } else {
      tmp4 = renderRootSync(expiredLanes, arg1, true);
    }
    let tmp7 = arg1;
    let flag3 = tmp;
    const tmp8 = tmp7;
    while (0 !== tmp4) {
      let alternate = expiredLanes.current.alternate;
      if (flag3) {
        if (!isRenderConsistentWithExternalStores(alternate)) {
          tmp4 = renderRootSync(expiredLanes, tmp7, false);
          flag3 = false;
          continue;
        }
        continue;
      }
      let tmp13 = tmp7;
      let tmp14 = tmp4;
      if (0 !== expiredLanes.tag) {
        tmp13 = tmp7;
        tmp14 = tmp4;
        if (2 === tmp4) {
          let num7 = 0;
          if (!(expiredLanes.errorRecoveryDisabledLanes & tmp7)) {
            let tmp15 = expiredLanes.pendingLanes & -536870913;
            let tmp16 = tmp15;
            if (0 === tmp15) {
              let num6 = 0;
              if (tmp15 & 536870912) {
                num6 = 536870912;
              }
              tmp16 = num6;
            }
            num7 = tmp16;
          }
          tmp13 = tmp7;
          tmp14 = tmp4;
          if (0 !== num7) {
            let tmp71 = c173;
            let tmp73 = renderRootSync(expiredLanes, num7, false);
            let num8 = tmp73;
            if (2 !== tmp73) {
              let tmp17 = c165;
              if (tmp17) {
                expiredLanes.errorRecoveryDisabledLanes = expiredLanes.errorRecoveryDisabledLanes | tmp7;
                closure_169 = closure_169 | tmp7;
                num8 = 4;
              } else {
                let tmp18 = _null10;
                _null10 = tmp71;
                num8 = tmp73;
                if (null !== _null10) {
                  if (null === _null10) {
                    _null10 = tmp18;
                    num8 = tmp73;
                  } else {
                    push = _null10.push;
                    let applyResult = push.apply(_null10, tmp18);
                    num8 = tmp73;
                  }
                }
              }
            }
            tmp4 = num8;
            tmp7 = num7;
            flag3 = false;
            tmp13 = num7;
            tmp14 = num8;
          }
        }
      }
      if (1 === tmp14) {
        let tmp57 = prepareFreshStack(expiredLanes, 0);
        let flag5 = true;
        let tmp61 = markRootSuspended(expiredLanes, tmp13, 0, true);
      } else {
        if (0 !== tmp14) {
          if (1 !== tmp14) {
            if (4 === tmp14) {
              if ((tmp13 & 4194048) !== tmp13) {
                if ((tmp13 & 62914560) === tmp13) {
                  if (3 === tmp14) {
                    let sum = c176 + 300;
                    let diff = sum - closure_60();
                    if (10 < diff) {
                      let tmp53 = markRootSuspended(expiredLanes, tmp13, c171, !c163);
                      let flag4 = true;
                      if (0 === getNextLanes(expiredLanes, 0, true)) {
                        expiredLanes.timeoutHandle = setTimeout(commitRootWhenReady.bind(null, expiredLanes, alternate, _null10, c178, c175, tmp13, c171, closure_169, c172, c163, tmp14, 2, -0, 0), diff);
                      }
                    }
                  }
                }
                let tmp47 = commitRootWhenReady(expiredLanes, alternate, _null10, c178, c175, tmp13, c171, closure_169, c172);
              }
            } else if (6 !== tmp14) {
              if (2 === tmp14) {
                _null10 = null;
              } else if (3 !== tmp14) {
                if (5 !== tmp14) {
                  let tmp26 = globalThis;
                  let _Error = Error;
                  let str = "Unknown root exit status.";
                  throw Error("Unknown root exit status.");
                }
              }
            }
            let tmp32 = markRootSuspended(expiredLanes, tmp13, c171, !c163);
          }
        }
        let tmp55 = globalThis;
        let _Error2 = Error;
        let str2 = "Root did not complete. This is a bug in React.";
        throw Error("Root did not complete. This is a bug in React.");
      }
      let tmp68 = ensureRootIsScheduled(expiredLanes);
    }
    const tmp62 = c164 && !tmp;
    if (tmp62) {
      markRootSuspended(expiredLanes, tmp8, 0, false);
    }
  }
}
function commitRootWhenReady(arg0, subtreeFlags, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
  arg0.timeoutHandle = -1;
  subtreeFlags = subtreeFlags.subtreeFlags;
  const tmp = subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408);
  if (tmp) {
    accumulateSuspenseyCommitOnFiber(subtreeFlags);
  }
  commitRoot(arg0, subtreeFlags, arg5, arg2, arg3, undefined, arg6, arg7, arg8);
}
function isRenderConsistentWithExternalStores(arg0) {
  let getSnapshot;
  let sibling;
  let value;
  sibling = arg0;
  while (true) {
    let tag = sibling.tag;
    let tmp = tag;
    if (0 !== tag) {
      let child = sibling.child;
      if (sibling.subtreeFlags & 16384) {
        if (null !== child) {
          child.return = sibling;
          sibling = child;
          continue;
        }
      }
      if (sibling === arg0) {
        let flag2 = true;
        return true;
      } else {
        let tmp19 = sibling;
        let tmp20 = sibling;
        if (null === sibling.sibling) {
          while (null !== tmp19.return) {
            if (tmp19.return === arg0) {
              break;
            } else {
              let _return = tmp19.return;
              tmp19 = _return;
              tmp20 = _return;
              continue;
            }
          }
          let flag = true;
          return true;
        }
        ({ return: tmp20.sibling.return, sibling } = tmp20);
        continue;
      }
    }
    if (sibling.flags & 16384) {
      let updateQueue = sibling.updateQueue;
      if (null !== updateQueue) {
        let stores = tmp5.stores;
        let arr = stores;
        if (null !== stores) {
          let num = 0;
          if (0 < arr.length) {
            let tmp10 = arr[num];
            ({ getSnapshot, value } = tmp10);
            while (true) {
              try {
                if (!is(getSnapshot(), value)) {
                  break;
                } else {
                  let sum = num + 1;
                  num = sum;
                  continue;
                }
              } catch (err) {
                let flag3 = false;
                return false;
              }
            }
          }
        }
      }
    }
  }
  return false;
}
function markRootSuspended(suspendedLanes, arg1, arg2, arg3) {
  suspendedLanes.suspendedLanes = suspendedLanes.suspendedLanes | arg1 & ~c170 & ~c169;
  suspendedLanes.pingedLanes = suspendedLanes.pingedLanes & ~arg1 & ~c170 & ~c169;
  const tmp2 = arg3;
  if (tmp2) {
    suspendedLanes.warmLanes = suspendedLanes.warmLanes | arg1 & ~c170 & ~c169;
  }
  let tmp4 = tmp;
  if (0 < (arg1 & ~c170 & ~c169)) {
    do {
      let diff = 31 - clz32Fallback(tmp4);
      tmp3[diff] = -1;
      tmp4 = tmp4 & ~1 << diff;
    } while (0 < tmp4);
  }
  if (0 !== arg2) {
    markSpawnedDeferredLane(suspendedLanes, arg2, arg1 & ~c170 & ~c169);
  }
}
function resetWorkInProgressStack() {
  let c159;
  if (null !== _null9) {
    let _return;
    if (0 === c161) {
      _return = _null9.return;
    } else {
      c91 = null;
      c92 = null;
      resetHooksOnUnwind(_null9);
      c136 = null;
      c137 = 0;
      _return = _null9;
    }
    if (null !== _return) {
      do {
        let tmp7 = unwindInterruptedWork(_return.alternate, _return);
        _return = _return.return;
      } while (null !== _return);
    }
    _null9 = null;
  }
}
function prepareFreshStack(timeoutHandle, arg1) {
  timeoutHandle = timeoutHandle.timeoutHandle;
  if (-1 !== timeoutHandle) {
    timeoutHandle.timeoutHandle = -1;
    clearTimeout(timeoutHandle);
  }
  const cancelPendingCommit = timeoutHandle.cancelPendingCommit;
  if (null !== cancelPendingCommit) {
    timeoutHandle.cancelPendingCommit = null;
    cancelPendingCommit();
  }
  resetWorkInProgressStack();
  let closure_158 = timeoutHandle;
  const tmp5 = createWorkInProgress(timeoutHandle.current, null);
  let closure_159 = tmp5;
  let closure_160 = arg1;
  c161 = 0;
  let c162 = null;
  c163 = false;
  let closure_164 = checkIfRootIsPrerendering(timeoutHandle, arg1);
  c165 = false;
  c167 = 0;
  c168 = 0;
  c169 = 0;
  c170 = 0;
  c171 = 0;
  c172 = 0;
  c173 = null;
  let c174 = null;
  c175 = false;
  let tmp6 = arg1;
  if (0 !== (arg1 & 8)) {
    tmp6 = arg1 | arg1 & 32;
  }
  const entangledLanes = timeoutHandle.entangledLanes;
  let tmp7 = tmp6;
  if (0 !== entangledLanes) {
    let tmp9 = entangledLanes & tmp6;
    let tmp10 = tmp6;
    tmp7 = tmp6;
    if (0 < tmp9) {
      do {
        let diff = 31 - clz32Fallback(tmp9);
        tmp10 = tmp10 | tmp8[diff];
        tmp9 = tmp9 & ~1 << diff;
        tmp7 = tmp10;
      } while (0 < tmp9);
    }
  }
  let closure_166 = tmp7;
  finishQueueingConcurrentUpdates();
  return tmp5;
}
function handleThrow(current, arg1) {
  let promise = arg1;
  let c123 = null;
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = H;
  if (arg1 !== closure_110) {
    if (promise !== closure_112) {
      if (promise === closure_111) {
        promise = getSuspendedThenable();
        c161 = 4;
      } else {
        let num = 8;
        if (promise !== closure_145) {
          let num3 = 1;
          if (null !== promise) {
            num3 = 1;
            if ("object" === typeof promise) {
              num3 = 1;
              if ("function" === typeof promise.then) {
                num3 = 6;
              }
            }
          }
          num = num3;
        }
        c161 = num;
      }
    }
    if (null === c159) {
      c167 = 1;
      logUncaughtError(current, createCapturedValueAtFiber(promise, current.current));
    }
  }
  promise = getSuspendedThenable();
  c161 = 3;
}
function pushDispatcher() {
  const H = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H;
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = H;
  return H;
}
function pushAsyncDispatcher() {
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = A;
  return __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A;
}
function renderDidSuspendDelayIfPossible() {
  c167 = 4;
  let tmp = c163;
  if (!tmp) {
    tmp = (c160 & 4194048) !== c160 && null !== closure_140.current;
    const tmp4 = (c160 & 4194048) !== c160 && null !== closure_140.current;
  }
  if (!tmp) {
    c164 = true;
  }
  const tmp7 = 0 === (c168 & 134217727) && 0 === (c169 & 134217727) || null === c158;
  if (!tmp7) {
    markRootSuspended(c158, c160, c171, false);
  }
}
function renderRootSync(shellSuspendCounter, arg1, arg2) {
  closure_157 = closure_157 | 2;
  const tmp3 = pushDispatcher();
  const tmp2 = closure_157;
  const tmp4 = pushAsyncDispatcher();
  if (c158 !== shellSuspendCounter) {
    c178 = null;
    prepareFreshStack(shellSuspendCounter, arg1);
  }
  let flag = false;
  try {
    if (0 !== c161) {
      let num4;
      if (null !== c159) {
        if (8 === c161) {
          resetWorkInProgressStack();
          num4 = 6;
        } else {
          let c162;
          if (3 !== c161) {
            if (2 !== c161) {
              if (9 !== c161) {
                if (6 !== c161) {
                  c161 = 0;
                  c162 = null;
                  throwAndUnwindWorkLoop(shellSuspendCounter, c159, c162, c161);
                }
              }
            }
          }
          if (null === closure_140.current) {
            flag = true;
          }
          c161 = 0;
          c162 = null;
          throwAndUnwindWorkLoop(shellSuspendCounter, c159, c162, c161);
          const tmp26 = arg2;
          if (tmp26) {
            const tmp27 = c164;
            if (tmp27) {
              num4 = 0;
            }
          }
        }
      }
      const tmp32 = flag;
      if (tmp32) {
        shellSuspendCounter.shellSuspendCounter = shellSuspendCounter.shellSuspendCounter + 1;
      }
      c91 = null;
      c92 = null;
      closure_157 = tmp2;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = tmp3;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = tmp4;
      if (null === c159) {
        c158 = null;
        c160 = 0;
        finishQueueingConcurrentUpdates();
      }
      return num4;
    }
    workLoopSync();
    num4 = c167;
  } catch (tmp44) {
    handleThrow(shellSuspendCounter, tmp44);
  }
}
function workLoopSync() {
  if (null !== c159) {
    do {
      let tmp3 = performUnitOfWork(c159);
    } while (null !== c159);
  }
}
function renderRootConcurrent(arg0, arg1) {
  let c159;
  let c162;
  let closure_0 = arg0;
  closure_157 = closure_157 | 2;
  let tmp = closure_157;
  const tmp3 = pushDispatcher();
  const tmp2 = closure_157;
  const tmp4 = pushAsyncDispatcher();
  if (c158 === arg0) {
    if (c160 === arg1) {
      let closure_164 = checkIfRootIsPrerendering(arg0, arg1);
    }
    try {
      if (0 !== c161) {
        if (null !== _null9) {
          if (1 === c161) {
            c161 = 0;
            _null = null;
            throwAndUnwindWorkLoop(arg0, _null9, _null, 1);
          } else {
            if (2 !== c161) {
              if (9 !== c161) {
                if (3 === c161) {
                  c161 = 7;
                } else if (4 === c161) {
                  c161 = 5;
                } else if (7 === c161) {
                  c161 = 0;
                  _null = null;
                  if (isThenableResolved(_null)) {
                    replaySuspendedUnitOfWork(_null9);
                  } else {
                    throwAndUnwindWorkLoop(arg0, _null9, _null, 7);
                  }
                } else if (5 === c161) {
                  memoizedState = null;
                  const tag = _null9.tag;
                  if (26 === tag) {
                    memoizedState = _null9.memoizedState;
                  } else if (5 !== tag) {
                    c161 = 0;
                    _null = null;
                    throwAndUnwindWorkLoop(arg0, _null9, _null, 5);
                  }
                  if (memoizedState) {
                    shim(undefined);
                  }
                  if (1) {
                    c161 = 0;
                    _null = null;
                    const sibling = tmp23.sibling;
                    if (null !== sibling) {
                      _null9 = tmp33;
                    } else {
                      const _return = tmp23.return;
                      if (null !== _return) {
                        _null9 = tmp35;
                        completeUnitOfWork(_return);
                      } else {
                        _null9 = null;
                      }
                    }
                  }
                } else if (6 === c161) {
                  c161 = 0;
                  _null = null;
                  throwAndUnwindWorkLoop(arg0, _null9, _null, 6);
                } else if (8 === c161) {
                  resetWorkInProgressStack();
                  c167 = 6;
                } else {
                  const _Error = Error;
                  throw Error("Unexpected SuspendedReason. This is a bug in React.");
                }
              }
              c91 = null;
              c92 = null;
              __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.H = tmp3;
              __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.A = tmp4;
              closure_157 = tmp2;
              if (null !== _null9) {
                return 0;
              } else {
                c158 = null;
                c160 = 0;
                finishQueueingConcurrentUpdates();
                return c167;
              }
            }
            if (isThenableResolved(_null)) {
              c161 = 0;
              _null = null;
              replaySuspendedUnitOfWork(_null9);
            } else {
              function lanes() {
                const tmp = 2 !== c161 && 9 !== c161 || c158 !== closure_0;
                if (!tmp) {
                  c161 = 7;
                }
                ensureRootIsScheduled(closure_0);
              }
              _null.then(lanes, lanes);
            }
          }
        }
      }
      workLoopConcurrentByScheduler();
    } catch (tmp75) {
      handleThrow(arg0, tmp75);
    }
  }
  c178 = null;
  let closure_177 = closure_60() + 500;
  prepareFreshStack(arg0, arg1);
}
function workLoopConcurrentByScheduler() {
  if (null !== c159) {
    if (!closure_58()) {
      performUnitOfWork(c159);
      while (null !== c159) {
        if (closure_58()) {
          break;
        }
      }
    }
  }
}
function performUnitOfWork(alternate) {
  const tmp = beginWork(alternate.alternate, alternate, c166);
  alternate.memoizedProps = alternate.pendingProps;
  if (null === tmp) {
    completeUnitOfWork(alternate);
  } else {
    let closure_159 = tmp;
  }
}
function replaySuspendedUnitOfWork(pendingProps) {
  let alternate;
  let tag;
  ({ alternate, tag } = pendingProps);
  if (15 !== tag) {
    let tmp10;
    if (0 !== tag) {
      if (11 === tag) {
        tmp10 = replayFunctionComponent(alternate, pendingProps, pendingProps.pendingProps, pendingProps.type.render, pendingProps.ref, c160);
      } else {
        if (5 === tag) {
          resetHooksOnUnwind(pendingProps);
        }
        unwindInterruptedWork(alternate, pendingProps);
        resetWorkInProgress(pendingProps, c166);
        let closure_159 = pendingProps;
        tmp10 = beginWork(alternate, pendingProps, c166);
      }
    }
    pendingProps.memoizedProps = pendingProps.pendingProps;
    if (null === tmp10) {
      completeUnitOfWork(pendingProps);
    } else {
      closure_159 = tmp10;
    }
  }
  tmp10 = replayFunctionComponent(alternate, pendingProps, pendingProps.pendingProps, pendingProps.type, undefined, c160);
}
function throwAndUnwindWorkLoop(current, arg1, arg2, arg3) {
  c91 = null;
  c92 = null;
  resetHooksOnUnwind(arg1);
  c136 = null;
  c137 = 0;
  const _return = arg1.return;
  try {
    if (throwException(current, _return, arg1, arg2, c160)) {
      c167 = 1;
      logUncaughtError(current, createCapturedValueAtFiber(arg2, current.current));
      let c159 = null;
    } else if (arg1.flags & 32768) {
      let flag2;
      if (1 === arg3) {
        flag2 = true;
      } else {
        const tmp39 = c164;
        if (!tmp39) {
          if (0 === (c160 & 536870912)) {
            flag2 = true;
            c163 = true;
            current = closure_140.current;
            let tmp21 = null !== current;
            if (tmp21) {
              tmp21 = 13 === tmp19.tag;
            }
            if (tmp21) {
              current.flags = current.flags | 16384;
            }
          }
        }
        flag2 = false;
      }
      unwindUnitOfWork(arg1, flag2);
    } else {
      completeUnitOfWork(arg1);
    }
  } catch (tmp33) {
    if (null !== _return) {
      c159 = _return;
      throw tmp33;
    } else {
      c167 = 1;
      logUncaughtError(current, createCapturedValueAtFiber(arg2, current.current));
      c159 = null;
    }
  }
}
function completeUnitOfWork(arg0) {
  let tmp = arg0;
  while (0 === (tmp.flags & 32768)) {
    let _return = tmp.return;
    let tmp4 = completeWork(tmp.alternate, tmp, c166);
    if (null !== tmp4) {
      _return = tmp4;
    } else {
      let sibling = tmp.sibling;
      if (null !== sibling) {
        _return = sibling;
      } else {
        tmp = _return;
        if (null !== _return) {
          continue;
        } else if (0 === c167) {
          c167 = 5;
        }
      }
    }
  }
  unwindUnitOfWork(tmp, c163);
}
function unwindUnitOfWork(arg0, arg1) {
  let tmp = arg0;
  const tmp2 = unwindWork(tmp.alternate, tmp);
  while (null === tmp2) {
    let _return = tmp.return;
    let tmp3 = null !== _return;
    if (tmp3) {
      _return.flags = _return.flags | 32768;
      _return.subtreeFlags = 0;
      _return.deletions = null;
    }
    if (!arg1) {
      let sibling = tmp.sibling;
      if (null !== sibling) {
        let closure_159 = sibling;
      }
    }
    closure_159 = _return;
    tmp = _return;
    if (tmp3) {
      continue;
    } else {
      c167 = 6;
      closure_159 = null;
    }
  }
  tmp2.flags = tmp2.flags & 32767;
  closure_159 = tmp2;
}
function commitRoot(current, lanes, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
  current.cancelPendingCommit = null;
  do {
    let tmp2 = flushPendingEffects();
  } while (0 !== c180);
  if (0 !== (closure_157 & 6)) {
    const _Error2 = Error;
    throw Error("Should not already be working.");
  } else if (null !== lanes) {
    if (lanes === current.current) {
      const _Error = Error;
      throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
    } else {
      markRootFinished(current, arg2, lanes.lanes | lanes.childLanes | c117, arg6, arg7, arg8);
      if (current === c158) {
        c158 = null;
        let c159 = null;
        c160 = 0;
      }
      let closure_182 = lanes;
      let closure_181 = current;
      let closure_183 = arg2;
      let closure_184 = tmp43;
      let closure_185 = arg4;
      let closure_186 = arg3;
      if (0 === (lanes.subtreeFlags & 10256)) {
        if (0 === (lanes.flags & 10256)) {
          current.callbackNode = null;
          current.callbackPriority = 0;
        }
        const tmp15 = 0 !== (lanes.flags & 13878);
        if (0 !== (lanes.subtreeFlags & 13878)) {
          const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
          __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
          let closure_78 = 2;
          closure_157 = closure_157 | 4;
          try {
            commitBeforeMutationEffects(current, lanes, undefined);
            closure_157 = tmp21;
            closure_78 = tmp19;
            __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
          } catch (tmp34) {
            closure_157 = tmp20;
            closure_78 = tmp19;
            __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
            throw tmp34;
          }
        }
        c180 = 1;
        flushMutationEffects();
        flushLayoutEffects();
        flushSpawnedWork();
      }
      current.callbackNode = null;
      current.callbackPriority = 0;
      scheduleCallback(closure_63, () => {
        flushPassiveEffects(undefined);
        return null;
      });
    }
  }
}
function flushMutationEffects() {
  if (1 === c180) {
    c180 = 0;
    const tmp21 = 0 !== (_null12.flags & 13878);
    if (0 !== (_null12.subtreeFlags & 13878)) {
      const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
      let closure_78 = 2;
      closure_157 = closure_157 | 4;
      try {
        commitMutationEffectsOnFiber(tmp20, c181);
        closure_157 = tmp7;
        closure_78 = tmp5;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
      } catch (tmp16) {
        closure_157 = tmp6;
        closure_78 = tmp5;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
        throw tmp16;
      }
    }
    c181.current = _null12;
    c180 = 2;
  }
}
function flushLayoutEffects() {
  if (2 === c180) {
    c180 = 0;
    const tmp21 = 0 !== (_null12.flags & 8772);
    if (0 !== (_null12.subtreeFlags & 8772)) {
      const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
      let closure_78 = 2;
      closure_157 = closure_157 | 4;
      try {
        commitLayoutEffectOnFiber(c181, _null12.alternate, _null12);
        closure_157 = tmp7;
        closure_78 = tmp5;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
      } catch (tmp16) {
        closure_157 = tmp6;
        closure_78 = tmp5;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
        throw tmp16;
      }
    }
    c180 = 3;
  }
}
function flushSpawnedWork() {
  let c181;
  let c182;
  let length;
  let sum;
  if (4 === c180) {
    c180 = 0;
    closure_59();
    if (0 === (_null12.subtreeFlags & 10256)) {
      if (0 === (_null12.flags & 10256)) {
        c180 = 0;
        _null2 = null;
        _null12 = null;
        releaseRootPooledCache(_null2, _null2.pendingLanes);
      }
      const pendingLanes = tmp4.pendingLanes;
      if (0 === pendingLanes) {
        let c179 = null;
      }
      lanesToEventPriority(c183);
      const stateNode = tmp6.stateNode;
      const tmp19 = __REACT_DEVTOOLS_GLOBAL_HOOK__2;
      if (tmp19) {
        if ("function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__2.onCommitFiberRoot) {
          try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__2.onCommitFiberRoot(closure_67, stateNode, undefined, 128 === (stateNode.current.flags & 128));
          } catch (err) {
          }
        }
      }
      if (null !== _null4) {
        const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
        let closure_78 = 2;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
        try {
          const onRecoverableError = tmp4.onRecoverableError;
          let num6 = 0;
          if (0 < _null4.length) {
            do {
              let iter = arr[num6];
              let obj = { componentStack: iter.stack };
              let onRecoverableErrorResult = onRecoverableError(iter.value, obj);
              sum = num6 + 1;
              num6 = sum;
              length = arr.length;
            } while (sum < length);
          }
          __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
          closure_78 = tmp56;
        } catch (tmp53) {
          __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
          closure_78 = tmp56;
          throw tmp53;
        }
      }
      const tmp40 = 0 !== (c183 & 3) && 0 !== tmp4.tag;
      if (tmp40) {
        flushPendingEffects();
      }
      ensureRootIsScheduled(_null2);
      const pendingLanes2 = tmp4.pendingLanes;
      if (0 !== (c183 & 4194090)) {
        if (0 !== (pendingLanes2 & 42)) {
          if (_null2 === closure_188) {
            c187 = c187 + 1;
          } else {
            c187 = 0;
            closure_188 = tmp4;
          }
        }
        flushSyncWorkAcrossRoots_impl(0, false);
      }
      c187 = 0;
    }
    c180 = 5;
  }
}
function releaseRootPooledCache(pooledCacheLanes, arg1) {
  pooledCacheLanes.pooledCacheLanes = pooledCacheLanes.pooledCacheLanes & arg1;
  if (0 === (pooledCacheLanes.pooledCacheLanes & arg1)) {
    const pooledCache = pooledCacheLanes.pooledCache;
    if (null != pooledCache) {
      pooledCacheLanes.pooledCache = null;
      releaseCache(pooledCache);
    }
  }
}
function flushPendingEffects(arg0) {
  flushMutationEffects();
  flushLayoutEffects();
  flushSpawnedWork();
  return flushPassiveEffects(undefined);
}
function flushPassiveEffects() {
  let c181;
  if (5 !== c180) {
    return false;
  } else {
    c184 = 0;
    const tmp28 = lanesToEventPriority(c183);
    const T = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T;
    try {
      let num = 32;
      if (32 <= tmp28) {
        num = tmp28;
      }
      let closure_78 = num;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = null;
      c185 = null;
      c180 = 0;
      _null2 = null;
      let c182 = null;
      c183 = 0;
      if (0 !== (closure_157 & 6)) {
        const _Error = Error;
        throw Error("Cannot flush passive effects while already rendering.");
      } else {
        closure_157 = closure_157 | 4;
        commitPassiveUnmountOnFiber(_null2.current);
        commitPassiveMountOnFiber(_null2, _null2.current, c183, c185);
        flushSyncWorkAcrossRoots_impl(0, false);
        const tmp42 = __REACT_DEVTOOLS_GLOBAL_HOOK__2;
        if (tmp42) {
          if ("function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__2.onPostCommitFiberRoot) {
            try {
              const result = __REACT_DEVTOOLS_GLOBAL_HOOK__2.onPostCommitFiberRoot(closure_67, tmp5);
            } catch (err) {
            }
          }
        }
        closure_78 = tmp30;
        __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
        releaseRootPooledCache(_null2, c184);
        return true;
      }
    } catch (tmp20) {
      closure_78 = tmp30;
      __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.T = T;
      releaseRootPooledCache(_null2, c184);
      throw tmp20;
    }
  }
}
function captureCommitPhaseErrorOnRoot(stateNode, arg1, arg2) {
  const tmp = enqueueUpdate(stateNode, createRootErrorUpdate(stateNode.stateNode, createCapturedValueAtFiber(arg2, arg1), 2), 2);
  if (null !== tmp) {
    markRootUpdated$1(tmp, 2);
    ensureRootIsScheduled(tmp);
  }
}
function captureCommitPhaseError(tag, arg1, arg2) {
  let tmp5;
  let _return = arg1;
  if (3 === tag.tag) {
    captureCommitPhaseErrorOnRoot(tag, tag, arg2);
  } else if (null !== _return) {
    let tmp2 = tmp5;
    while (3 !== _return.tag) {
      if (1 !== _return.tag) {
        _return = _return.return;
        tmp5 = tmp2;
      } else {
        let stateNode = _return.stateNode;
        if ("function" !== typeof _return.type.getDerivedStateFromError) {
          tmp2 = stateNode;
          if ("function" === typeof stateNode.componentDidCatch) {
            if (null !== _null11) {
              tmp2 = stateNode;
            }
          }
        }
        let tmp7 = createCapturedValueAtFiber(arg2, tag);
        let tmp9 = createClassErrorUpdate(2);
        let tmp11 = enqueueUpdate(_return, tmp9, 2);
        if (null !== tmp11) {
          let tmp17 = initializeClassErrorUpdate(tmp9, tmp11, tmp, tmp7);
          let tmp19 = markRootUpdated$1(tmp11, 2);
          let tmp21 = ensureRootIsScheduled(tmp11);
        }
      }
    }
    captureCommitPhaseErrorOnRoot(_return, tag, arg2);
  }
}
function attachPingListener(pingCache, promise, bindResult1) {
  let value;
  pingCache = pingCache.pingCache;
  if (null === pingCache) {
    const prototype2 = closure_156.prototype;
    const self3 = this;
    const self4 = this;
    const obj2 = new closure_156();
    pingCache.pingCache = obj2;
    const _Set2 = Set;
    const prototype3 = Set.prototype;
    const self5 = this;
    const self6 = this;
    const set = new Set();
    const result = obj2.set(promise, set);
    value = set;
  } else {
    value = pingCache.get(promise);
    if (undefined === value) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      const set1 = new Set();
      const result1 = pingCache.set(promise, set1);
      value = set1;
    }
  }
  if (!value.has(bindResult1)) {
    c165 = true;
    value.add(bindResult1);
    const bindResult = pingSuspendedRoot.bind(null, pingCache, promise, bindResult1);
    promise.then(bindResult, bindResult);
  }
}
function pingSuspendedRoot(pingCache, arg1, arg2) {
  pingCache = pingCache.pingCache;
  if (null !== pingCache) {
    pingCache.delete(arg1);
  }
  pingCache.pingedLanes = pingCache.pingedLanes | pingCache.suspendedLanes & arg2;
  pingCache.warmLanes = pingCache.warmLanes & ~arg2;
  const tmp3 = c158 === pingCache && (c160 & arg2) === arg2;
  if (tmp3) {
    if (4 === c167) {
      if (0 === (c157 & 2)) {
        prepareFreshStack(pingCache, 0);
      }
    } else {
      closure_170 = closure_170 | arg2;
    }
    if (c172 === c160) {
      c172 = 0;
    }
  }
  ensureRootIsScheduled(pingCache);
}
function retryTimedOutBoundary(mode, arg1) {
  let tmp = arg1;
  if (0 === arg1) {
    let num2 = 2;
    if (0 !== (mode.mode & 1)) {
      num2 = claimNextRetryLane();
    }
    tmp = num2;
  }
  const tmp3 = enqueueConcurrentRenderForLane(mode, tmp);
  if (null !== tmp3) {
    markRootUpdated$1(tmp3, tmp);
    ensureRootIsScheduled(tmp3);
  }
}
function retryDehydratedSuspenseBoundary(memoizedState) {
  memoizedState = memoizedState.memoizedState;
  let num = 0;
  if (null !== memoizedState) {
    num = memoizedState.retryLane;
  }
  retryTimedOutBoundary(memoizedState, num);
}
function resolveRetryWakeable(tag, arg1) {
  let _retryCache;
  let num3;
  let stateNode;
  tag = tag.tag;
  if (13 === tag) {
    ({ stateNode, memoizedState } = tag);
    num3 = 0;
    _retryCache = stateNode;
    if (null !== memoizedState) {
      num3 = memoizedState.retryLane;
      _retryCache = stateNode;
    }
  } else if (19 === tag) {
    _retryCache = tag.stateNode;
    num3 = 0;
  } else if (22 === tag) {
    _retryCache = tag.stateNode._retryCache;
    num3 = 0;
  } else {
    const _Error = Error;
    throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
  }
  if (null !== _retryCache) {
    _retryCache.delete(arg1);
  }
  retryTimedOutBoundary(tag, num3);
}
function scheduleCallback(arg0, arg1) {
  return closure_56(arg0, arg1);
}
function FiberNode(tag, pendingProps, key, mode) {
  this.tag = tag;
  this.key = key;
  this.elementType = null;
  this.type = null;
  this.stateNode = null;
  this.return = null;
  this.child = null;
  this.sibling = null;
  this.index = 0;
  this.ref = null;
  this.refCleanup = null;
  this.pendingProps = pendingProps;
  this.memoizedProps = null;
  this.updateQueue = null;
  this.memoizedState = null;
  this.dependencies = null;
  this.mode = mode;
  this.flags = 0;
  this.subtreeFlags = 0;
  this.deletions = null;
  this.lanes = 0;
  this.childLanes = 0;
  this.alternate = null;
}
function createFiberImplClass(arg0, arg1, arg2, arg3) {
  const tmp = new FiberNode(arg0, arg1, arg2, arg3);
  return tmp;
}
function shouldConstruct(arg0) {
  const prototype = arg0.prototype;
  return !(!prototype || !prototype.isReactComponent);
}
function createWorkInProgress(alternate, pendingProps) {
  let dependencies;
  alternate = alternate.alternate;
  if (null === alternate) {
    const tmp3 = createFiberImplClass(alternate.tag, pendingProps, alternate.key, alternate.mode);
    ({ elementType: tmp3.elementType, type: tmp3.type, stateNode: tmp3.stateNode } = alternate);
    tmp3.alternate = alternate;
    alternate.alternate = tmp3;
    alternate = tmp3;
  } else {
    alternate.pendingProps = pendingProps;
    alternate.type = alternate.type;
    alternate.flags = 0;
    alternate.subtreeFlags = 0;
    alternate.deletions = null;
  }
  alternate.flags = alternate.flags & 65011712;
  ({ childLanes: alternate.childLanes, lanes: alternate.lanes, child: alternate.child, memoizedProps: alternate.memoizedProps, memoizedState: alternate.memoizedState, updateQueue: alternate.updateQueue, dependencies } = alternate);
  let tmp4 = null;
  if (null !== dependencies) {
    const obj = {};
    ({ lanes: obj.lanes, firstContext: obj.firstContext } = dependencies);
    tmp4 = obj;
  }
  alternate.dependencies = tmp4;
  ({ sibling: alternate.sibling, index: alternate.index, ref: alternate.ref, refCleanup: alternate.refCleanup } = alternate);
  return alternate;
}
function resetWorkInProgress(flags, lanes) {
  let dependencies;
  flags.flags = flags.flags & 65011714;
  const alternate = flags.alternate;
  if (null === alternate) {
    flags.childLanes = 0;
    flags.lanes = lanes;
    flags.child = null;
    flags.subtreeFlags = 0;
    flags.memoizedProps = null;
    flags.memoizedState = null;
    flags.updateQueue = null;
    flags.dependencies = null;
    flags.stateNode = null;
  } else {
    ({ childLanes: flags.childLanes, lanes: flags.lanes, child: flags.child } = alternate);
    flags.subtreeFlags = 0;
    flags.deletions = null;
    ({ memoizedProps: flags.memoizedProps, memoizedState: flags.memoizedState, updateQueue: flags.updateQueue, type: flags.type, dependencies } = alternate);
    let tmp = null;
    if (null !== dependencies) {
      const obj = {};
      ({ lanes: obj.lanes, firstContext: obj.firstContext } = dependencies);
      tmp = obj;
    }
    flags.dependencies = tmp;
  }
  return flags;
}
function createFiberFromTypeAndProps($$typeof, arg1, children, arg3, arg4, lanes) {
  let _ErrorResult;
  let num;
  let tmp5;
  let tmp6;
  if ("function" === typeof $$typeof) {
    num = 0;
    _ErrorResult = children;
    tmp5 = $$typeof;
    tmp6 = arg4;
    if (shouldConstruct($$typeof)) {
      num = 1;
      _ErrorResult = children;
      tmp5 = $$typeof;
      tmp6 = arg4;
    }
  } else {
    num = 5;
    _ErrorResult = children;
    tmp5 = $$typeof;
    tmp6 = arg4;
    if ("string" !== typeof $$typeof) {
      if (elementType4 === $$typeof) {
        const tmp33 = createFiberImplClass(31, children, arg1, arg4);
        tmp33.elementType = elementType4;
        tmp33.lanes = lanes;
        return tmp33;
      } else if (closure_10 === $$typeof) {
        return createFiberFromFragment(children.children, arg4, lanes, arg1);
      } else if (closure_11 === $$typeof) {
        _ErrorResult = children;
        tmp5 = $$typeof;
        tmp6 = tmp24;
        num = 8;
        if (0 !== ((arg4 | 8) & 1)) {
          tmp6 = tmp24 | 16;
          _ErrorResult = children;
          tmp5 = $$typeof;
          num = 8;
        }
      } else if (elementType === $$typeof) {
        const tmp22 = createFiberImplClass(12, children, arg1, arg4 | 2);
        tmp22.elementType = elementType;
        tmp22.lanes = lanes;
        return tmp22;
      } else if (elementType2 === $$typeof) {
        const tmp17 = createFiberImplClass(13, children, arg1, arg4);
        tmp17.elementType = elementType2;
        tmp17.lanes = lanes;
        return tmp17;
      } else if (elementType3 === $$typeof) {
        const tmp11 = createFiberImplClass(19, children, arg1, arg4);
        tmp11.elementType = elementType3;
        tmp11.lanes = lanes;
        return tmp11;
      } else {
        if ("object" === typeof $$typeof) {
          if (null !== $$typeof) {
            $$typeof = $$typeof.$$typeof;
            _ErrorResult = children;
            tmp5 = $$typeof;
            tmp6 = arg4;
            num = 10;
            if (closure_13 !== $$typeof) {
              _ErrorResult = children;
              tmp5 = $$typeof;
              tmp6 = arg4;
              num = 10;
              if (closure_15 !== $$typeof) {
                num = 9;
                _ErrorResult = children;
                tmp5 = $$typeof;
                tmp6 = arg4;
                if (closure_14 !== $$typeof) {
                  num = 11;
                  _ErrorResult = children;
                  tmp5 = $$typeof;
                  tmp6 = arg4;
                  if (closure_16 !== $$typeof) {
                    num = 14;
                    _ErrorResult = children;
                    tmp5 = $$typeof;
                    tmp6 = arg4;
                    if (closure_19 !== $$typeof) {
                      num = 16;
                      _ErrorResult = children;
                      tmp5 = null;
                      tmp6 = arg4;
                    }
                  }
                }
              }
            }
          }
        }
        let str = "null";
        const _Error = Error;
        if (null !== $$typeof) {
          str = tmp;
        }
        _ErrorResult = _Error(`Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: ${str}.`);
        num = 29;
        tmp5 = null;
        tmp6 = arg4;
      }
    }
  }
  const tmp36 = createFiberImplClass(num, _ErrorResult, arg1, tmp6);
  tmp36.elementType = $$typeof;
  tmp36.type = tmp5;
  tmp36.lanes = lanes;
  return tmp36;
}
function createFiberFromFragment(arg0, arg1, lanes, arg3) {
  const tmp = createFiberImplClass(7, arg0, arg3, arg1);
  tmp.lanes = lanes;
  return tmp;
}
function createFiberFromText(arg0, arg1, lanes) {
  const tmp = createFiberImplClass(6, arg0, null, arg1);
  tmp.lanes = lanes;
  return tmp;
}
function createFiberFromPortal(children, arg1, lanes) {
  const tmp = null !== children.children ? children.children : [];
  const tmp2 = createFiberImplClass(4, tmp, children.key, arg1);
  tmp2.lanes = lanes;
  tmp2.stateNode = { containerInfo: children.containerInfo, pendingChildren: null, implementation: children.implementation };
  return tmp2;
}
function FiberRootNode(containerInfo, tag, arg2, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, formState) {
  this.tag = tag;
  this.containerInfo = containerInfo;
  this.pendingChildren = null;
  this.current = null;
  this.pingCache = null;
  this.timeoutHandle = -1;
  this.cancelPendingCommit = null;
  this.context = null;
  this.pendingContext = null;
  this.next = null;
  this.callbackNode = null;
  this.callbackPriority = 0;
  this.expirationTimes = createLaneMap(-1);
  this.pendingLanes = 0;
  this.suspendedLanes = 0;
  this.pingedLanes = 0;
  this.warmLanes = 0;
  this.expiredLanes = 0;
  this.errorRecoveryDisabledLanes = 0;
  this.shellSuspendCounter = 0;
  this.entangledLanes = 0;
  this.entanglements = createLaneMap(0);
  this.hiddenUpdates = createLaneMap(null);
  this.identifierPrefix = identifierPrefix;
  this.onUncaughtError = onUncaughtError;
  this.onCaughtError = onCaughtError;
  this.onRecoverableError = onRecoverableError;
  this.pooledCache = null;
  this.pooledCacheLanes = 0;
  this.formState = formState;
  this.incompleteTransitions = new Map();
  new Map();
}
function createPortal$1(children, containerInfo, implementation) {
  let text;
  let tmp = null;
  if (3 < arguments.length) {
    tmp = null;
    if (undefined !== arguments[3]) {
      tmp = arguments[3];
    }
  }
  const obj = { $$typeof: _typeof, key: text, children, containerInfo, implementation };
  text = null;
  if (null != tmp) {
    text = `${tmp}`;
  }
  return obj;
}
function findHostInstance(_reactInternals) {
  _reactInternals = _reactInternals._reactInternals;
  if (undefined === _reactInternals) {
    if ("function" === typeof _reactInternals.render) {
      const _Error2 = Error;
      throw Error("Unable to find node on an unmounted component.");
    } else {
      const _Object = Object;
      const keys = Object.keys(_reactInternals);
      const _Error = Error;
      throw Error("Argument appears to not be a ReactComponent. Keys: " + keys.join(","));
    }
  } else {
    const tmp2 = findCurrentFiberUsingSlowPath(_reactInternals);
    let tmp4 = null;
    if (null !== tmp2) {
      tmp4 = findCurrentHostFiberImpl(tmp2);
    }
    let tmp6 = null;
    if (null !== tmp4) {
      tmp6 = getPublicInstance(tmp4.stateNode);
    }
    return tmp6;
  }
}
function updateContainer(element, current, arg2, arg3) {
  current = current.current;
  const tmp = requestUpdateLane(current);
  if (null === current.context) {
    current.context = pendingContext;
  } else {
    current.pendingContext = pendingContext;
  }
  const tmp4 = createUpdate(tmp);
  const obj = { element };
  tmp4.payload = obj;
  let tmp5 = null;
  if (undefined !== arg3) {
    tmp5 = arg3;
  }
  if (null !== tmp5) {
    tmp4.callback = tmp5;
  }
  const tmp6 = enqueueUpdate(current, tmp4, tmp);
  if (null !== tmp6) {
    scheduleUpdateOnFiber(tmp6, current, tmp);
    entangleTransitions(tmp6, current, tmp);
  }
  return tmp;
}
function nativeOnUncaughtError(error, componentStack) {
  let str;
  const ReactFiberErrorDialog = get_BatchedBridge.ReactFiberErrorDialog;
  const obj = { errorBoundary: null, error, componentStack: str };
  str = "";
  const showErrorDialog = ReactFiberErrorDialog.showErrorDialog;
  if (null != componentStack.componentStack) {
    str = componentStack.componentStack;
  }
  if (false !== showErrorDialog(obj)) {
    closure_144(error);
  }
}
function nativeOnCaughtError(error, errorBoundary) {
  let str;
  const ReactFiberErrorDialog = get_BatchedBridge.ReactFiberErrorDialog;
  const obj = { errorBoundary: errorBoundary.errorBoundary, error, componentStack: str };
  str = "";
  const showErrorDialog = ReactFiberErrorDialog.showErrorDialog;
  if (null != errorBoundary.componentStack) {
    str = errorBoundary.componentStack;
  }
  if (false !== showErrorDialog(obj)) {
    const _console = console;
    console.error(error);
  }
}
function unmountComponentAtNode(arg0) {
  let set;
  let closure_0 = arg0;
  const value = map2.get(arg0);
  if (value) {
    updateContainer(null, value, undefined, () => {
      set.delete(closure_0);
    });
  }
}
let get_BatchedBridge = get_BatchedBridge_mod;
const __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = react.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
let c6 = false;
let closure_7 = Symbol.for("react.element");
let closure_8 = Symbol.for("react.transitional.element");
const _typeof = Symbol.for("react.portal");
let closure_10 = Symbol.for("react.fragment");
let closure_11 = Symbol.for("react.strict_mode");
let elementType = Symbol.for("react.profiler");
let closure_13 = Symbol.for("react.provider");
let closure_14 = Symbol.for("react.consumer");
const forResult = Symbol.for("react.context");
let closure_16 = Symbol.for("react.forward_ref");
const elementType2 = Symbol.for("react.suspense");
const elementType3 = Symbol.for("react.suspense_list");
let closure_19 = Symbol.for("react.memo");
let closure_20 = Symbol.for("react.lazy");
Symbol.for("react.scope");
const elementType4 = Symbol.for("react.activity");
Symbol.for("react.legacy_hidden");
Symbol.for("react.tracing_marker");
let closure_22 = Symbol.for("react.memo_cache_sentinel");
Symbol.for("react.view_transition");
let closure_24 = Symbol.for("react.client.reference");
let c25 = false;
let c26 = null;
let getFiberCurrentPropsFromNode$1 = null;
getInstanceFromTag = null;
let getNodeFromInstance = null;
let obj = {
  preventDefault() {
    this.defaultPrevented = true;
    const nativeEvent = this.nativeEvent;
    if (nativeEvent) {
      if (nativeEvent.preventDefault) {
        nativeEvent.preventDefault();
      } else if ("unknown" !== typeof nativeEvent.returnValue) {
        nativeEvent.returnValue = false;
      }
      tmp.isDefaultPrevented = functionThatReturnsTrue;
    }
  },
  stopPropagation() {
    const nativeEvent = this.nativeEvent;
    if (nativeEvent) {
      if (nativeEvent.stopPropagation) {
        nativeEvent.stopPropagation();
      } else if ("unknown" !== typeof nativeEvent.cancelBubble) {
        nativeEvent.cancelBubble = true;
      }
      tmp.isPropagationStopped = functionThatReturnsTrue;
    }
  },
  persist() {
    this.isPersistent = functionThatReturnsTrue;
  },
  isPersistent: functionThatReturnsFalse,
  destructor() {
    const self = this;
    const Interface = this.constructor.Interface;
    for (const key10006 in Interface) {
      self[key10006] = null;
      continue;
    }
    self.dispatchConfig = null;
    self._targetInst = null;
    self.nativeEvent = null;
    self.isDefaultPrevented = functionThatReturnsFalse;
    self.isPropagationStopped = functionThatReturnsFalse;
    self._dispatchListeners = null;
    self._dispatchInstances = null;
  }
};
let obj2 = assign(SyntheticEvent.prototype, obj);
SyntheticEvent.Interface = {
  type: null,
  target: null,
  currentTarget() {
    return null;
  },
  eventPhase: null,
  bubbles: null,
  cancelable: null,
  timeStamp(timeStamp) {
    timeStamp = timeStamp.timeStamp;
    if (!timeStamp) {
      const _Date = Date;
      timeStamp = Date.now();
    }
    return timeStamp;
  },
  defaultPrevented: null,
  isTrusted: null
};
SyntheticEvent.extend = function(callResult1) {
  class E {
    constructor() {
      return;
    }
  }
  class Class {
    constructor() {
      return self(...arguments);
    }
  }
  const self = this;
  E.prototype = this.prototype;
  const e = new E();
  assign(e, Class.prototype);
  Class.prototype = e;
  Class.prototype.constructor = Class;
  Class.Interface = assign({}, this.Interface, callResult1);
  Class.extend = this.extend;
  addEventPoolingTo(Class);
  return Class;
};
addEventPoolingTo(SyntheticEvent);
let obj3 = {
  touchHistory() {
    return null;
  }
};
let closure_30 = SyntheticEvent.extend(obj3);
let items = ["topTouchStart"];
let items1 = ["topTouchMove"];
let items2 = ["topTouchCancel", "topTouchEnd"];
let items3 = [];
let obj4 = { touchBank: items3, numberActiveTouches: 0, indexOfSingleActiveTouch: -1, mostRecentTimeStamp: 0 };
let closure_34 = {
  instrument(arg0) {
    let closure_33 = arg0;
  },
  recordTouchTrack(arg0, changedTouches) {
    if (null != closure_33) {
      closure_33(arg0, changedTouches);
    }
    if (isMoveish(arg0)) {
      changedTouches = changedTouches.changedTouches;
      const item = changedTouches.forEach(recordTouchMove);
    } else if (isStartish(arg0)) {
      const changedTouches1 = changedTouches.changedTouches;
      const item1 = changedTouches1.forEach(recordTouchStart);
      obj4.numberActiveTouches = changedTouches.touches.length;
      if (1 === obj4.numberActiveTouches) {
        obj4.indexOfSingleActiveTouch = changedTouches.touches[0].identifier;
      }
    } else if ("topTouchEnd" === arg0) {
      const changedTouches2 = changedTouches.changedTouches;
      const item2 = changedTouches2.forEach(recordTouchEnd);
      obj4.numberActiveTouches = changedTouches.touches.length;
      if (1 === obj4.numberActiveTouches) {
        let num2 = 0;
        if (0 < items3.length) {
          while (true) {
            let tmp9 = items3[num2];
            if (null != tmp9) {
              if (tmp9.touchActive) {
                break;
              }
            }
            num2 = num2 + 1;
          }
          obj4.indexOfSingleActiveTouch = num2;
        }
      }
    }
  },
  touchHistory: obj4
};
let c35 = null;
let c36 = 0;
let obj5 = { startShouldSetResponder: { phasedRegistrationNames: { bubbled: "onStartShouldSetResponder", captured: "onStartShouldSetResponderCapture" }, dependencies: items }, scrollShouldSetResponder: { phasedRegistrationNames: { bubbled: "onScrollShouldSetResponder", captured: "onScrollShouldSetResponderCapture" }, dependencies: ["topScroll"] }, selectionChangeShouldSetResponder: { phasedRegistrationNames: { bubbled: "onSelectionChangeShouldSetResponder", captured: "onSelectionChangeShouldSetResponderCapture" }, dependencies: ["topSelectionChange"] }, moveShouldSetResponder: { phasedRegistrationNames: { bubbled: "onMoveShouldSetResponder", captured: "onMoveShouldSetResponderCapture" }, dependencies: items1 }, responderStart: { registrationName: "onResponderStart", dependencies: items }, responderMove: { registrationName: "onResponderMove", dependencies: items1 }, responderEnd: { registrationName: "onResponderEnd", dependencies: items2 }, responderRelease: { registrationName: "onResponderRelease", dependencies: items2 }, responderTerminationRequest: { registrationName: "onResponderTerminationRequest", dependencies: [] }, responderGrant: { registrationName: "onResponderGrant", dependencies: [] }, responderReject: { registrationName: "onResponderReject", dependencies: [] }, responderTerminate: { registrationName: "onResponderTerminate", dependencies: [] } };
let obj6 = {
  _getResponder() {
    return c35;
  },
  eventTypes: obj5,
  extractEvents(arg0, arg1, responderIgnoreScroll, arg3) {
    let _dispatchInstances;
    let _dispatchListeners;
    let diff1;
    let diff3;
    let responderStart;
    let responderTerminate;
    let tmp6;
    if (isStartish(arg0)) {
      closure_36 = closure_36 + 1;
    } else if ("topTouchEnd" === arg0) {
      if (0 <= closure_36) {
        closure_36 = closure_36 - 1;
      } else {
        return null;
      }
    }
    closure_34.recordTouchTrack(arg0, responderIgnoreScroll);
    let tmp7 = null;
    if (arg1) {
      let scrollShouldSetResponder;
      let tmp19;
      let num9;
      let tmp60;
      let tmp61;
      if ("topScroll" !== arg0) {
        if (0 >= closure_36) {
          if (!isStartish(arg0)) {
            tmp7 = null;
          }
        }
      }
      if (isStartish(arg0)) {
        scrollShouldSetResponder = obj5.startShouldSetResponder;
      } else if (isMoveish(arg0)) {
        scrollShouldSetResponder = obj5.moveShouldSetResponder;
      } else if ("topSelectionChange" === arg0) {
        scrollShouldSetResponder = obj5.selectionChangeShouldSetResponder;
      } else {
        scrollShouldSetResponder = obj5.scrollShouldSetResponder;
      }
      let tmp18 = arg1;
      if (c35) {
        let num5 = 0;
        let tmp21 = c35;
        let num6 = 0;
        if (c35) {
          do {
            num5 = num5 + 1;
            tmp21 = getParent$1(tmp21);
            num6 = num5;
          } while (tmp21);
        }
        let num7 = 0;
        let tmp23 = arg1;
        let num8 = 0;
        if (arg1) {
          do {
            num7 = num7 + 1;
            tmp23 = getParent$1(tmp23);
            num8 = num7;
          } while (tmp23);
        }
        let tmp25 = tmp20;
        let tmp26 = num6;
        let tmp27 = tmp20;
        let tmp28 = num6;
        if (0 < num6 - num8) {
          do {
            tmp25 = getParent$1(tmp25);
            let diff = tmp26 - 1;
            tmp26 = diff;
            tmp27 = tmp25;
            tmp28 = diff;
            diff1 = diff - num8;
          } while (0 < diff1);
        }
        let tmp32 = arg1;
        let tmp33 = arg1;
        if (0 < num8 - tmp28) {
          do {
            tmp32 = getParent$1(tmp32);
            let diff2 = num8 - 1;
            num8 = diff2;
            tmp33 = tmp32;
            diff3 = diff2 - tmp28;
          } while (0 < diff3);
        }
        let diff4 = tmp37 - 1;
        let tmp39 = diff4;
        if (!(+tmp28)) {
          tmp19 = tmp39;
          tmp18 = null;
        } else {
          tmp18 = tmp27;
          tmp19 = diff4;
          while (tmp27 !== tmp33) {
            tmp19 = diff4;
            tmp18 = tmp27;
            if (tmp27 === tmp33.alternate) {
              break;
            } else {
              tmp27 = getParent$1(tmp27);
              tmp33 = getParent$1(tmp33);
              let tmp44 = +diff4;
              diff4 = tmp44 - 1;
              tmp39 = diff4;
              break;
            }
          }
        }
      }
      const pooled = closure_30.getPooled(scrollShouldSetResponder, tmp18, responderIgnoreScroll, arg3);
      pooled.touchHistory = closure_34.touchHistory;
      if (tmp18 === c35) {
        forEachAccumulated(pooled, accumulateTwoPhaseDispatchesSingleSkipTarget);
      } else {
        forEachAccumulated(pooled, accumulateTwoPhaseDispatchesSingle$1);
      }
      ({ _dispatchListeners, _dispatchInstances } = pooled);
      if (isArray(_dispatchListeners)) {
        num9 = 0;
        if (0 < _dispatchListeners.length) {
          let num11 = 0;
          num9 = 0;
          if (!pooled.isPropagationStopped()) {
            while (!_dispatchListeners[num11](pooled, _dispatchInstances[num11])) {
              let sum = num11 + 1;
              num9 = sum;
              if (sum < _dispatchListeners.length) {
                num11 = sum;
                num9 = sum;
              }
            }
            tmp60 = _dispatchInstances[num11];
            tmp61 = num11;
          }
          pooled._dispatchInstances = null;
          pooled._dispatchListeners = null;
          if (!pooled.isPersistent()) {
            const constructor = pooled.constructor;
            constructor.release(pooled);
          }
          tmp6 = tmp61;
          tmp7 = null;
          if (tmp60) {
            tmp6 = tmp61;
            tmp7 = null;
            if (tmp60 !== c35) {
              const pooled1 = closure_30.getPooled(obj5.responderGrant, tmp60, responderIgnoreScroll, arg3);
              pooled1.touchHistory = closure_34.touchHistory;
              forEachAccumulated(pooled1, accumulateDirectDispatchesSingle$1);
              const tmp172 = true === executeDirectDispatch(pooled1);
              const tmp173 = c35;
              if (tmp173) {
                const pooled2 = closure_30.getPooled(obj5.responderTerminationRequest, c35, responderIgnoreScroll, arg3);
                pooled2.touchHistory = closure_34.touchHistory;
                forEachAccumulated(pooled2, accumulateDirectDispatchesSingle$1);
                const tmp79 = !pooled2._dispatchListeners || executeDirectDispatch(pooled2);
                if (!pooled2.isPersistent()) {
                  const constructor2 = pooled2.constructor;
                  constructor2.release(pooled2);
                }
                const getPooled = closure_30.getPooled;
                if (tmp79) {
                  const pooled3 = getPooled(tmp83.responderTerminate, c35, responderIgnoreScroll, arg3);
                  pooled3.touchHistory = closure_34.touchHistory;
                  forEachAccumulated(pooled3, accumulateDirectDispatchesSingle$1);
                  const items = [pooled1, pooled3];
                  tmp7 = accumulate(undefined, items);
                  changeResponder(tmp60, tmp172);
                  tmp6 = pooled3;
                } else {
                  const pooled4 = getPooled(tmp83.responderReject, tmp60, responderIgnoreScroll, arg3);
                  pooled4.touchHistory = closure_34.touchHistory;
                  forEachAccumulated(pooled4, accumulateDirectDispatchesSingle$1);
                  tmp7 = accumulate(undefined, pooled4);
                  tmp6 = pooled2;
                }
              } else {
                tmp7 = accumulate(undefined, pooled1);
                changeResponder(tmp60, tmp172);
                tmp6 = tmp61;
              }
            }
          }
        }
      } else {
        num9 = tmp19;
        if (_dispatchListeners) {
          num9 = tmp19;
          tmp60 = _dispatchInstances;
          tmp61 = tmp19;
        }
      }
      tmp61 = num9;
      tmp60 = null;
    }
    const tmp106 = c35 && isStartish(arg0);
    let tmp110 = c35;
    const tmp108 = c35 && isMoveish(arg0);
    if (tmp110) {
      tmp110 = "topTouchEnd" === arg0 || "topTouchCancel" === arg0;
      const tmp111 = "topTouchEnd" === arg0 || "topTouchCancel" === arg0;
    }
    if (tmp106) {
      responderStart = obj5.responderStart;
    } else if (tmp108) {
      responderStart = obj5.responderMove;
    } else {
      responderStart = null;
      if (tmp110) {
        responderStart = obj5.responderEnd;
      }
    }
    let tmp116 = tmp7;
    if (responderStart) {
      const pooled5 = closure_30.getPooled(responderStart, c35, responderIgnoreScroll, arg3);
      pooled5.touchHistory = closure_34.touchHistory;
      forEachAccumulated(pooled5, accumulateDirectDispatchesSingle$1);
      tmp116 = accumulate(tmp7, pooled5);
    }
    let flag = c35 && !tmp129;
    if (flag) {
      flag = "topTouchEnd" === arg0 || "topTouchCancel" === arg0;
      const tmp130 = "topTouchEnd" === arg0 || "topTouchCancel" === arg0;
    }
    if (flag) {
      const touches = responderIgnoreScroll.touches;
      flag = true;
      if (touches) {
        flag = true;
        if (0 !== touches.length) {
          let num13 = 0;
          flag = true;
          if (0 < touches.length) {
            while (true) {
              let target = touches[num13].target;
              let tmp133 = tmp6;
              if (null !== target) {
                tmp133 = tmp6;
                if (undefined !== target) {
                  tmp133 = tmp6;
                  if (0 !== target) {
                    let tmp139;
                    let flag2;
                    let tmp135 = getInstanceFromTag(target);
                    let tmp136 = c35;
                    let tmp137 = tmp135;
                    if (!tmp137) {
                      tmp139 = tmp137;
                      flag2 = false;
                    } else {
                      flag2 = true;
                      tmp139 = tmp135;
                      while (tmp136 !== tmp135) {
                        flag2 = true;
                        tmp139 = tmp135;
                        if (tmp136 === tmp135.alternate) {
                          break;
                        } else {
                          tmp135 = getParent$1(tmp135);
                          tmp137 = tmp135;
                        }
                      }
                    }
                    tmp133 = tmp139;
                    flag = false;
                    if (flag2) {
                      break;
                    }
                  }
                  break;
                }
              }
              let sum1 = num13 + 1;
              tmp6 = tmp133;
              num13 = sum1;
              flag = true;
              if (sum1 >= touches.length) {
                break;
              }
            }
          }
        }
      }
    }
    if (c35 && "topTouchCancel" === arg0) {
      responderTerminate = obj5.responderTerminate;
    } else {
      responderTerminate = null;
      if (flag) {
        responderTerminate = obj5.responderRelease;
      }
    }
    let tmp145 = tmp116;
    if (responderTerminate) {
      const pooled6 = closure_30.getPooled(responderTerminate, c35, responderIgnoreScroll, arg3);
      pooled6.touchHistory = closure_34.touchHistory;
      forEachAccumulated(pooled6, accumulateDirectDispatchesSingle$1);
      tmp145 = accumulate(tmp116, pooled6);
      changeResponder(null);
    }
    return tmp145;
  },
  GlobalResponderHandler: null,
  injection: obj7
};
obj7 = {
  injectGlobalResponderHandler(GlobalResponderHandler) {
    obj6.GlobalResponderHandler = GlobalResponderHandler;
  }
};
const obj8 = {};
let closure_41 = [];
let closure_42 = {};
let closure_43 = {};
const customBubblingEventTypes = get_BatchedBridge.ReactNativeViewConfigRegistry.customBubblingEventTypes;
const customDirectEventTypes = get_BatchedBridge.ReactNativeViewConfigRegistry.customDirectEventTypes;
let closure_39 = slice.call(["ResponderEventPlugin", "ReactNativeBridgeEventPlugin"]);
let result = recomputePluginOrdering();
const obj9 = { ResponderEventPlugin: obj6, ReactNativeBridgeEventPlugin: obj10 };
let flag = false;
let flag2 = false;
obj10 = {
  eventTypes: {},
  extractEvents(event, arg1, arg2, arg3) {
    if (null == arg1) {
      return null;
    } else {
      if (!customBubblingEventTypes[event]) {
        if (!customDirectEventTypes[event]) {
          const _Error = Error;
          throw Error("Unsupported top level event type \"" + event + "\" dispatched");
        }
      }
      let tmp3 = tmp22;
      const getPooled = SyntheticEvent.getPooled;
      if (!customBubblingEventTypes[event]) {
        tmp3 = tmp24;
      }
      const pooled = getPooled(tmp3, arg1, arg2, arg3);
      if (customBubblingEventTypes[event]) {
        if (null != pooled) {
          if (null != pooled.dispatchConfig.phasedRegistrationNames) {
            if (pooled.dispatchConfig.phasedRegistrationNames.skipBubbling) {
              const tmp16 = pooled && pooled.dispatchConfig.phasedRegistrationNames;
              if (tmp16) {
                traverseTwoPhase(pooled._targetInst, accumulateDirectionalDispatches, pooled, true);
              }
            }
          }
        }
        forEachAccumulated(pooled, accumulateTwoPhaseDispatchesSingle);
      } else if (customDirectEventTypes[event]) {
        forEachAccumulated(pooled, accumulateDirectDispatchesSingle);
      } else {
        return null;
      }
      return pooled;
    }
  }
};
let keys = Object.keys();
if (keys !== undefined) {
  flag2 = flag;
  let tmp16 = keys[tmp];
  while (tmp16 !== undefined) {
    let tmp29 = tmp16;
    if (!obj9.hasOwnProperty(tmp16)) {
      continue;
    } else {
      let tmp17 = obj9[tmp16];
      if (!obj8.hasOwnProperty(tmp16)) {
        if (obj8[tmp16]) {
          let _Error = Error;
          let str = "`.";
          let str2 = "EventPluginRegistry: Cannot inject two different event plugins using the same name, `";
          throw Error("EventPluginRegistry: Cannot inject two different event plugins using the same name, `" + (tmp16 + "`."));
        } else {
          obj8[tmp16] = tmp17;
          flag = true;
          let tmp19 = tmp17;
          continue;
        }
      } else {
        flag = tmp15;
        let tmp18 = tmp17;
      }
      continue;
    }
    continue;
  }
}
if (flag2) {
  let result1 = recomputePluginOrdering();
}
let map = new Map();
const map1 = new Map();
let c48 = false;
let c49 = null;
let closure_50 = {};
const RCTEventEmitter = get_BatchedBridge.RCTEventEmitter;
const obj11 = {
  receiveEvent(target, arg1, arg2) {
    _receiveRootNodeIDEvent(target, arg1, arg2);
  },
  receiveTouches(arg0, touches, arg2) {
    let length;
    let length2;
    if ("topTouchEnd" !== arg0) {
      let arr2;
      let num6;
      if ("topTouchCancel" !== arg0) {
        const items = [];
        let num = 0;
        arr2 = items;
        if (0 < arg2.length) {
          do {
            let arr = items.push(touches[arg2[num]]);
            num = num + 1;
            arr2 = items;
            length = arg2.length;
          } while (num < length);
        }
      }
      for (let num6 = 0; num6 < arr2.length; num6 = num6 + 1) {
        let tmp10 = arr2[num6];
        tmp10.changedTouches = arr2;
        tmp10.touches = touches;
        let target = tmp10.target;
        let tmp11 = null === target;
        if (!tmp11) {
          tmp11 = undefined === target;
        }
        if (!tmp11) {
          tmp11 = 1 > target;
        }
        let tmp13 = null;
        if (!tmp11) {
          tmp13 = target;
        }
        let tmp15 = _receiveRootNodeIDEvent(tmp13, arg0, tmp10);
      }
    }
    const items1 = [];
    let num2 = 0;
    if (0 < arg2.length) {
      do {
        let tmp2 = arg2[num2];
        let arr3 = items1.push(touches[tmp2]);
        touches[tmp2] = null;
        num2 = num2 + 1;
        length2 = arg2.length;
      } while (num2 < length2);
    }
    let num3 = 0;
    let num4 = 0;
    let num5 = 0;
    if (0 < touches.length) {
      do {
        let tmp4 = touches[num4];
        let sum = num3;
        if (null !== tmp4) {
          let tmp8 = +num3;
          sum = tmp8 + 1;
          touches[tmp8] = tmp4;
        }
        num4 = num4 + 1;
        num3 = sum;
        num5 = sum;
      } while (num4 < touches.length);
    }
    touches.length = num5;
    arr2 = items1;
  }
};
RCTEventEmitter.register(obj11);
getFiberCurrentPropsFromNode$1 = function getFiberCurrentPropsFromNode$1(_nativeTag) {
  const tmp = map1.get(_nativeTag._nativeTag) || null;
  return tmp;
};
getNodeFromInstance = function getNodeFromInstance(_dispatchInstances) {
  const stateNode = _dispatchInstances.stateNode;
  let nativeTag = stateNode._nativeTag;
  let publicInstance = stateNode;
  const tmp = undefined === nativeTag && null != stateNode.canonical;
  if (tmp) {
    nativeTag = stateNode.canonical.nativeTag;
    publicInstance = stateNode.canonical.publicInstance;
  }
  if (nativeTag) {
    return publicInstance;
  } else {
    const _Error = Error;
    throw Error("All native instances should have a tag.");
  }
};
const injection = obj6.injection;
const obj12 = {
  onChange(arg0, stateNode, arg2) {
    if (null !== stateNode) {
      const UIManager2 = get_BatchedBridge.UIManager;
      UIManager2.setJSResponder(stateNode.stateNode._nativeTag, arg2);
    } else {
      const UIManager = get_BatchedBridge.UIManager;
      UIManager.clearJSResponder();
    }
  }
};
let result2 = injection.injectGlobalResponderHandler(obj12);
let closure_51 = {};
let c52 = null;
let c53 = 0;
let closure_54 = { unsafelyIgnoreFunctions: true };
let closure_55 = (() => {
  class ReactNativeFiberHostComponent {
    constructor(_nativeTag, viewConfig) {
      this._internalFiberInstanceHandleDEV = undefined;
      this.viewConfig = undefined;
      this._nativeTag = _nativeTag;
      this._children = [];
      this.viewConfig = viewConfig;
    }
  }
  const prototype = ReactNativeFiberHostComponent.prototype;
  prototype.blur = function() {
    const TextInputState = closure_1_0.TextInputState;
    TextInputState.blurTextInput(this);
  };
  prototype.focus = function() {
    const TextInputState = closure_1_0.TextInputState;
    TextInputState.focusTextInput(this);
  };
  prototype.measure = function(arg0) {
    const UIManager = closure_1_0.UIManager;
    UIManager.measure(this._nativeTag, mountSafeCallback_NOT_REALLY_SAFE(this, arg0));
  };
  prototype.measureInWindow = function(arg0) {
    const UIManager = closure_1_0.UIManager;
    UIManager.measureInWindow(this._nativeTag, mountSafeCallback_NOT_REALLY_SAFE(this, arg0));
  };
  prototype.measureLayout = function(_nativeTag, arg1, arg2) {
    const self = this;
    if ("number" !== typeof _nativeTag) {
      if (_nativeTag._nativeTag) {
        _nativeTag = _nativeTag._nativeTag;
      }
    }
    if (null != _nativeTag) {
      const UIManager = closure_1_0.UIManager;
      const _nativeTag2 = self._nativeTag;
      const measureLayout = UIManager.measureLayout;
      const tmp4 = mountSafeCallback_NOT_REALLY_SAFE(self, arg2);
      measureLayout(_nativeTag2, _nativeTag, tmp4, mountSafeCallback_NOT_REALLY_SAFE(self, arg1));
    }
  };
  prototype.setNativeProps = function(arg0) {
    const self = this;
    const tmp = diffProperties(null, closure_1_51, arg0, this.viewConfig.validAttributes);
    if (null != tmp) {
      const UIManager = closure_1_0.UIManager;
      UIManager.updateView(self._nativeTag, self.viewConfig.uiViewClassName, tmp);
    }
  };
  return ReactNativeFiberHostComponent;
})();
({ unstable_scheduleCallback: closure_56, unstable_cancelCallback: closure_57, unstable_shouldYield: closure_58, unstable_requestPaint: closure_59, unstable_now: closure_60, unstable_ImmediatePriority: closure_61, unstable_UserBlockingPriority: closure_62, unstable_NormalPriority: closure_63, unstable_IdlePriority: closure_64, log: closure_65, unstable_setDisableYieldValue: closure_66 } = module_294);
let closure_67 = null;
let __REACT_DEVTOOLS_GLOBAL_HOOK__2 = null;
if (Math.clz32) {
  const _Math = Math;
  clz32Fallback = Math.clz32;
}
let c72 = 256;
let c73 = 4194304;
const obj13 = {
  getInspectorDataForInstance: undefined,
  getInspectorDataForViewTag() {
    throw Error("getInspectorDataForViewTag() is not available in production");
  },
  getInspectorDataForViewAtPoint() {
    throw Error("getInspectorDataForViewAtPoint() is not available in production.");
  }
};
let get = get_BatchedBridge.ReactNativeViewConfigRegistry.get;
let c75 = 3;
let c78 = 0;
let closure_79 = { $$typeof: forResult, Provider: null, Consumer: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
let closure_80 = [];
let c81 = -1;
let closure_82 = {};
const weakMap = new WeakMap();
let ref = createCursor(null);
const ref2 = createCursor(null);
const ref3 = createCursor(null);
const ref4 = createCursor(null);
let c88 = null;
if ("function" === typeof Object.is) {
  let _Object = Object;
  is = Object.is;
}
const ref5 = createCursor(null);
let c91 = null;
let c92 = null;
let closure_93 = "undefined" !== typeof AbortController ? AbortController : (function() {
  let closure_0 = [];
  const signal = {
    aborted: false,
    addEventListener(arg0, arg1) {
      closure_0.push(arg1);
    }
  };
  this.signal = signal;
  this.abort = () => {
    obj.aborted = true;
    const item = closure_0.forEach((fn) => fn());
  };
});
({ unstable_scheduleCallback: closure_94, unstable_NormalPriority: closure_95 } = module_294);
let closure_96 = { $$typeof: forResult, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
let c97 = null;
let c98 = null;
let c99 = false;
let c100 = false;
let c101 = false;
let c102 = 0;
let c103 = null;
let c104 = 0;
let c105 = 0;
let c106 = null;
let S = __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S;
__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.S = (arg0, arg1) => {
  const tmp = "object" === typeof arg1 && null !== arg1 && "function" === typeof arg1.then;
  if (tmp) {
    entangleAsyncAction(undefined, arg1);
  }
  if (null !== S) {
    S(arg0, arg1);
  }
};
const ref6 = createCursor(null);
let closure_110 = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`.");
let closure_111 = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.");
let closure_112 = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary.");
let closure_113 = {
  then() {

  }
};
let c114 = null;
let closure_115 = [];
let c116 = 0;
let c117 = 0;
let c118 = false;
let c119 = false;
const ref7 = createCursor(null);
const ref8 = createCursor(0);
let c122 = 0;
let c123 = null;
let c124 = null;
let c125 = null;
let c126 = false;
let c127 = false;
let c128 = false;
let c129 = 0;
let c130 = null;
let c131 = 0;
let H = { readContext, use, useCallback: throwInvalidHookError, useContext: throwInvalidHookError, useEffect: throwInvalidHookError, useImperativeHandle: throwInvalidHookError, useLayoutEffect: throwInvalidHookError, useInsertionEffect: throwInvalidHookError, useMemo: throwInvalidHookError, useReducer: throwInvalidHookError, useRef: throwInvalidHookError, useState: throwInvalidHookError, useDebugValue: throwInvalidHookError, useDeferredValue: throwInvalidHookError, useTransition: throwInvalidHookError, useSyncExternalStore: throwInvalidHookError, useId: throwInvalidHookError, useHostTransitionStatus: throwInvalidHookError, useFormState: throwInvalidHookError, useActionState: throwInvalidHookError, useOptimistic: throwInvalidHookError, useMemoCache: throwInvalidHookError, useCacheRefresh: throwInvalidHookError };
let closure_133 = {
  readContext,
  use,
  useCallback(arg0, arg1) {
    const items = [arg0, ];
    let tmp2 = null;
    const tmp = mountWorkInProgressHook();
    if (undefined !== arg1) {
      tmp2 = arg1;
    }
    items[1] = tmp2;
    tmp.memoizedState = items;
    return arg0;
  },
  useContext: readContext,
  useEffect: mountEffect,
  useImperativeHandle(queue, c113, arr) {
    let combined = null;
    if (null !== arr) {
      combined = null;
      if (undefined !== arr) {
        const items = [queue];
        combined = arr.concat(items);
      }
    }
    mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, c113, queue), combined);
  },
  useLayoutEffect(arg0, arg1) {
    mountEffectImpl(4194308, 4, arg0, arg1);
  },
  useInsertionEffect(arg0, arg1) {
    mountEffectImpl(4, 2, arg0, arg1);
  },
  useMemo(fn, arg1) {
    let tmp2 = null;
    const tmp = mountWorkInProgressHook();
    if (undefined !== arg1) {
      tmp2 = arg1;
    }
    const tmp3 = fn();
    const tmp4 = c128;
    if (tmp4) {
      setIsStrictModeForDevtools(true);
      try {
        fn();
        setIsStrictModeForDevtools(false);
      } catch (tmp10) {
        setIsStrictModeForDevtools(false);
        throw tmp10;
      }
    }
    const items = [tmp3, tmp2];
    tmp.memoizedState = items;
    return tmp3;
  },
  useReducer(lastRenderedReducer, arg1, fn) {
    let bindResult;
    let tmp2;
    const tmp = mountWorkInProgressHook();
    if (undefined !== fn) {
      const tmp5 = fn(arg1);
      tmp2 = tmp5;
      if (c128) {
        setIsStrictModeForDevtools(true);
        try {
          fn(arg1);
          setIsStrictModeForDevtools(false);
          tmp2 = tmp5;
        } catch (tmp13) {
          setIsStrictModeForDevtools(false);
          throw tmp13;
        }
      }
    } else {
      tmp2 = arg1;
    }
    tmp.baseState = tmp2;
    tmp.memoizedState = tmp2;
    const obj = { pending: null, lanes: 0, dispatch: bindResult, lastRenderedReducer, lastRenderedState: tmp2 };
    tmp.queue = obj;
    bindResult = dispatchReducerAction.bind(null, c123, obj);
    const items = [tmp.memoizedState, bindResult];
    return items;
  },
  useRef(current) {
    const obj = { current };
    mountWorkInProgressHook().memoizedState = obj;
    return obj;
  },
  useState(arg0) {
    const tmp = mountStateImpl(arg0);
    const queue = tmp.queue;
    const bindResult = dispatchSetState.bind(null, c123, queue);
    queue.dispatch = bindResult;
    const items = [tmp.memoizedState, bindResult];
    return items;
  },
  useDebugValue: mountDebugValue,
  useDeferredValue(arg0, arg1) {
    return mountDeferredValueImpl(mountWorkInProgressHook(), arg0, arg1);
  },
  useTransition() {
    const bindResult = startTransition.bind(null, c123, mountStateImpl(false).queue, true, false);
    mountWorkInProgressHook().memoizedState = bindResult;
    const items = [false, bindResult];
    return items;
  },
  useSyncExternalStore(bindResult1, getSnapshot) {
    const tmp2 = mountWorkInProgressHook();
    const tmp3 = getSnapshot();
    if (null === c158) {
      const _Error = Error;
      throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
    } else {
      if (0 === (c160 & 124)) {
        pushStoreConsistencyCheck(_null3, getSnapshot, tmp3);
      }
      tmp2.memoizedState = tmp3;
      const obj = { value: tmp3, getSnapshot };
      tmp2.queue = obj;
      const items = [bindResult1];
      mountEffect(subscribeToStore.bind(null, _null3, obj, bindResult1), items);
      _null3.flags = _null3.flags | 2048;
      const tmp16 = createEffectInstance();
      pushSimpleEffect(9, tmp16, updateStoreInstance.bind(null, _null3, obj, tmp3, getSnapshot), null);
      return tmp3;
    }
  },
  useId() {
    let closure_131 = str + 1;
    const tmp = mountWorkInProgressHook();
    const text = `${`«${c158.identifierPrefix}` + "r" + str.toString(32)}»`;
    tmp.memoizedState = text;
    return `${`«${c158.identifierPrefix}` + "r" + (+closure_131).toString(32)}»`;
  },
  useHostTransitionStatus,
  useFormState: mountActionState,
  useActionState: mountActionState,
  useOptimistic(baseState) {
    let bindResult;
    const tmp = mountWorkInProgressHook();
    tmp.baseState = baseState;
    tmp.memoizedState = baseState;
    const obj = { pending: null, lanes: 0, dispatch: bindResult, lastRenderedReducer: null, lastRenderedState: null };
    tmp.queue = obj;
    bindResult = dispatchOptimisticSetState.bind(null, c123, true, obj);
    const items = [baseState, bindResult];
    return items;
  },
  useMemoCache,
  useCacheRefresh() {
    const tmp = mountWorkInProgressHook();
    const bindResult = refreshCache.bind(null, c123);
    tmp.memoizedState = bindResult;
    return bindResult;
  }
};
let closure_134 = {
  readContext,
  use,
  useCallback: updateCallback,
  useContext: readContext,
  useEffect: updateEffect,
  useImperativeHandle: updateImperativeHandle,
  useInsertionEffect: updateInsertionEffect,
  useLayoutEffect: updateLayoutEffect,
  useMemo: updateMemo,
  useReducer: updateReducer,
  useRef: updateRef,
  useState() {
    return updateReducer(basicStateReducer);
  },
  useDebugValue: mountDebugValue,
  useDeferredValue(arg0, arg1) {
    return updateDeferredValueImpl(updateWorkInProgressHook(), _null4.memoizedState, arg0, arg1);
  },
  useTransition() {
    const first = updateReducer(basicStateReducer)[0];
    let tmp2 = first;
    memoizedState = updateWorkInProgressHook().memoizedState;
    if ("boolean" !== typeof first) {
      tmp2 = useThenable(first);
    }
    const items = [tmp2, memoizedState];
    return items;
  },
  useSyncExternalStore: updateSyncExternalStore,
  useId: updateId,
  useHostTransitionStatus,
  useFormState: updateActionState,
  useActionState: updateActionState,
  useOptimistic(arg0, arg1) {
    return updateOptimisticImpl(updateWorkInProgressHook(), undefined, arg0, arg1);
  },
  useMemoCache,
  useCacheRefresh: updateRefresh
};
const H2 = {
  readContext,
  use,
  useCallback: updateCallback,
  useContext: readContext,
  useEffect: updateEffect,
  useImperativeHandle: updateImperativeHandle,
  useInsertionEffect: updateInsertionEffect,
  useLayoutEffect: updateLayoutEffect,
  useMemo: updateMemo,
  useReducer: rerenderReducer,
  useRef: updateRef,
  useState() {
    return rerenderReducer(basicStateReducer);
  },
  useDebugValue: mountDebugValue,
  useDeferredValue(arg0, arg1) {
    let tmp7;
    const tmp = updateWorkInProgressHook();
    if (null === _null4) {
      tmp7 = mountDeferredValueImpl(tmp, arg0, arg1);
    } else {
      tmp7 = updateDeferredValueImpl(tmp, _null4.memoizedState, arg0, arg1);
    }
    return tmp7;
  },
  useTransition() {
    const first = rerenderReducer(basicStateReducer)[0];
    let tmp2 = first;
    memoizedState = updateWorkInProgressHook().memoizedState;
    if ("boolean" !== typeof first) {
      tmp2 = useThenable(first);
    }
    const items = [tmp2, memoizedState];
    return items;
  },
  useSyncExternalStore: updateSyncExternalStore,
  useId: updateId,
  useHostTransitionStatus,
  useFormState: rerenderActionState,
  useActionState: rerenderActionState,
  useOptimistic(baseState, arg1) {
    const tmp = updateWorkInProgressHook();
    if (null !== c124) {
      return updateOptimisticImpl(tmp, undefined, baseState, arg1);
    } else {
      tmp.baseState = baseState;
      const items = [baseState, tmp.queue.dispatch];
      return items;
    }
  },
  useMemoCache,
  useCacheRefresh: updateRefresh
};
let c136 = null;
let c137 = 0;
let closure_138 = createChildReconciler(true);
let closure_139 = createChildReconciler(false);
let closure_140 = createCursor(null);
let c141 = null;
let closure_142 = createCursor(0);
const updater = {
  enqueueSetState(_reactInternals, payload, callback) {
    _reactInternals = _reactInternals._reactInternals;
    const tmp = requestUpdateLane(_reactInternals);
    const tmp2 = createUpdate(tmp);
    tmp2.payload = payload;
    const tmp3 = undefined !== callback && null !== callback;
    if (tmp3) {
      tmp2.callback = callback;
    }
    const tmp5 = enqueueUpdate(_reactInternals, tmp2, tmp);
    if (null !== tmp5) {
      scheduleUpdateOnFiber(tmp5, _reactInternals, tmp);
      entangleTransitions(tmp5, _reactInternals, tmp);
    }
  },
  enqueueReplaceState(_reactInternals, payload, callback) {
    _reactInternals = _reactInternals._reactInternals;
    const tmp = requestUpdateLane(_reactInternals);
    const tmp2 = createUpdate(tmp);
    tmp2.tag = 1;
    tmp2.payload = payload;
    const tmp3 = undefined !== callback && null !== callback;
    if (tmp3) {
      tmp2.callback = callback;
    }
    const tmp5 = enqueueUpdate(_reactInternals, tmp2, tmp);
    if (null !== tmp5) {
      scheduleUpdateOnFiber(tmp5, _reactInternals, tmp);
      entangleTransitions(tmp5, _reactInternals, tmp);
    }
  },
  enqueueForceUpdate(_reactInternals, callback) {
    _reactInternals = _reactInternals._reactInternals;
    const tmp = requestUpdateLane(_reactInternals);
    const tmp2 = createUpdate(tmp);
    tmp2.tag = 2;
    const tmp3 = undefined !== callback && null !== callback;
    if (tmp3) {
      tmp2.callback = callback;
    }
    const tmp5 = enqueueUpdate(_reactInternals, tmp2, tmp);
    if (null !== tmp5) {
      scheduleUpdateOnFiber(tmp5, _reactInternals, tmp);
      entangleTransitions(tmp5, _reactInternals, tmp);
    }
  }
};
let closure_144 = "function" === typeof reportError ? reportError : (function(message) {
  if ("object" === typeof window) {
    const _window = window;
    if ("function" === typeof window.ErrorEvent) {
      const _window2 = window;
      const obj = { bubbles: true, cancelable: true };
      if ("object" === typeof message) {
        if (null !== message) {
          let StringResult;
          if ("string" === typeof message.message) {
            const _String2 = String;
            StringResult = String(message.message);
          }
          obj.message = StringResult;
          obj.error = message;
          const prototype = ErrorEvent.prototype;
          const self = this;
          const self2 = this;
          const errorEvent = new ErrorEvent("error", obj);
          const _window3 = window;
        }
      }
      const _String = String;
      StringResult = String(message);
    }
    const _console = console;
    console.error(message);
  }
  if ("object" === typeof process) {
    const _process = process;
    if ("function" === typeof process.emit) {
      const _process2 = process;
      process.emit("uncaughtException", message);
    }
  }
});
let closure_145 = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue.");
let c146 = false;
let memoizedState = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
let c148 = false;
let c149 = false;
let closure_150 = "function" === typeof WeakSet ? WeakSet : Set;
let c151 = null;
let c152 = null;
let c153 = false;
let c154 = 8192;
const A = {
  getCacheForType(fn) {
    const tmp = readContext(closure_96);
    const data = tmp.data;
    let value = data.get(fn);
    if (undefined === value) {
      const tmp3 = fn();
      const data2 = tmp.data;
      const result = data2.set(fn, tmp3);
      value = tmp3;
    }
    return value;
  }
};
let closure_156 = "function" === typeof WeakMap ? WeakMap : Map;
let c157 = 0;
let c158 = null;
let c159 = null;
let c160 = 0;
let c161 = 0;
let c162 = null;
let c163 = false;
let c164 = false;
let c165 = false;
let c166 = 0;
let c167 = 0;
let c168 = 0;
let c169 = 0;
let c170 = 0;
let c171 = 0;
let c172 = 0;
let c173 = null;
let c174 = null;
let c175 = false;
let c176 = 0;
let c178 = null;
let c179 = null;
let c180 = 0;
let c181 = null;
let c182 = null;
let c183 = 0;
let c184 = 0;
let c185 = null;
let c186 = null;
let c187 = 0;
let c188 = null;
const version = react.version;
if ("19.1.0" !== version) {
  let _Error3 = Error;
  let str4 = "\n  - react-native-renderer:  19.1.0\nLearn more: https://react.dev/warnings/version-mismatch";
  let str5 = "Incompatible React versions: The \"react\" and \"react-native-renderer\" packages must have the exact same version. Instead got:\n  - react:                  ";
  throw Error("Incompatible React versions: The \"react\" and \"react-native-renderer\" packages must have the exact same version. Instead got:\n  - react:                  " + (version + "\n  - react-native-renderer:  19.1.0\nLearn more: https://react.dev/warnings/version-mismatch"));
} else if ("function" !== typeof get_BatchedBridge.ReactFiberErrorDialog.showErrorDialog) {
  let _Error2 = Error;
  let str3 = "Expected ReactFiberErrorDialog.showErrorDialog to be a function.";
  throw Error("Expected ReactFiberErrorDialog.showErrorDialog to be a function.");
} else {
  batchedUpdatesImpl = function batchedUpdatesImpl(fn, arg1) {
    closure_157 = closure_157 | 1;
    try {
      closure_157 = tmp2;
      const tmp3 = fn(arg1);
      if (0 === closure_157) {
        let closure_177 = closure_60() + 500;
        flushSyncWorkAcrossRoots_impl(0, true);
      }
      return tmp3;
    } catch (tmp8) {
      closure_157 = tmp;
      if (0 === closure_157) {
        closure_177 = closure_60() + 500;
        flushSyncWorkAcrossRoots_impl(0, true);
      }
      throw tmp8;
    }
  };
  const _Map = Map;
  let self = this;
  let self2 = this;
  const map2 = new Map();
  let tmp31 = map2;
  const obj26 = { bundleType: 0, version: "19.1.0", rendererPackageName: "react-native-renderer", currentDispatcherRef: __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, reconcilerVersion: "19.1.0" };
  if (null !== obj13) {
    let tmp26 = obj26;
    tmp32.rendererConfig = obj13;
  }
  if ("undefined" !== typeof globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
    __REACT_DEVTOOLS_GLOBAL_HOOK__2 = globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__.isDisabled) {
      let tmp28 = __REACT_DEVTOOLS_GLOBAL_HOOK__2;
      if (tmp27.supportsFiber) {
        closure_67 = __REACT_DEVTOOLS_GLOBAL_HOOK__2.inject(obj26);
      }
    }
  }
  exports.createPortal = function(arg0, arg1) {
    let tmp2 = null;
    const tmp = createPortal$1;
    if (2 < arguments.length) {
      tmp2 = null;
      if (undefined !== arguments[2]) {
        tmp2 = arguments[2];
      }
    }
    return tmp(arg0, arg1, null, tmp2);
  };
  exports.dispatchCommand = (_nativeTag, setNativeRefreshing, items) => {
    if (null != _nativeTag._nativeTag) {
      _nativeTag = _nativeTag._nativeTag;
    } else {
      _nativeTag = get_BatchedBridge.getNativeTagFromPublicInstance(_nativeTag);
    }
    if (null != _nativeTag) {
      const nodeFromPublicInstance = get_BatchedBridge.getNodeFromPublicInstance(_nativeTag);
      if (null != nodeFromPublicInstance) {
        globalThis.nativeFabricUIManager.dispatchCommand(nodeFromPublicInstance, setNativeRefreshing, items);
      } else {
        const UIManager = get_BatchedBridge.UIManager;
        const result = UIManager.dispatchViewManagerCommand(_nativeTag, setNativeRefreshing, items);
      }
    }
  };
  exports.findHostInstance_DEPRECATED = (canonical) => {
    let tmp = null;
    if (null != canonical) {
      let publicInstance;
      if (canonical.canonical) {
        if (canonical.canonical.publicInstance) {
          publicInstance = canonical.canonical.publicInstance;
        }
        tmp = publicInstance;
      }
      publicInstance = canonical;
      if (!canonical._nativeTag) {
        publicInstance = findHostInstance(canonical);
      }
    }
    return tmp;
  };
  exports.findNodeHandle = (_nativeTag) => {
    if (null == _nativeTag) {
      return null;
    } else if ("number" === typeof _nativeTag) {
      return _nativeTag;
    } else if (_nativeTag._nativeTag) {
      return _nativeTag._nativeTag;
    } else {
      if (null != _nativeTag.canonical) {
        if (null != _nativeTag.canonical.nativeTag) {
          return _nativeTag.canonical.nativeTag;
        }
      }
      const nativeTagFromPublicInstance = get_BatchedBridge.getNativeTagFromPublicInstance(_nativeTag);
      if (nativeTagFromPublicInstance) {
        return nativeTagFromPublicInstance;
      } else {
        const tmp4 = findHostInstance(_nativeTag);
        let tmp5 = tmp4;
        if (null != tmp4) {
          if (null != tmp4._nativeTag) {
            _nativeTag = tmp4._nativeTag;
          } else {
            _nativeTag = get_BatchedBridge.getNativeTagFromPublicInstance(tmp4);
          }
          tmp5 = _nativeTag;
        }
        return tmp5;
      }
    }
  };
  class SyntheticEvent {
    constructor(dispatchConfig, _targetInst, nativeEvent, target) {
      let defaultPrevented;
      const self = this;
      this.dispatchConfig = dispatchConfig;
      this._targetInst = _targetInst;
      this.nativeEvent = nativeEvent;
      this._dispatchListeners = null;
      this._dispatchInstances = null;
      const Interface = this.constructor.Interface;
      for (const key10012 in Interface) {
        if (!Interface.hasOwnProperty(key10012)) {
          continue;
        } else {
          let tmp = Interface[key10012];
          if (tmp) {
            self[key10012] = tmp(nativeEvent);
            continue;
          } else {
            if ("target" === key10012) {
              self.target = target;
              continue;
            } else {
              self[key10012] = nativeEvent[key10012];
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      if (null != nativeEvent.defaultPrevented) {
        defaultPrevented = nativeEvent.defaultPrevented;
      } else {
        defaultPrevented = false === nativeEvent.returnValue;
      }
      self.isDefaultPrevented = defaultPrevented ? functionThatReturnsTrue : functionThatReturnsFalse;
      self.isPropagationStopped = functionThatReturnsFalse;
      return self;
    }
  }
  exports.render = function(arg0, containerTag, arg2, onUncaughtError) {
    let value = map2.get(containerTag);
    if (!value) {
      onUncaughtError = nativeOnUncaughtError;
      let onCaughtError = nativeOnCaughtError;
      let onRecoverableError = defaultOnRecoverableError;
      const tmp2 = onUncaughtError && undefined !== onUncaughtError.onUncaughtError;
      if (tmp2) {
        onUncaughtError = onUncaughtError.onUncaughtError;
      }
      const tmp3 = onUncaughtError && undefined !== onUncaughtError.onCaughtError;
      if (tmp3) {
        onCaughtError = onUncaughtError.onCaughtError;
      }
      const tmp4 = onUncaughtError && undefined !== onUncaughtError.onRecoverableError;
      if (tmp4) {
        onRecoverableError = onUncaughtError.onRecoverableError;
      }
      const prototype = FiberRootNode.prototype;
      const self = this;
      const self2 = this;
      const obj = { containerTag, publicInstance: null };
      const tmp12 = new FiberRootNode(obj, 0, false, "", onUncaughtError, onCaughtError, onRecoverableError, null);
      const tmp17 = createFiberImplClass(3, null, null, 0);
      tmp12.current = tmp17;
      tmp17.stateNode = tmp12;
      const tmp19 = createCache();
      tmp19.refCount = tmp19.refCount + 1;
      tmp12.pooledCache = tmp19;
      tmp19.refCount = tmp19.refCount + 1;
      const obj2 = { element: null, isDehydrated: false, cache: tmp19 };
      tmp17.memoizedState = obj2;
      initializeUpdateQueue(tmp17);
      const result = map2.set(containerTag, tmp12);
      value = tmp12;
    }
    updateContainer(arg0, value, undefined, arg2);
    const current = value.current;
    let stateNode = null;
    if (current.child) {
      const tag = current.child.tag;
      if (27 !== tag) {
        if (5 !== tag) {
          stateNode = current.child.stateNode;
        }
      }
      stateNode = getPublicInstance(current.child.stateNode);
    }
    return stateNode;
  };
  exports.sendAccessibilityEvent = (_nativeTag, arg1) => {
    if (null != _nativeTag._nativeTag) {
      _nativeTag = _nativeTag._nativeTag;
    } else {
      _nativeTag = get_BatchedBridge.getNativeTagFromPublicInstance(_nativeTag);
    }
    if (null != _nativeTag) {
      const nodeFromPublicInstance = get_BatchedBridge.getNodeFromPublicInstance(_nativeTag);
      if (null != nodeFromPublicInstance) {
        const result = globalThis.nativeFabricUIManager.sendAccessibilityEvent(nodeFromPublicInstance, arg1);
      } else {
        const result1 = get_BatchedBridge.legacySendAccessibilityEvent(_nativeTag, arg1);
      }
    }
  };
  exports.unmountComponentAtNode = unmountComponentAtNode;
  exports.unmountComponentAtNodeAndRemoveContainer = (arg0) => {
    unmountComponentAtNode(arg0);
    const UIManager = get_BatchedBridge.UIManager;
    UIManager.removeRootView(arg0);
  };
  exports.unstable_batchedUpdates = batchedUpdates$1;
}
