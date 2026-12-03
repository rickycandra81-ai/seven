// Module ID: 152
// Function ID: 1937
// Dependencies: [50, 89]

// Module 152
import get2 from "get" /* 50 */;
import get_Version from "get Version" /* 89 */;

const get = _interopNamespace(get2);
get_Version.default;
const enforcing = get.getEnforcing("ExceptionsManager");
const obj3 = {
  reportFatalException(message, stack, id) {
    closure_0.reportFatalException(message, stack, id);
  },
  reportSoftException(message, stack, id) {
    closure_0.reportSoftException(message, stack, id);
  },
  dismissRedbox() {
    if (closure_0.dismissRedbox) {
      closure_0.dismissRedbox();
    }
  },
  reportException(isFatal) {
    if (closure_0.reportException) {
      closure_0.reportException(isFatal);
    } else if (isFatal.isFatal) {
      obj3.reportFatalException(isFatal.message, isFatal.stack, isFatal.id);
    } else {
      obj3.reportSoftException(isFatal.message, isFatal.stack, isFatal.id);
    }
  }
};

export default obj3;
