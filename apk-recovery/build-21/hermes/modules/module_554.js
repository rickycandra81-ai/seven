// Module ID: 554
// Function ID: 6846
// Dependencies: [76, 523, 74, 555, 556]

// Module 554
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod556 from "module_556" /* 556 */;
import module_523 from "module_523" /* 523 */;
import react_native from "react-native" /* 74 */;
import module_555 from "module_555" /* 555 */;

let appOwnership;
let name;
function isEmbeddedManifest(manifest) {
  return !isExpoUpdatesManifest(manifest);
}
function isExpoUpdatesManifest(manifest) {
  return "metadata" in manifest;
}
function getManifest() {
  let flag = false;
  if (arguments.length > 0) {
    flag = false;
    if (arguments[0] !== undefined) {
      flag = arguments[0];
    }
  }
  const tmp = manifest2;
  if (!tmp) {
    let str = "undefined";
    if (manifest2 === null) {
      str = "null";
    }
    if (defaultResult.executionEnvironment === module_555.ExecutionEnvironment.Bare) {
      if (!flag) {
        const _console = console;
        const _HermesInternal2 = HermesInternal;
        console.warn("Constants.manifest is " + str + " because the embedded app.config could not be read. Ensure that you have installed the expo-constants build scripts if you need to read from Constants.manifest.");
      }
    } else {
      const CodedError = module_523.CodedError;
      const _HermesInternal = HermesInternal;
      const prototype = CodedError.prototype;
      const self = this;
      const self2 = this;
      const codedError = new CodedError("ERR_CONSTANTS_MANIFEST_UNAVAILABLE", "Constants.manifest is " + str + ", must be an object.");
      throw codedError;
    }
  }
  return manifest2;
}
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const module_556 = _interopDefault(_mod556);
if (!module_556.default) {
  let _console = console;
  let str = "No native ExponentConstants module found, are you sure the expo-constants's module is linked properly?";
  console.warn("No native ExponentConstants module found, are you sure the expo-constants's module is linked properly?");
}
const result = module_523.requireOptionalNativeModule("ExpoUpdates");
let tmp10 = null;
if (result) {
  let manifest;
  if (result.manifest) {
    manifest = result.manifest;
  } else if (result.manifestString) {
    const _JSON = JSON;
    manifest = JSON.parse(result.manifestString);
  }
  tmp10 = null;
  if (manifest) {
    const _Object = Object;
    tmp10 = null;
    if (Object.keys(manifest).length > 0) {
      tmp10 = manifest;
    }
  }
}
let tmp11 = null;
if (react_native.NativeModules.EXDevLauncher) {
  let parsed;
  if (react_native.NativeModules.EXDevLauncher.manifestString) {
    const _JSON2 = JSON;
    parsed = JSON.parse(react_native.NativeModules.EXDevLauncher.manifestString);
  }
  tmp11 = null;
  if (parsed) {
    const _Object2 = Object;
    tmp11 = null;
    if (Object.keys(parsed).length > 0) {
      tmp11 = parsed;
    }
  }
}
let manifest2 = null;
let tmp13 = null;
if (module_556.default) {
  tmp13 = null;
  if (module_556.default.manifest) {
    manifest2 = module_556.default.manifest;
    if (typeof manifest2 === "string") {
      const _JSON3 = JSON;
      const parsed1 = JSON.parse(manifest2);
      manifest2 = parsed1;
      tmp13 = parsed1;
    } else {
      tmp13 = manifest2;
    }
  }
}
if (tmp10 == null) {
  tmp10 = tmp11;
}
if (tmp10 == null) {
  tmp10 = tmp13;
}
manifest2 = tmp10;
const tmp15 = module_556.default || {};
({ name, appOwnership } = tmp15);
const defaultResult = _objectWithoutProperties.default(tmp15, ["name", "appOwnership"]);
const obj5 = {};
const merged = Object.assign(defaultResult);
if (appOwnership == null) {
  appOwnership = null;
}
obj5["appOwnership"] = appOwnership;
const obj10 = {
  get() {
    const tmp = getManifest(true);
    if (tmp) {
      const tmp3 = isEmbeddedLaunch;
      if (tmp3) {
        if (isEmbeddedLaunch.isEmbeddedLaunch) {
          return manifest2;
        }
      }
      if (isExpoUpdatesManifest(tmp)) {
        const extra = tmp.extra;
        let expoClient;
        if (extra != null) {
          expoClient = extra.expoClient;
        }
        if (expoClient == null) {
          expoClient = null;
        }
        return expoClient;
      } else if (isEmbeddedManifest(tmp)) {
        return tmp;
      } else {
        return null;
      }
    } else {
      return null;
    }
  },
  enumerable: true
};
const obj11 = {
  get() {
    const tmp = getManifest(true);
    if (tmp) {
      if (isExpoUpdatesManifest(tmp)) {
        const extra = tmp.extra;
        let expoGo;
        if (extra != null) {
          expoGo = extra.expoGo;
        }
        if (expoGo == null) {
          expoGo = null;
        }
        return expoGo;
      } else if (isEmbeddedManifest(tmp)) {
        return tmp;
      } else {
        return null;
      }
    } else {
      return null;
    }
  },
  enumerable: true
};
const obj12 = {
  get() {
    const tmp = getManifest(true);
    if (tmp) {
      if (isExpoUpdatesManifest(tmp)) {
        const extra = tmp.extra;
        let eas;
        if (extra != null) {
          eas = extra.eas;
        }
        if (eas == null) {
          eas = null;
        }
        return eas;
      } else if (isEmbeddedManifest(tmp)) {
        return tmp;
      } else {
        return null;
      }
    } else {
      return null;
    }
  },
  enumerable: true
};
const obj13 = {
  get() {
    return manifest2;
  },
  set(arg0) {
    let closure_4 = arg0;
  },
  enumerable: false
};
const obj6 = {
  get() {
    const tmp = getManifest(true);
    if (tmp) {
      if (isEmbeddedManifest(tmp)) {
        return tmp;
      }
    }
    return null;
  },
  enumerable: false
};
const obj7 = {
  get() {
    const tmp = getManifest(true);
    if (tmp) {
      if (isExpoUpdatesManifest(tmp)) {
        return tmp;
      }
    }
    return null;
  },
  enumerable: false
};
const obj8 = {
  get() {
    const tmp = getManifest();
    if (tmp) {
      if (isEmbeddedManifest(tmp)) {
        return tmp;
      }
    }
    return null;
  },
  enumerable: true
};
const obj9 = {
  get() {
    const tmp = getManifest();
    if (tmp) {
      if (isExpoUpdatesManifest(tmp)) {
        return tmp;
      }
    }
    return null;
  },
  enumerable: true
};
Object.defineProperties(obj5, { __unsafeNoWarnManifest: obj6, __unsafeNoWarnManifest2: obj7, manifest: obj8, manifest2: obj9, expoConfig: obj10, expoGoConfig: obj11, easConfig: obj12, __rawManifest_TEST: obj13 });

export default obj5;
export const AppOwnership = module_555.AppOwnership;
export const ExecutionEnvironment = module_555.ExecutionEnvironment;
export const UserInterfaceIdiom = module_555.UserInterfaceIdiom;
