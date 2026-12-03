// Module ID: 926
// Function ID: 10073
// Name: ExerciseStrip
// Dependencies: [114, 74, 593, 598, 594, 288]
// Exports: ExerciseStrip

// Module 926 (ExerciseStrip)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_593 from "module_593" /* 593 */;
import closure_2 from "P" /* 598 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
let obj2 = { fontFamily: module_594.FONT.condensed800, fontSize: 8, lineHeight: 8 };
const obj = { fontFamily: module_594.FONT.condensed700, fontSize: 14 };
const styles = StyleSheet.create({ wrap: { flexDirection: "row", gap: 4 }, chip: { flex: 1, minWidth: 0, height: 42, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center", gap: 3 }, num: obj, mark: obj2 });

export function ExerciseStrip(state) {
  let constants;
  state = state.state;
  const day = state.day;
  ({ cur: closure_2, onPick: module_594 } = state);
  const exs = day.DAYS[day - 1].exs;
  const rowOrderResult = closure_2.rowOrder(state, day);
  function group(item) {
    let num = 0;
    if (item !== 0) {
      let num2 = 1;
      if (exs[item].k === "hold") {
        num2 = 2;
      }
      num = num2;
    }
    return num;
  }
  return <state.View style={rowOrderResult.wrap}>{rowOrderResult.map((item, index) => {
    let accent;
    let accentInk;
    let items3;
    let str;
    let str2;
    let str3;
    let closure_0 = item;
    const doneOfResult = closure_2.doneOf(closure_0, day, item);
    const tmp4 = (closure_2.P(closure_0, closure_2.id(day, item)).sets || 0) > 0 && !doneOfResult;
    const items = [rowOrderResult.chip, , ];
    let tmp5 = index > 0;
    const jsxs = exs.jsxs;
    const Pressable = state.Pressable;
    if (tmp5) {
      const tmp7 = group(item);
      tmp5 = tmp7 !== group(rowOrderResult[index - 1]);
    }
    if (tmp5) {
      tmp5 = { marginLeft: 6 };
      const obj2 = { marginLeft: 6 };
    }
    items[1] = tmp5;
    const obj3 = { backgroundColor: str, borderColor: accent };
    if (item === closure_2) {
      str = module_594.COLORS.accent;
    } else {
      str = "transparent";
      if (!doneOfResult) {
        str = module_594.COLORS.inner;
      }
    }
    const COLORS = module_594.COLORS;
    if (item === closure_2) {
      accent = COLORS.accent;
    } else {
      accent = tmp4 ? COLORS.accent : COLORS.borderSoft;
    }
    items[2] = obj3;
    const items1 = [rowOrderResult.num, ];
    const COLORS2 = module_594.COLORS;
    const jsx = exs.jsx;
    const Text = state.Text;
    const obj5 = { color: accentInk };
    if (item === closure_2) {
      accentInk = COLORS2.accentInk;
    } else {
      accentInk = doneOfResult ? COLORS2.paperFainter : COLORS2.paper;
    }
    items1[1] = obj5;
    const items2 = [<Text style={items1}>{String(arg1 + 1).padStart(2, "0")}</Text>, ];
    const obj6 = { style: items3, children: str3 };
    items3 = [rowOrderResult.mark, ];
    const jsx2 = exs.jsx;
    const Text2 = state.Text;
    const StringResult = String(index + 1);
    const obj7 = { color: str2 };
    if (item === closure_2) {
      str2 = module_594.COLORS.accentInk;
    } else {
      str2 = "rgba(242,244,247,0.4)";
      if (!doneOfResult) {
        str2 = module_594.COLORS.accent;
      }
    }
    items3[1] = obj7;
    str3 = "\u2713";
    if (!doneOfResult) {
      let str4 = " ";
      if (tmp4) {
        str4 = "\u25CF";
      }
      str3 = str4;
    }
    items2[1] = jsx2(Text2, obj6);
    return <Pressable key={arg0} onPress={function onPress() {
      return constants(closure_0);
    }} style={items}>{items2}</Pressable>;
  })}</state.View>;
}
