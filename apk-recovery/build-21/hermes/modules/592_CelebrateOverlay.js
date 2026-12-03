// Module ID: 592
// Function ID: 7080
// Name: CelebrateOverlay
// Dependencies: [114, 74, 593, 594, 288]
// Exports: CelebrateOverlay

// Module 592 (CelebrateOverlay)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_593 from "module_593" /* 593 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

let obj2;
let size;
const StyleSheet = react_native.StyleSheet;
const obj = { wrap: obj2, disc: size, big: { fontFamily: module_594.FONT.condensed800, fontSize: 52, lineHeight: 47, color: module_594.COLORS.paper, marginTop: 30, textAlign: "center" }, focus: { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 2.4, color: module_594.COLORS.paperDim, marginTop: 16 }, note: { fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 21, color: module_594.COLORS.paperFaint, marginTop: 26, textAlign: "center", maxWidth: 230 }, hint: { fontFamily: module_594.FONT.condensed600, fontSize: 9, letterSpacing: 1.8, color: module_594.COLORS.paperFaint, marginTop: 46 } };
obj2 = {};
const create = StyleSheet.create;
const merged = Object.assign(react_native.StyleSheet.absoluteFillObject);
obj2["backgroundColor"] = "rgba(11,13,16,0.95)";
obj2["alignItems"] = "center";
obj2["justifyContent"] = "center";
obj2["padding"] = 40;
obj2["zIndex"] = 80;
size = { width: 58, height: 58, borderRadius: 29, backgroundColor: module_594.COLORS.accent };
let closure_3 = create(obj);

export function CelebrateOverlay(onDismiss) {
  let day;
  let nextDay;
  let total;
  ({ day, nextDay, total } = onDismiss);
  const jsxs = Fragment.jsxs;
  const Pressable = react_native.Pressable;
  const items = [, , , , ];
  items[0] = <react-native.View style={closure_3.disc} />;
  items[1] = <react-native.Text style={closure_3.big}>{"DAY " + day + "\nLOGGED"}</react-native.Text>;
  items[2] = <react-native.Text style={closure_3.focus}>{"" + module_593.DAYS[day - 1].focus + " \u00B7 " + total + " OF " + total}</react-native.Text>;
  let str = "Every item ticked, holds included. That is the whole week done. It starts fresh on Monday.";
  const jsx = Fragment.jsx;
  const Text = react_native.Text;
  if (nextDay) {
    const _HermesInternal = HermesInternal;
    const str2 = module_593.DAYS[nextDay - 1].focus;
    str = "Every item ticked, holds included. Day " + nextDay + " is " + str2.toLowerCase() + ".";
  }
  items[3] = <Text style={closure_3.note}>{str}</Text>;
  items[4] = <react-native.Text style={closure_3.hint}>{"TAP ANYWHERE TO CONTINUE"}</react-native.Text>;
  return <Pressable onPress={arg0.onDismiss} style={closure_3.wrap}>{items}</Pressable>;
}
