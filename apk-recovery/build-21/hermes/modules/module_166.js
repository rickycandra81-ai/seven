// Module ID: 166
// Function ID: 2031
// Dependencies: [8, 9, 167, 168]

// Module 166
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import module_167 from "module_167" /* 167 */;
import module_168 from "module_168" /* 168 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const tmp3 = (() => {
  class Event {
    constructor(arg0, bubbles) {
      const self = this;
      Event.default(this, Event);
      this._defaultPrevented = false;
      this._timeStamp = performance.now();
      this[module_168.COMPOSED_PATH_KEY] = [];
      this[module_168.CURRENT_TARGET_KEY] = null;
      this[module_168.EVENT_PHASE_KEY] = Event.NONE;
      this[module_168.IN_PASSIVE_LISTENER_FLAG_KEY] = false;
      this[module_168.IS_TRUSTED_KEY] = false;
      this[module_168.STOP_IMMEDIATE_PROPAGATION_FLAG_KEY] = false;
      this[module_168.STOP_PROPAGATION_FLAG_KEY] = false;
      this[module_168.TARGET_KEY] = null;
      if (arguments.length < 1) {
        const _TypeError2 = TypeError;
        const prototype2 = TypeError.prototype;
        const self4 = this;
        const self5 = this;
        const typeError = new TypeError("Failed to construct 'Event': 1 argument required, but only 0 present.");
        throw typeError;
      } else {
        if (bubbles != null) {
          if (typeof bubbles !== "object") {
            if (typeof bubbles !== "function") {
              const _TypeError = TypeError;
              const self2 = this;
              const self3 = this;
              const typeError1 = new TypeError("Failed to construct 'Event': The provided value is not of type 'EventInit'.");
              throw typeError1;
            }
          }
        }
        const _String = String;
        self._type = String(arg0);
        bubbles = undefined;
        const _Boolean = Boolean;
        if (bubbles != null) {
          bubbles = bubbles.bubbles;
        }
        self._bubbles = _Boolean(bubbles);
        let cancelable;
        const _Boolean2 = Boolean;
        if (bubbles != null) {
          cancelable = bubbles.cancelable;
        }
        self._cancelable = _Boolean2(cancelable);
        let composed;
        const _Boolean3 = Boolean;
        if (bubbles != null) {
          composed = bubbles.composed;
        }
        self._composed = _Boolean3(composed);
      }
    }
  }
  const items = [, , , , , , , , , , , , , ];
  const obj = {
    key: "bubbles",
    get() {
      return this._bubbles;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "cancelable",
    get() {
      return this._cancelable;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "composed",
    get() {
      return this._composed;
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "currentTarget",
    get() {
      return module_168.getCurrentTarget(this);
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "defaultPrevented",
    get() {
      return this._defaultPrevented;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "eventPhase",
    get() {
      return module_168.getEventPhase(this);
    }
  };
  items[5] = obj6;
  const obj7 = {
    key: "isTrusted",
    get() {
      return module_168.getIsTrusted(this);
    }
  };
  items[6] = obj7;
  const obj8 = {
    key: "target",
    get() {
      return module_168.getTarget(this);
    }
  };
  items[7] = obj8;
  const obj9 = {
    key: "timeStamp",
    get() {
      return this._timeStamp;
    }
  };
  items[8] = obj9;
  const obj10 = {
    key: "type",
    get() {
      return this._type;
    }
  };
  items[9] = obj10;
  const entry = {
    key: "composedPath",
    value: function composedPath() {
      const composedPath = module_168.getComposedPath(this);
      return composedPath.slice();
    }
  };
  items[10] = entry;
  const entry1 = {
    key: "preventDefault",
    value: function preventDefault() {
      const self = this;
      if (this._cancelable) {
        if (module_168.getInPassiveListenerFlag(self)) {
          const _console = console;
          const _Error = Error;
          const self2 = this;
          const self3 = this;
          const error1 = new Error("Unable to preventDefault inside passive event listener invocation.");
          error(error1);
        } else {
          self._defaultPrevented = true;
        }
      }
    }
  };
  items[11] = entry1;
  const entry2 = {
    key: "stopImmediatePropagation",
    value: function stopImmediatePropagation() {
      const result = module_168.setStopPropagationFlag(this, true);
      const result1 = module_168.setStopImmediatePropagationFlag(this, true);
    }
  };
  items[12] = entry2;
  const entry3 = {
    key: "stopPropagation",
    value: function stopPropagation() {
      const result = module_168.setStopPropagationFlag(this, true);
    }
  };
  items[13] = entry3;
  return _createClass.default(Event, items);
})();
let closure_3 = tmp3;
Object.defineProperty(tmp3, "NONE", { enumerable: true, value: 0 });
Object.defineProperty(tmp3.prototype, "NONE", { enumerable: true, value: 0 });
Object.defineProperty(tmp3, "CAPTURING_PHASE", { enumerable: true, value: 1 });
Object.defineProperty(tmp3.prototype, "CAPTURING_PHASE", { enumerable: true, value: 1 });
Object.defineProperty(tmp3, "AT_TARGET", { enumerable: true, value: 2 });
Object.defineProperty(tmp3.prototype, "AT_TARGET", { enumerable: true, value: 2 });
Object.defineProperty(tmp3, "BUBBLING_PHASE", { enumerable: true, value: 3 });
Object.defineProperty(tmp3.prototype, "BUBBLING_PHASE", { enumerable: true, value: 3 });
module_167.setPlatformObject(tmp3);

export default closure_3;
