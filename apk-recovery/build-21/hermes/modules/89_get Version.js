// Module ID: 89
// Function ID: 1480
// Name: get Version
// Dependencies: [90]

// Module 89 (get Version)
import PlatformConstants_mod from "PlatformConstants" /* 90 */;

let tmp4;
let PlatformConstants = PlatformConstants_mod;
if (!PlatformConstants) {
  tmp4 = { default: PlatformConstants };
  const obj2 = { default: PlatformConstants };
} else {
  tmp4 = PlatformConstants;
}
PlatformConstants = tmp4;
const obj3 = {
  __constants: null,
  OS: "android",
  select(android) {
    if ("android" in android) {
      android = android.android;
    } else {
      android = "native" in android ? android.native : android.default;
    }
    return android;
  }
};
Object.defineProperty(obj3, "Version", {
  get: function() {
    return this.constants.Version;
  },
  set: undefined
});
Object.defineProperty(obj3, "constants", {
  get: function() {
    const self = this;
    if (this.__constants == null) {
      const _default = PlatformConstants.default;
      self.__constants = _default.getConstants();
    }
    return self.__constants;
  },
  set: undefined
});
Object.defineProperty(obj3, "isTesting", { get: () => false, set: undefined });
Object.defineProperty(obj3, "isDisableAnimations", {
  get: function() {
    let isTesting = this.constants.isDisableAnimations;
    if (isTesting == null) {
      isTesting = this.isTesting;
    }
    return isTesting;
  },
  set: undefined
});
Object.defineProperty(obj3, "isTV", {
  get: function() {
    return this.constants.uiMode === "tv";
  },
  set: undefined
});
Object.defineProperty(obj3, "isVision", { get: () => false, set: undefined });

export default obj3;
