// Module ID: 924
// Function ID: 10058
// Name: RestPill
// Dependencies: [114, 74, 594, 288]
// Exports: RestPill

// Module 924 (RestPill)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
let obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 22 };
const obj = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.5 };
const styles = StyleSheet.create({ pill: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, height: 46, borderRadius: 13, borderWidth: 1 }, kind: obj, value: obj2 });

export function RestPill(expired) {
  let COLORS;
  let COLORS2;
  let current;
  let kind;
  let label;
  let str;
  let str2;
  expired = expired.expired;
  let num = 1;
  ({ kind, label } = expired);
  const useRef = expired.useRef;
  const value = new current.Animated.Value(1);
  current = useRef(value).current;
  let items = [expired, current];
  const effect = expired.useEffect(() => {
    const tmp = expired;
    if (tmp) {
      const Animated = current.Animated;
      const Animated2 = current.Animated;
      const Animated3 = current.Animated;
      const loop = Animated.loop;
      const sequence = Animated2.sequence;
      const items = [Animated3.timing(current, { toValue: 0.25, duration: 400, useNativeDriver: true }), ];
      const Animated4 = current.Animated;
      items[1] = Animated4.timing(current, { toValue: 1, duration: 400, useNativeDriver: true });
      const loopResult = loop(sequence(items));
      expired = loopResult;
      loopResult.start();
      return () => loopResult.stop();
    } else {
      current.setValue(1);
    }
  }, items);
  const items1 = [closure_4.pill, ];
  const jsxs = Fragment.jsxs;
  const View = current.Animated.View;
  const obj2 = { opacity: num, backgroundColor: str, borderColor: str2 };
  if (expired) {
    num = current;
  }
  str = "rgba(255,70,70,0.18)";
  if (!expired) {
    str = module_594.COLORS.fillSoft;
  }
  str2 = "rgba(255,70,70,0.6)";
  if (!expired) {
    str2 = module_594.COLORS.hairlineStrong;
  }
  items1[1] = obj2;
  const items2 = [closure_4.kind, ];
  const obj3 = { color: expired ? COLORS.danger : COLORS.paperDim };
  COLORS = module_594.COLORS;
  items2[1] = obj3;
  const items3 = [<current.Text style={items2}>{kind}</current.Text>, ];
  const items4 = [closure_4.value, ];
  const obj4 = { color: expired ? COLORS2.danger : COLORS2.paperDim };
  COLORS2 = module_594.COLORS;
  items4[1] = obj4;
  items3[1] = <current.Text style={items4}>{label}</current.Text>;
  return <View style={items1}>{items3}</View>;
}
