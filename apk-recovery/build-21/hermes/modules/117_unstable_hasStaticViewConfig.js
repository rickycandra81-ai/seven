// Module ID: 117
// Function ID: 1695
// Name: unstable_hasStaticViewConfig
// Dependencies: [118, 128, 137, 138, 139, 51, 114]
// Exports: getWithFallback_DEPRECATED, setRuntimeConfigProvider, unstable_hasStaticViewConfig

// Module 117 (unstable_hasStaticViewConfig)
import invariant2 from "invariant" /* 51 */;
import _mod118 from "module_118" /* 118 */;
import _mod128 from "module_128" /* 128 */;
import register2 from "register" /* 137 */;
import validate2 from "validate" /* 138 */;
import module_139 from "module_139" /* 139 */;
import react from "react" /* 114 */;

let closure_7;

function get(arg0, arg1) {
  const RNBridgeless = arg0;
  let closure_1 = arg1;
  register.register(arg0, () => {
    let native;
    let verify;
    let viewConfig;
    let tmpResult;
    if (closure_1_7 != null) {
      tmpResult = tmp(RNBridgeless);
    }
    if (tmpResult == null) {
      tmpResult = { native: !RNBridgeless.RN$Bridgeless, verify: false };
      const obj = { native: !RNBridgeless.RN$Bridgeless, verify: false };
    }
    ({ native, verify } = tmpResult);
    if (native) {
      let defaultResult = closure_1.default(RNBridgeless);
      if (defaultResult == null) {
        defaultResult = module_139.createViewConfig(closure_1());
      }
      viewConfig = defaultResult;
    } else {
      viewConfig = module_139.createViewConfig(closure_1());
      if (viewConfig == null) {
        viewConfig = closure_1.default(RNBridgeless);
      }
    }
    invariant.default(viewConfig != null, "NativeComponentRegistry.get: both static and native view config are missing for native component \"%s\".", RNBridgeless);
    if (verify) {
      let defaultResult2 = viewConfig;
      if (!native) {
        defaultResult2 = closure_1.default(RNBridgeless);
      }
      if (defaultResult2 == null) {
        return viewConfig;
      } else {
        let viewConfig1 = viewConfig;
        if (native) {
          viewConfig1 = module_139.createViewConfig(closure_1());
        }
        const validateResult = validate.validate(RNBridgeless, defaultResult2, viewConfig1);
        if (validateResult.type === "invalid") {
          const _console = console;
          console.error(validate.stringifyValidationResult(RNBridgeless, validateResult));
        }
      }
    }
    return viewConfig;
  });
  return arg0;
}
function hasNativeViewConfig(c5) {
  invariant.default(closure_7 == null, "Unexpected invocation!");
  const _default = module_128.default;
  return _default.getViewManagerConfig(c5) != null;
}
const module_118 = _interopDefault(_mod118);
const module_128 = _interopDefault(_mod128);
const register = _interopNamespace(register2);
const validate = _interopNamespace(validate2);
const invariant = _interopDefault(invariant2);

export function setRuntimeConfigProvider(arg0) {
  if (closure_7 === undefined) {
    closure_7 = arg0;
  }
}
export { get };
export function getWithFallback_DEPRECATED(c5, arg1) {
  if (closure_7 == null) {
    if (hasNativeViewConfig(c5)) {
      get(c5, arg1);
      return c5;
    }
  } else if (closure_7(c5) != null) {
    get(c5, arg1);
    return c5;
  }
  class FallbackNativeComponent {
    constructor(arg0) {
      return null;
    }
  }
  FallbackNativeComponent.displayName = "Fallback(" + c5 + ")";
  return FallbackNativeComponent;
}
export function unstable_hasStaticViewConfig(arg0) {
  let tmpResult;
  if (closure_7 != null) {
    tmpResult = tmp(arg0);
  }
  if (tmpResult == null) {
    tmpResult = { native: true };
    const obj = { native: true };
  }
  return !tmpResult.native;
}
