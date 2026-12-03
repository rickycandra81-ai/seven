// Module ID: 301
// Function ID: 4388
// Dependencies: [302, 128]

// Module 301
import _mod128 from "module_128" /* 128 */;
import _mod302 from "module_302" /* 302 */;

let get_BatchedBridge;

get_BatchedBridge = _interopDefault(_mod302);
const module_128 = _interopDefault(_mod128);
function codegenNativeComponent(c5, paperComponentName) {
  paperComponentName = c5;
  if (paperComponentName) {
    paperComponentName = c5;
    if (paperComponentName.paperComponentName != null) {
      paperComponentName = paperComponentName.paperComponentName;
    }
  }
  let paperComponentNameDeprecated = paperComponentName;
  if (paperComponentName != null) {
    paperComponentNameDeprecated = paperComponentName;
    if (paperComponentName.paperComponentNameDeprecated != null) {
      paperComponentNameDeprecated = c5;
      const _default2 = module_128.default;
      if (!_default2.hasViewManagerConfig(c5)) {
        if (paperComponentName.paperComponentNameDeprecated != null) {
          const _default = module_128.default;
          if (_default.hasViewManagerConfig(paperComponentName.paperComponentNameDeprecated)) {
            paperComponentNameDeprecated = paperComponentName.paperComponentNameDeprecated;
          }
        }
        const _Error = Error;
        let str = paperComponentName.paperComponentNameDeprecated;
        if (str == null) {
          str = "(unknown)";
        }
        const _HermesInternal = HermesInternal;
        const prototype = _Error.prototype;
        const self = this;
        const self2 = this;
        const _Error1 = new _Error("Failed to find native component for either " + c5 + " or " + str);
        throw _Error1;
      }
    }
  }
  return get_BatchedBridge.default(paperComponentNameDeprecated);
}

export default codegenNativeComponent;
