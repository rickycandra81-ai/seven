// Module ID: 429
// Function ID: 6006
// Dependencies: [50]

// Module 429
import get2 from "get" /* 50 */;

const get = _interopNamespace(get2);
const uiStore = get.getEnforcing("StatusBarManager");
let c1 = null;
let closure_2 = {
  getConstants() {
    let closure_1;
    let constants;
    if (constants == null) {
      constants = uiStore.getConstants();
    }
    return constants;
  },
  getHeight(arg0) {
    const height = uiStore.getHeight(arg0);
  },
  setNetworkActivityIndicatorVisible(arg0) {
    const result = uiStore.setNetworkActivityIndicatorVisible(arg0);
  },
  addListener(arg0) {
    uiStore.addListener(arg0);
  },
  removeListeners(self) {
    uiStore.removeListeners(self);
  },
  setStyle(arg0, arg1) {
    uiStore.setStyle(arg0, arg1);
  },
  setHidden(arg0, arg1) {
    uiStore.setHidden(arg0, arg1);
  }
};

export default closure_2;
