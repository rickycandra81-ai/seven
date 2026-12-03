// Module ID: 406
// Function ID: 5831
// Dependencies: [407, 51]

// Module 406
import FrameRateLogger_mod from "FrameRateLogger" /* 407 */;
import invariant from "invariant" /* 51 */;

let tmp4;
let FrameRateLogger = FrameRateLogger_mod;
if (!FrameRateLogger) {
  tmp4 = { default: FrameRateLogger };
  const obj2 = { default: FrameRateLogger };
} else {
  tmp4 = FrameRateLogger;
}
FrameRateLogger = tmp4;
let closure_2 = {
  setGlobalOptions(debug) {
    if (debug.debug !== undefined) {
      invariant(FrameRateLogger.default, "Trying to debug FrameRateLogger without the native module!");
    }
    if (FrameRateLogger.default != null) {
      const obj = { debug: debug.debug };
      FrameRateLogger.default.setGlobalOptions(obj);
    }
  },
  setContext(arg0) {
    if (FrameRateLogger.default != null) {
      FrameRateLogger.default.setContext(arg0);
    }
  },
  beginScroll() {
    if (FrameRateLogger.default != null) {
      FrameRateLogger.default.beginScroll();
    }
  },
  endScroll() {
    if (FrameRateLogger.default != null) {
      FrameRateLogger.default.endScroll();
    }
  }
};

export default closure_2;
