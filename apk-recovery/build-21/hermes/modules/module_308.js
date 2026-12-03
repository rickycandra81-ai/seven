// Module ID: 308
// Function ID: 4428
// Dependencies: [309, 114]

// Module 308
import module_309_mod from "module_309" /* 309 */;
import react from "react" /* 114 */;

let tmp4;
function usePressability(error) {
  let current;
  module_309 = error;
  const ref = current.useRef(null);
  if (error != null) {
    if (ref.current == null) {
      const prototype = _default.prototype;
      const self = this;
      const self2 = this;
      ref.current = new module_309.default(error);
      const _default1 = new module_309.default(error);
    }
  }
  current = ref.current;
  const items = [error, current];
  const effect = current.useEffect(() => {
    if (closure_0 != null) {
      if (current != null) {
        current.configure(closure_0);
      }
    }
  }, items);
  const items1 = [current];
  const effect1 = current.useEffect(() => {
    let navigation;
    return current != null ? (() => {
      navigation.reset();
    }) : undefined;
  }, items1);
  let eventHandlers = null;
  if (current != null) {
    eventHandlers = current.getEventHandlers();
  }
  return eventHandlers;
}
let module_309 = module_309_mod;
if (!module_309) {
  tmp4 = { default: module_309 };
  const obj2 = { default: module_309 };
} else {
  tmp4 = module_309;
}
module_309 = tmp4;

export default usePressability;
