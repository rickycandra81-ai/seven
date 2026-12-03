// Module ID: 597
// Function ID: 7119
// Name: Header
// Dependencies: [114, 74, 598, 619, 594, 288]
// Exports: Header

// Module 597 (Header)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import closure_1 from "P" /* 598 */;
import restRemaining from "restRemaining" /* 619 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
const size = { width: 10, height: 10, borderRadius: 3, backgroundColor: module_594.COLORS.accent };
let obj = { fontFamily: module_594.FONT.condensed800, fontSize: 17, letterSpacing: 3.4, color: module_594.COLORS.paper };
let obj2 = { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 100, backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline };
let obj3 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, color: module_594.COLORS.paper };
let obj6 = { fontFamily: module_594.FONT.condensed700, fontSize: 13 };
const obj4 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1 };
const obj5 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1 };
const obj7 = { backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, borderRadius: 100, paddingVertical: 8, paddingHorizontal: 11 };
const obj8 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1.4, color: module_594.COLORS.paperFaint };
const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, paddingHorizontal: 18, paddingTop: 10 }, brand: { flexDirection: "row", alignItems: "center", gap: 7 }, dot: size, title: obj, sessChip: obj2, sessClock: obj3, sessShort: obj4, restPill: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 100, borderWidth: 1 }, restLabel: obj5, restValue: obj6, resetBtn: obj7, resetLabel: obj8 });

export function Header(onReset) {
  let COLORS;
  let COLORS2;
  let items;
  let items1;
  let items2;
  let items5;
  let items7;
  let items8;
  let items9;
  let obj18;
  let paperDim;
  let str2;
  let str3;
  let str5;
  onReset = onReset.onReset;
  const store = restRemaining.useStore();
  const state = store.state;
  let jsxs6Result = !tmp2;
  let restDoneResult = jsxs6Result;
  const actions = store.actions;
  if (!(!state.restId)) {
    restDoneResult = restRemaining.restDone(state);
  }
  const paceResult = state.pace(state, state.day);
  if (paceResult.state === "over") {
    paperDim = module_594.COLORS.danger;
  } else if (paceResult.state === "behind") {
    paperDim = module_594.COLORS.warn;
  } else {
    paperDim = module_594.COLORS.paperDim;
  }
  let jsx3Result = !state.doneDays[state.day];
  const jsxs = Fragment.jsxs;
  const View = onReset.View;
  const jsxs2 = Fragment.jsxs;
  const View2 = onReset.View;
  const jsxs3 = Fragment.jsxs;
  const View3 = onReset.View;
  const obj3 = { style: closure_5.brand, children: items };
  items = [, ];
  const obj2 = { style: { flexDirection: "row", alignItems: "center", gap: 10, minWidth: 0 }, children: items1 };
  items[0] = <onReset.View style={closure_5.dot} />;
  items[1] = <onReset.Text style={closure_5.title}>{"SEVEN"}</onReset.Text>;
  items1 = [jsxs3(View3, obj3), ];
  let show = paceResult.show;
  if (show) {
    const jsxs4 = Fragment.jsxs;
    const View4 = onReset.View;
    const obj6 = { style: closure_5.sessChip, children: items2 };
    items2 = [<onReset.Text style={closure_5.sessClock}>{paceResult.clock}</onReset.Text>, ];
    const items3 = [closure_5.sessShort, ];
    const obj9 = { color: paperDim };
    items3[1] = obj9;
    items2[1] = <onReset.Text style={items3}>{paceResult.short}</onReset.Text>;
    show = jsxs4(View4, obj6);
  }
  items1[1] = show;
  const items4 = [jsxs2(View2, obj2), ];
  const jsxs5 = Fragment.jsxs;
  const View5 = onReset.View;
  const obj10 = { style: { flexDirection: "row", alignItems: "center", gap: 6 }, children: items9 };
  if (!(!state.restId)) {
    const obj11 = { onPress: actions.jumpToRest, style: items5, children: items7 };
    items5 = [closure_5.restPill, ];
    const obj12 = { backgroundColor: str2, borderColor: str3 };
    str2 = "rgba(255,70,70,0.18)";
    const jsxs6 = Fragment.jsxs;
    const Pressable = onReset.Pressable;
    if (!restDoneResult) {
      str2 = module_594.COLORS.fillMed;
    }
    str3 = "rgba(255,70,70,0.6)";
    if (!restDoneResult) {
      str3 = module_594.COLORS.hairlineStrong;
    }
    items5[1] = obj12;
    const items6 = [closure_5.restLabel, ];
    const obj14 = { color: restDoneResult ? COLORS.danger : COLORS.paperDim };
    COLORS = module_594.COLORS;
    items6[1] = obj14;
    let str4 = "REST";
    const jsx = Fragment.jsx;
    const Text = onReset.Text;
    if (state.restBetween) {
      str4 = "NEXT";
    }
    items7 = [<Text style={items6}>{str4}</Text>, ];
    const obj15 = { style: items8, children: str5 };
    items8 = [closure_5.restValue, ];
    const obj16 = { color: restDoneResult ? COLORS2.danger : COLORS2.paperDim };
    COLORS2 = module_594.COLORS;
    items8[1] = obj16;
    str5 = "GO";
    const jsx2 = Fragment.jsx;
    const Text2 = onReset.Text;
    if (!restDoneResult) {
      str5 = module_594.fmtTime(restRemaining.restRemaining(state));
    }
    items7[1] = jsx2(Text2, obj15);
    jsxs6Result = jsxs6(Pressable, obj11);
  }
  items9 = [jsxs6Result, ];
  if (jsx3Result) {
    const obj17 = {
      onPress: function confirmReset() {
          const Alert = onReset.Alert;
          const items = [{ text: "Cancel", style: "cancel" }, ];
          const obj = { text: "Reset", style: "destructive", onPress: onReset };
          items[1] = obj;
          return Alert.alert("Reset Day " + state.day + "?", "All ticks on this day are cleared.", items);
        },
      style: closure_5.resetBtn,
      children: <onReset.Text {...obj18} />
    };
    const jsx3 = Fragment.jsx;
    const Pressable2 = onReset.Pressable;
    obj18 = { style: closure_5.resetLabel, children: "RESET" };
    jsx3Result = jsx3(Pressable2, obj17);
  }
  items9[1] = jsx3Result;
  items4[1] = jsxs5(View5, obj10);
  return <View style={closure_5.row}>{items4}</View>;
}
