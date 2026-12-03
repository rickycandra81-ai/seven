// Module ID: 595
// Function ID: 7114
// Name: PRToast
// Dependencies: [114, 74, 583, 594, 288]
// Exports: PRToast

// Module 595 (PRToast)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_583 from "module_583" /* 583 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
const rect = { position: "absolute", left: 16, right: 16, zIndex: 90, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 16, backgroundColor: module_594.COLORS.accent, shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 15, shadowOffset: { width: 0, height: 12 }, elevation: 12 };
const obj2 = { fontFamily: module_594.FONT.body500, fontSize: 14, color: module_594.COLORS.accentInk };
const obj = { fontFamily: module_594.FONT.condensed800, fontSize: 10, letterSpacing: 1.8, color: module_594.COLORS.accent, backgroundColor: module_594.COLORS.accentInk, paddingVertical: 6, paddingHorizontal: 7, borderRadius: 4, overflow: "hidden" };
const obj3 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1, color: "rgba(4,19,28,0.7)", marginTop: 4 };
const styles = StyleSheet.create({ wrap: rect, badge: obj, name: obj2, line: obj3 });

export function PRToast(toast) {
  let items2;
  toast = toast.toast;
  const items = [wrap.wrap, { top: module_583.useSafeAreaInsets().top + 10 }];
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const items1 = [, ];
  ({ top: module_583.useSafeAreaInsets().top + 10 });
  items1[0] = <react-native.Text style={closure_3.badge}>{"NEW PR"}</react-native.Text>;
  const jsxs2 = Fragment.jsxs;
  const View2 = react_native.View;
  const obj4 = { style: { flex: 1, minWidth: 0 }, children: items2 };
  items2 = [, ];
  items2[0] = <react-native.Text style={closure_3.name} numberOfLines={1}>{toast.name}</react-native.Text>;
  items2[1] = <react-native.Text style={closure_3.line} numberOfLines={1}>{toast.line}</react-native.Text>;
  items1[1] = jsxs2(View2, obj4);
  return <View style={items} pointerEvents="none">{items1}</View>;
}
