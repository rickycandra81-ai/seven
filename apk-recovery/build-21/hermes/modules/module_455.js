// Module ID: 455
// Function ID: 6206
// Dependencies: [88, 89, 112, 116, 51, 114]

// Module 455
import invariant2 from "invariant" /* 51 */;
import _mod88 from "module_88" /* 88 */;
import get_Version from "get Version" /* 89 */;
import View from "View" /* 112 */;
import RCTView from "RCTView" /* 116 */;
import react from "react" /* 114 */;

function useAndroidRippleForView(arg0, arg1) {
  let obj = arg0;
  let closure_0 = arg1;
  if (arg0 == null) {
    obj = {};
  }
  const color = obj.color;
  const borderless = obj.borderless;
  const radius = obj.radius;
  const foreground = obj.foreground;
  const items = [borderless, color, foreground, radius, arg1];
  return radius.useMemo(() => {
    let obj4;
    if (color == null) {
      if (borderless == null) {
        if (radius == null) {
          return null;
        }
      }
    }
    const defaultResult = ref.default(color);
    let tmp4 = defaultResult == null;
    const _default = borderless.default;
    if (!tmp4) {
      tmp4 = typeof defaultResult === "number";
    }
    _default(tmp4, "Unexpected color given for Ripple color");
    const obj = { type: "RippleAndroid", color: defaultResult, borderless: borderless === true, rippleRadius: radius };
    const obj2 = {
      viewProps: obj4,
      onPressIn(nativeEvent) {
        const current = ref.current;
        if (current != null) {
          const Commands = color.Commands;
          let num = nativeEvent.nativeEvent.locationX;
          const hotspotUpdate = Commands.hotspotUpdate;
          if (num == null) {
            num = 0;
          }
          let num2 = nativeEvent.nativeEvent.locationY;
          if (num2 == null) {
            num2 = 0;
          }
          hotspotUpdate(current, num, num2);
          const Commands2 = color.Commands;
          Commands2.setPressed(current, true);
        }
      },
      onPressMove(nativeEvent) {
        const current = ref.current;
        if (current != null) {
          const Commands = color.Commands;
          let num = nativeEvent.nativeEvent.locationX;
          const hotspotUpdate = Commands.hotspotUpdate;
          if (num == null) {
            num = 0;
          }
          let num2 = nativeEvent.nativeEvent.locationY;
          if (num2 == null) {
            num2 = 0;
          }
          hotspotUpdate(current, num, num2);
        }
      },
      onPressOut(arg0) {
        const current = ref.current;
        if (current != null) {
          const Commands = color.Commands;
          Commands.setPressed(current, false);
        }
      }
    };
    if (foreground === true) {
      obj4 = { nativeForegroundAndroid: obj };
      const obj3 = { nativeForegroundAndroid: obj };
    } else {
      obj4 = { nativeBackgroundAndroid: obj };
    }
    return obj2;
  }, items);
}
const module_88 = _interopDefault(_mod88);
const invariant = _interopDefault(invariant2);

export default useAndroidRippleForView;
