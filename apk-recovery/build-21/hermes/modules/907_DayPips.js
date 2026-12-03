// Module ID: 907
// Function ID: 9898
// Name: DayPips
// Dependencies: [114, 74, 593, 598, 594, 288]
// Exports: DayPips

// Module 907 (DayPips)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_593 from "module_593" /* 593 */;
import closure_2 from "P" /* 598 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
const obj = { fontFamily: module_594.FONT.condensed700, fontSize: 16 };
const row = StyleSheet.create({ row: { flexDirection: "row", gap: 5 }, pip: { flex: 1, height: 40, borderRadius: 11, borderWidth: 1, alignItems: "center", justifyContent: "center" }, label: obj });

export function DayPips(arg0) {
  let RN;
  let constants;
  ({ state: react_native, currentDay: module_593, onPick: closure_2 } = arg0);
  const DAYS = module_593.DAYS;
  return <react-native.View style={row.row}>{DAYS.map((exs, index) => {
    let items1;
    let str;
    let str2;
    let str3;
    const sum = index + 1;
    let closure_0 = sum;
    const tmp3 = closure_2.countDone(closure_0, sum) === exs.exs.length;
    const items = [row.pip, ];
    const jsx = React.jsx;
    const Pressable = react_native.Pressable;
    const obj2 = { backgroundColor: str, borderColor: str2 };
    if (sum === closure_1) {
      str = constants.COLORS.accent;
    } else {
      str = "rgba(56,189,248,0.14)";
      if (!tmp3) {
        str = constants.COLORS.card;
      }
    }
    if (sum === closure_1) {
      str2 = constants.COLORS.accent;
    } else {
      str2 = "rgba(56,189,248,0.35)";
      if (!tmp3) {
        str2 = constants.COLORS.hairline;
      }
    }
    items[1] = obj2;
    const obj3 = { style: items1, children: sum };
    items1 = [row.label, ];
    const jsx2 = React.jsx;
    const Text = react_native.Text;
    const obj4 = { color: str3 };
    if (sum === closure_1) {
      str3 = constants.COLORS.accentInk;
    } else {
      str3 = "rgba(242,244,247,0.55)";
      if (tmp3) {
        str3 = constants.COLORS.accent;
      }
    }
    items1[1] = obj4;
    return <Pressable key={sum} onPress={function onPress() {
      return closure_1_2(closure_0);
    }} style={items}>{jsx2(Text, obj3)}</Pressable>;
  })}</react-native.View>;
}
