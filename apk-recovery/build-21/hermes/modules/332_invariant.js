// Module ID: 332
// Function ID: 4798
// Name: invariant
// Dependencies: [51]

// Module 332 (invariant)
import invariant from "invariant" /* 51 */;

function reject(arg0) {
  let closure_0 = arg0;
  const timerId = setTimeout(() => {
    throw closure_0;
  }, 0);
}
let closure_1 = {
  Events: { interactionStart: "interactionStart", interactionComplete: "interactionComplete" },
  runAfterInteractions(arg0) {
    let then;
    let closure_0 = arg0;
    const promise = new Promise((arg0) => {
      closure_0 = arg0;
      const immediate = setImmediate(function() {
        if (typeof closure_0 === "object") {
          if (closure_0 !== null) {
            if (typeof closure_0.gen === "function") {
              const genResult = closure_0.gen();
              genResult.then(closure_0, reject);
            } else if (typeof closure_0.run === "function") {
              try {
                closure_0.run();
                closure_0();
              } catch (tmp27) {
                reject(tmp27);
              }
            } else {
              const _TypeError2 = TypeError;
              const _HermesInternal = HermesInternal;
              const prototype2 = TypeError.prototype;
              const self3 = this;
              const self4 = this;
              const typeError = new TypeError("Task \"" + closure_0.name + "\" missing gen or run.");
              reject(typeError);
            }
          }
        }
        if (typeof closure_0 === "function") {
          try {
            closure_0();
            closure_0();
          } catch (tmp13) {
            reject(tmp13);
          }
        } else {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError1 = new TypeError("Invalid task of type: " + typeof closure_0);
          reject(typeError1);
        }
      });
    });
    const obj = {
      then: then.bind(promise),
      cancel() {
        clearImmediate(closure_1);
      }
    };
    then = promise.then;
    return obj;
  },
  createInteractionHandle() {
    return -1;
  },
  clearInteractionHandle(ActionSheetManager) {
    invariant(ActionSheetManager, "InteractionManager: Must provide a handle to clear.");
  },
  addListener() {
    return {
      remove() {

      }
    };
  },
  setDeadline(arg0) {

  }
};

export default closure_1;
