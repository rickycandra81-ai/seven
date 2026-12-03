// Module ID: 412
// Function ID: 5865
// Dependencies: [83, 129, 89, 128]

// Module 412
import _mod83 from "module_83" /* 83 */;
import _mod128 from "module_128" /* 128 */;
import module_129_mod from "module_129" /* 129 */;
import get_Version_mod from "get Version" /* 89 */;

let _global, c1, getVersion;

let tmp4;
function configureNext(duration, arg1, arg2) {
  let closure_0;
  let closure_2;
  let fn = arg2;
  _global = arg1;
  if (!getVersion.default.isDisableAnimations) {
    let tmp = closure_4;
    if (tmp) {
      module_129 = false;
      function onAnimationComplete() {
        const tmp = c1;
        if (!tmp) {
          c1 = true;
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_2);
          if (closure_0 != null) {
            closure_0();
          }
        }
      }
      let num = duration.duration;
      const _setTimeout = setTimeout;
      if (num == null) {
        num = 0;
      }
      getVersion = _setTimeout(onAnimationComplete, num + 17);
      const fabricUIManager = module_129.getFabricUIManager();
      let prop;
      if (fabricUIManager != null) {
        prop = fabricUIManager.configureNextLayoutAnimation;
      }
      if (prop) {
        if (_global != null) {
          const nativeFabricUIManager = _global.nativeFabricUIManager;
          if (nativeFabricUIManager != null) {
            const configureNextLayoutAnimation2 = nativeFabricUIManager.configureNextLayoutAnimation;
            if (fn == null) {
              fn = () => {

              };
            }
            const result = configureNextLayoutAnimation2(duration, onAnimationComplete, fn);
          }
        }
      } else {
        let prop1;
        if (closure_3 != null) {
          prop1 = closure_3.configureNextLayoutAnimation;
        }
        if (prop1) {
          let fn2 = onAnimationComplete;
          const configureNextLayoutAnimation = closure_3.configureNextLayoutAnimation;
          if (onAnimationComplete == null) {
            fn2 = () => {

            };
          }
          let fn3 = fn;
          if (fn == null) {
            fn3 = () => {

            };
          }
          const result1 = configureNextLayoutAnimation(duration, fn2, fn3);
        }
      }
    }
  }
}
function createLayoutAnimation(duration, easeInEaseOut, opacity) {
  return { duration, create: obj2, update: obj3, delete: obj4 };
}
const module_83 = _interopNamespace(_mod83);
let module_129 = module_129_mod;
let get_Version = get_Version_mod;
if (!get_Version) {
  const obj3 = { default: get_Version };
  tmp4 = obj3;
} else {
  tmp4 = get_Version;
}
get_Version = tmp4;
let closure_3 = _mod128.default;
let closure_4 = module_83.isLayoutAnimationEnabled();
const obj4 = { easeInEaseOut: createLayoutAnimation(300, "easeInEaseOut", "opacity"), linear: createLayoutAnimation(500, "linear", "opacity"), spring: { duration: 700, create: { type: "linear", property: "opacity" }, update: { type: "spring", springDamping: 0.4 }, delete: { type: "linear", property: "opacity" } } };
const obj5 = {
  configureNext,
  create: createLayoutAnimation,
  Types: Object.freeze({ spring: "spring", linear: "linear", easeInEaseOut: "easeInEaseOut", easeIn: "easeIn", easeOut: "easeOut", keyboard: "keyboard" }),
  Properties: Object.freeze({ opacity: "opacity", scaleX: "scaleX", scaleY: "scaleY", scaleXY: "scaleXY" }),
  checkConfig() {
    console.error("LayoutAnimation.checkConfig(...) has been disabled.");
  },
  Presets: obj4,
  easeInEaseOut: configureNext.bind(null, obj4.easeInEaseOut),
  linear: configureNext.bind(null, obj4.linear),
  spring: configureNext.bind(null, obj4.spring),
  setEnabled: function setLayoutAnimationEnabled(arg0) {

  }
};

export default obj5;
