// Module ID: 364
// Function ID: 5268
// Dependencies: [322, 321, 351, 348, 333, 339, 329, 340]

// Module 364
import _mod321 from "module_321" /* 321 */;
import flushValue2 from "flushValue" /* 329 */;
import _mod333 from "module_333" /* 333 */;
import _mod339 from "module_339" /* 339 */;
import _mod340 from "module_340" /* 340 */;
import _mod348 from "module_348" /* 348 */;
import unstable_createAnimatedComponentWithAllowlist2 from "unstable_createAnimatedComponentWithAllowlist" /* 351 */;
import attachNativeEventImpl from "attachNativeEventImpl" /* 322 */;

let _false;

function mockAnimationStart(arg0) {
  c0 = arg0;
  return (arg0) => {
    let closure_0;
    let fn = arg0;
    _false = arg0;
    if (arg0 != null) {
      fn = function() {
        const tmp2 = c0;
        if (tmp2) {
          const _console = console;
          console.warn("Ignoring recursive animation callback when running mock animations");
        } else {
          c0 = true;
          try {
            const items = [];
            HermesBuiltin.arraySpread(items, arguments, 0);
            HermesBuiltin.apply(closure_0, items, undefined);
            c0 = false;
          } catch (tmp11) {
            c0 = false;
            throw tmp11;
          }
        }
      };
    }
    _false(fn);
  };
}
const module_321 = _interopDefault(_mod321);
const unstable_createAnimatedComponentWithAllowlist = _interopDefault(unstable_createAnimatedComponentWithAllowlist2);
const module_348 = _interopDefault(_mod348);
const module_333 = _interopDefault(_mod333);
const module_339 = _interopDefault(_mod339);
const flushValue = _interopDefault(flushValue2);
let c0 = false;
let closure_1 = {
  start() {

  },
  stop() {

  },
  reset() {

  },
  _startNativeLoop() {

  },
  _isUsingNativeDriver() {
    return false;
  }
};
function mockCompositeAnimation(items) {
  let obj = {};
  const merged = Object.assign(closure_1);
  obj["start"] = mockAnimationStart((fn) => {
    const item = items.forEach((start) => start.start());
    if (fn != null) {
      const obj = { finished: true };
      fn(obj);
    }
  });
  return obj;
}
const obj2 = {
  Value: flushValue.default,
  ValueXY: _mod340,
  Color: module_348.default,
  Interpolation: module_333.default,
  Node: module_339.default,
  decay(arg0, arg1) {
    return closure_1;
  },
  timing(current, arg1) {
    const toValue = arg1;
    let obj = {};
    const merged = Object.assign(current);
    obj["start"] = mockAnimationStart((fn) => {
      current.setValue(toValue.toValue);
      if (fn != null) {
        const obj = { finished: true };
        fn(obj);
      }
    });
    return obj;
  },
  spring(current2, arg1) {
    const toValue = arg1;
    let obj = {};
    const merged = Object.assign(current2);
    obj["start"] = mockAnimationStart((fn) => {
      current2.setValue(toValue.toValue);
      if (fn != null) {
        const obj = { finished: true };
        fn(obj);
      }
    });
    return obj;
  },
  add: module_321.default.add,
  subtract: module_321.default.subtract,
  divide: module_321.default.divide,
  multiply: module_321.default.multiply,
  modulo: module_321.default.modulo,
  diffClamp: module_321.default.diffClamp,
  delay(arg0) {
    return closure_1;
  },
  sequence(items) {
    return mockCompositeAnimation(items);
  },
  parallel(items, arg1) {
    return mockCompositeAnimation(items);
  },
  stagger(arg0, items) {
    return mockCompositeAnimation(items);
  },
  loop(arg0) {
    if (arguments.length > 1) {
      const iterations = {}.iterations;
      return closure_1;
    }
  },
  event: module_321.default.event,
  createAnimatedComponent: unstable_createAnimatedComponentWithAllowlist.default,
  attachNativeEvent: attachNativeEventImpl.attachNativeEventImpl,
  forkEvent: module_321.default.forkEvent,
  unforkEvent: module_321.default.unforkEvent,
  Event: attachNativeEventImpl.AnimatedEvent
};

export default obj2;
