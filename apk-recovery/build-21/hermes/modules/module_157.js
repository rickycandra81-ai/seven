// Module ID: 157
// Function ID: 1980
// Dependencies: [158, 159, 144, 89]

// Module 157
import get_Version from "get Version" /* 89 */;
import _mod144 from "module_144" /* 144 */;
import AndroidTextInput from "AndroidTextInput" /* 158 */;
import RCTSinglelineTextInputView from "RCTSinglelineTextInputView" /* 159 */;

let closure_2;

function focusInput(current) {
  if (closure_2 !== current) {
    if (current != null) {
      closure_2 = current;
    }
  }
}
function blurInput(current) {
  if (c2 === current) {
    if (current != null) {
      c2 = null;
    }
  }
}
const findNodeHandle = _mod144.findNodeHandle;
get_Version.default;
let c2 = null;
const set = new Set();
let closure_4 = {
  currentlyFocusedInput() {
    return c2;
  },
  focusInput,
  blurInput,
  currentlyFocusedField() {
    return findNodeHandle(c2);
  },
  focusField(arg0) {

  },
  blurField(arg0) {

  },
  focusTextInput(currentProps) {
    if (typeof currentProps !== "number") {
      if (currentProps != null) {
        let tmp3 = c2 !== currentProps;
        if (tmp3) {
          currentProps = currentProps.currentProps;
          let editable;
          if (currentProps != null) {
            editable = currentProps.editable;
          }
          tmp3 = editable !== false;
        }
        if (tmp3) {
          focusInput(currentProps);
          const Commands = AndroidTextInput.Commands;
          Commands.focus(currentProps);
        }
      }
    }
  },
  blurTextInput(result) {
    if (typeof result !== "number") {
      if (c2 === result) {
        if (result != null) {
          blurInput(result);
          const Commands = AndroidTextInput.Commands;
          Commands.blur(result);
        }
      }
    }
  },
  registerInput(current) {
    if (typeof current !== "number") {
      set.add(current);
    }
  },
  unregisterInput(current) {
    if (typeof current !== "number") {
      set.delete(current);
    }
  },
  isTextInput(target) {
    if (typeof target === "number") {
      return false;
    } else {
      return set.has(target);
    }
  }
};

export default closure_4;
