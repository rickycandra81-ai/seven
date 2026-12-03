// Module ID: 596
// Function ID: 7116
// Name: PressBanner
// Dependencies: [114, 74, 583, 594, 288]
// Exports: PressBanner

// Module 596 (PressBanner)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_583 from "module_583" /* 583 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

let Animated;

let c4 = 2000;
const StyleSheet = react_native.StyleSheet;
const rect = { position: "absolute", left: 14, right: 14, zIndex: 60, borderRadius: 14, overflow: "hidden", backgroundColor: module_594.COLORS.inner, borderWidth: 1, borderColor: "rgba(248,113,113,0.5)", shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 15, shadowOffset: { width: 0, height: 10 }, elevation: 12 };
let obj = { fontFamily: module_594.FONT.condensed700, fontSize: 15, letterSpacing: 1.8, color: module_594.COLORS.paper };
let obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.4, color: module_594.COLORS.paperDim };
let obj3 = { height: 5, backgroundColor: module_594.COLORS.borderSoft };
const styles = StyleSheet.create({ wrap: rect, row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingVertical: 14, paddingHorizontal: 16 }, label: obj, hint: obj2, track: obj3, fill: { height: "100%", backgroundColor: "#F87171" } });

export function PressBanner(label) {
  let current;
  let duration;
  let items2;
  label = label.label;
  const Value = react_native.Animated.Value;
  const safeAreaInsets = module_583.useSafeAreaInsets();
  const useRef = current.useRef;
  const value = new Value(0);
  current = useRef(value).current;
  const items = [label, current];
  const effect = current.useEffect(() => {
    current.setValue(0);
    Animated = Animated.Animated;
    const obj = { toValue: 1, duration, useNativeDriver: false };
    const timingResult = Animated.timing(current, obj);
    timingResult.start();
  }, items);
  const items1 = [closure_5.wrap, ];
  const obj2 = { top: safeAreaInsets.top + 10 };
  items1[1] = obj2;
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const jsxs2 = Fragment.jsxs;
  const View2 = react_native.View;
  const obj3 = { style: closure_5.row, children: items2 };
  items2 = [, ];
  items2[0] = <react-native.Text style={closure_5.label}>{label}</react-native.Text>;
  items2[1] = <react-native.Text style={closure_5.hint}>{"RELEASE TO CANCEL"}</react-native.Text>;
  const items3 = [jsxs2(View2, obj3), ];
  const items4 = [closure_5.fill, ];
  const jsx = Fragment.jsx;
  const View3 = react_native.View;
  items4[1] = { width: current.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) };
  ({ width: current.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) });
  items3[1] = <View3 style={closure_5.track}>{Fragment.jsx(react_native.Animated.View, { style: items4 })}</View3>;
  return <View style={items1} pointerEvents="none">{items3}</View>;
}
