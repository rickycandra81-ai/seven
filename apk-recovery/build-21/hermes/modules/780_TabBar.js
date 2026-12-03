// Module ID: 780
// Function ID: 8672
// Name: TabBar
// Dependencies: [114, 74, 594, 288]
// Exports: TabBar

// Module 780 (TabBar)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

let items = [{ key: "today", label: "TODAY", radius: 2 }, { key: "progress", label: "PROGRESS", radius: 6 }];
const StyleSheet = react_native.StyleSheet;
const obj = { flexDirection: "row", paddingHorizontal: 12, paddingTop: 8, borderTopWidth: 1, borderTopColor: module_594.COLORS.hairline, backgroundColor: module_594.COLORS.ink };
const obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 9, letterSpacing: 1.5 };
const bar = StyleSheet.create({ bar: obj, item: { flex: 1, alignItems: "center", gap: 7, paddingVertical: 9 }, label: obj2 });

export function TabBar(arg0) {
  let RN;
  let constants;
  ({ tab: react_native, onPick: module_594 } = arg0);
  return <react-native.View style={bar.bar}>{items.map((key) => {
    let items1;
    let str;
    let str2;
    const size = { width: 12, height: 12, borderRadius: key.radius, backgroundColor: str };
    str = "rgba(242,244,247,0.3)";
    const jsxs = React.jsxs;
    const Pressable = react_native.Pressable;
    const jsx = React.jsx;
    const View = react_native.View;
    if (key === key.key) {
      str = module_594.COLORS.accent;
    }
    items = [<View style={size} />, ];
    const obj3 = { style: items1, children: key.label };
    items1 = [bar.label, ];
    const obj4 = { color: str2 };
    str2 = "rgba(242,244,247,0.45)";
    const jsx2 = React.jsx;
    const Text = react_native.Text;
    if (key === key.key) {
      str2 = module_594.COLORS.accent;
    }
    items1[1] = obj4;
    items[1] = jsx2(Text, obj3);
    return <Pressable key={arg0.key} onPress={function onPress() {
      return constants(key.key);
    }} style={bar.item}>{items}</Pressable>;
  })}</react-native.View>;
}
