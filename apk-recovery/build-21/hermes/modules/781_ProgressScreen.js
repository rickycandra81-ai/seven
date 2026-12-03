// Module ID: 781
// Function ID: 8676
// Name: ProgressScreen
// Dependencies: [114, 74, 782, 895, 896, 593, 598, 619, 594, 288]
// Exports: ProgressScreen

// Module 781 (ProgressScreen)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_782_mod from "module_782" /* 782 */;
import BodyMap_mod from "BodyMap" /* 895 */;
import UpdateCard from "UpdateCard" /* 896 */;
import module_593 from "module_593" /* 593 */;
import closure_6 from "P" /* 598 */;
import restRemaining from "restRemaining" /* 619 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

let tmp5;
function Card(children) {
  children = children.children;
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const items = [, ];
  items[0] = <react-native.Text style={closure_10.cardLabel}>{arg0.label}</react-native.Text>;
  items[1] = children;
  return <View style={closure_10.card}>{items}</View>;
}
function Stat(children) {
  const items = [closure_10.card, { flex: 1 }];
  const value = children.value;
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const items1 = [, ];
  items1[0] = <react-native.Text style={closure_10.cardLabel}>{arg0.label}</react-native.Text>;
  items1[1] = <react-native.Text style={closure_10.statValue}>{value}</react-native.Text>;
  return <View style={items}>{items1}</View>;
}
let module_782 = module_782_mod;
if (!module_782) {
  tmp5 = { default: module_782 };
  const obj = { default: module_782 };
} else {
  tmp5 = module_782;
}
module_782 = tmp5;
let BodyMap = BodyMap_mod;
const StyleSheet = react_native.StyleSheet;
let obj2 = { fontFamily: module_594.FONT.condensed800, fontSize: 40, lineHeight: 36, color: module_594.COLORS.paper, marginBottom: 6 };
let obj3 = { backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, borderRadius: 18, padding: 16 };
let obj4 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
let obj5 = { fontFamily: module_594.FONT.condensed800, fontSize: 40, lineHeight: 36, color: module_594.COLORS.paper, marginTop: 10 };
let obj7 = { flex: 1, textAlign: "center", fontFamily: module_594.FONT.condensed700, fontSize: 11, color: module_594.COLORS.paperFaint };
let obj8 = { fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 21, color: module_594.COLORS.paperFaint, marginTop: 10 };
let obj9 = { flexDirection: "row", borderWidth: 1, borderColor: module_594.COLORS.hairlineStrong, borderRadius: 100, overflow: "hidden" };
let obj11 = { fontFamily: module_594.FONT.body500, fontSize: 13 };
let obj12 = { fontFamily: module_594.FONT.condensed800, fontSize: 34, lineHeight: 31, color: module_594.COLORS.paper };
let obj14 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
let obj15 = { position: "relative", marginTop: 12, borderRadius: 12, backgroundColor: module_594.COLORS.inner, paddingVertical: 10, paddingHorizontal: 8 };
const rect = { position: "absolute", right: 10, top: 6, fontFamily: module_594.FONT.condensed700, fontSize: 10, color: module_594.COLORS.paperFaint };
const rect1 = { position: "absolute", right: 10, bottom: 6, fontFamily: module_594.FONT.condensed700, fontSize: 10, color: module_594.COLORS.paperFaint };
let obj16 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.1, color: module_594.COLORS.paper };
let obj17 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.1, color: module_594.COLORS.paperDim };
let obj18 = { marginTop: 14, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 12, backgroundColor: module_594.COLORS.inner };
let obj19 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1.4, color: module_594.COLORS.warn };
let obj20 = { fontFamily: module_594.FONT.condensed600, fontSize: 12, lineHeight: 18, letterSpacing: 0.7, color: module_594.COLORS.paper };
let obj22 = { fontFamily: module_594.FONT.body400, fontSize: 13, lineHeight: 19, color: module_594.COLORS.paperDim, marginTop: 2 };
let obj23 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, color: module_594.COLORS.paperDim };
let obj24 = { fontFamily: module_594.FONT.body500, fontSize: 16, color: module_594.COLORS.paper };
let obj25 = { fontFamily: module_594.FONT.condensed800, fontSize: 22, color: module_594.COLORS.accent };
let obj26 = { height: "100%", borderRadius: 100, backgroundColor: module_594.COLORS.accent };
let obj27 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, lineHeight: 14, letterSpacing: 0.9, color: module_594.COLORS.paperFaint, marginTop: 7 };
let obj29 = { flex: 1, fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 20, color: module_594.COLORS.paperDim };
let obj30 = { fontFamily: module_594.FONT.condensed700, fontSize: 14 };
let obj32 = { flex: 1, height: 46, borderRadius: 12, backgroundColor: module_594.COLORS.accent, alignItems: "center", justifyContent: "center" };
let obj34 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, letterSpacing: 1.8, color: module_594.COLORS.paper };
const obj10 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1 };
const obj13 = { fontFamily: module_594.FONT.condensed700, fontSize: 15 };
const obj21 = { color: module_594.COLORS.paperFaint };
const obj28 = { width: 30, fontFamily: module_594.FONT.condensed700, fontSize: 12, color: module_594.COLORS.paperFaint };
const obj31 = { fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 21, color: module_594.COLORS.paperDim };
const obj33 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, letterSpacing: 1.8, color: module_594.COLORS.accentInk };
const obj6 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, color: module_594.COLORS.paperDim };
const styles = StyleSheet.create({ h1: obj2, card: obj3, cardLabel: obj4, statValue: obj5, barRow: { flexDirection: "row", gap: 6, alignItems: "flex-end", height: 120, marginTop: 14 }, barCol: { flex: 1, minWidth: 0, height: "100%", justifyContent: "flex-end", alignItems: "center", gap: 6 }, barVal: obj6, barLabel: obj7, empty: obj8, toggle: obj9, toggleBtn: { paddingVertical: 6, paddingHorizontal: 10 }, toggleText: obj10, chip: { height: 32, paddingHorizontal: 12, borderRadius: 100, borderWidth: 1, alignItems: "center", justifyContent: "center" }, chipText: obj11, kgLast: obj12, kgDelta: obj13, kgSessions: obj14, chartBox: obj15, axisTop: rect, axisBottom: rect1, topName: obj16, topValue: obj17, missBox: obj18, missLabel: obj19, missList: obj20, missArea: obj21, missMoves: obj22, cycleNum: obj23, holdName: obj24, holdBest: obj25, holdTrack: { height: 6, borderRadius: 100, backgroundColor: "rgba(255,255,255,0.07)", marginTop: 9, overflow: "hidden" }, holdFill: obj26, holdGoal: obj27, subDay: obj28, subLine: obj29, subDelta: obj30, privacyText: obj31, backupBtn: obj32, backupBtnText: obj33, restoreBtn: { flex: 1, height: 46, borderRadius: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.16)", alignItems: "center", justifyContent: "center" }, restoreBtnText: obj34 });

export function ProgressScreen() {
  let COLORS;
  let COLORS2;
  let DAYS;
  let Fragment2;
  let Fragment3;
  let View10;
  let View13;
  let chartEx;
  let constants;
  let items1;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items2;
  let items20;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let jsx10;
  let jsx11;
  let jsx12;
  let jsx13;
  let jsx2;
  let jsx9;
  let jsxResult;
  let jsxs13;
  let jsxs16;
  let jsxs3;
  let jsxs3Result;
  let jsxs8;
  let mapped;
  let obj24;
  let obj25;
  let obj47;
  let obj49;
  let obj51;
  let str4;
  let str6;
  const store = restRemaining.useStore();
  let state = store.state;
  const actions = store.actions;
  const volBarsResult = closure_6.volBars(state);
  const kgKeysResult = closure_6.kgKeys(state);
  let str = state.chartEx;
  const indexOf = kgKeysResult.indexOf;
  if (!str) {
    str = "";
  }
  if (indexOf(str) !== -1) {
    chartEx = state.chartEx;
  } else {
    let num = 0;
    chartEx = kgKeysResult[0];
  }
  let kgChartResult = null;
  if (chartEx) {
    kgChartResult = closure_6.kgChart(state, chartEx);
  }
  BodyMap = kgChartResult;
  const substitutionsResult = closure_6.substitutions(state);
  const holdStatsResult = closure_6.holdStats(state);
  const bodyViewResult = closure_6.bodyView(state);
  let jsxs = Fragment.jsxs;
  const ScrollView = state.ScrollView;
  let items = [<state.Text style={closure_10.h1}>{"Progress"}</state.Text>, , , , , , , , , ];
  let jsxs2 = Fragment.jsxs;
  let View = state.View;
  const obj3 = { style: { flexDirection: "row", gap: 10 }, children: items1 };
  items1 = [<Stat label="DAY STREAK" value={String(state.streak)} />, ];
  items1[1] = <Stat label="SETS THIS CYCLE" value={String(closure_6.setsTotal(state))} />;
  items[1] = jsxs2(View, obj3);
  let jsx = Fragment.jsx;
  if (volBarsResult.length > 0) {
    const obj7 = { children: items2 };
    ({ jsxs: jsxs3, Fragment, jsx: jsx2 } = Fragment);
    let View2 = state.View;
    const obj8 = {
      style: closure_10.barRow,
      children: volBarsResult.map((children, index) => {
          let str;
          const jsxs = Fragment.jsxs;
          const View = state.View;
          const items = [, ];
          items[0] = <state.Text style={closure_1_10.barVal}>{arg0.val}</state.Text>;
          const size = { width: "100%", height: "" + Math.round(children.frac * 100) + "%", borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomLeftRadius: 2, borderBottomRightRadius: 2, backgroundColor: str };
          const jsx = Fragment.jsx;
          const View2 = state.View;
          str = "rgba(242,244,247,0.28)";
          if (children.current) {
            str = constants.COLORS.paper;
          }
          items[1] = <View2 style={size} />;
          return <View key={arg1} style={closure_1_10.barCol}>{items}</View>;
        })
    };
    items2 = [jsx2(View2, obj8), ];
    const jsx3 = Fragment.jsx;
    let View3 = state.View;
    const obj9 = { style: { flexDirection: "row", gap: 6, marginTop: 7 }, children: volBarsResult.map((children, index) => <state.Text key={arg1} style={closure_1_10.barLabel}>{arg0.label}</state.Text>) };
    items2[1] = jsx3(View3, obj9);
    jsxs3Result = jsxs3(Fragment, obj7);
  } else {
    let str2 = "Finish a day to start the chart.";
    jsxs3Result = <state.Text style={closure_10.empty}>{"Finish a day to start the chart."}</state.Text>;
  }
  items[2] = <tmp6 label="VOLUME PER SESSION · KG × REPS">{jsxs3Result}</tmp6>;
  const jsxs4 = Fragment.jsxs;
  const View4 = state.View;
  const jsxs5 = Fragment.jsxs;
  const View5 = state.View;
  const obj12 = { style: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: items3 };
  items3 = [, ];
  const obj11 = { style: closure_10.card, children: items9 };
  items3[0] = <state.Text style={closure_10.cardLabel}>{"WEIGHT TREND"}</state.Text>;
  const obj15 = {
    onPress() {
      return actions.setChartMode("kg");
    },
    style: items4,
    children: <state.Text style={items5}>{"TOP SET"}</state.Text>
  };
  items4 = [closure_10.toggleBtn, ];
  let str3 = "transparent";
  const obj16 = { backgroundColor: str4 };
  str4 = "transparent";
  const jsxs6 = Fragment.jsxs;
  const View6 = state.View;
  const jsx4 = Fragment.jsx;
  let Pressable = state.Pressable;
  const obj14 = { style: closure_10.toggle, children: items6 };
  if (state.chartMode !== "1rm") {
    str4 = module_594.COLORS.paper;
  }
  items4[1] = obj16;
  items5 = [closure_10.toggleText, ];
  const obj17 = { color: state.chartMode === "1rm" ? COLORS.paperDim : COLORS.ink };
  COLORS = module_594.COLORS;
  items5[1] = obj17;
  items6 = [jsx4(Pressable, obj15), ];
  const obj18 = {
    onPress() {
      return actions.setChartMode("1rm");
    },
    style: items7,
    children: <state.Text style={items8}>{"EST. 1RM"}</state.Text>
  };
  items7 = [closure_10.toggleBtn, ];
  const jsx5 = Fragment.jsx;
  const Pressable2 = state.Pressable;
  const obj19 = { backgroundColor: str3 };
  if (state.chartMode === "1rm") {
    str3 = module_594.COLORS.paper;
  }
  items7[1] = obj19;
  items8 = [closure_10.toggleText, ];
  const obj20 = { color: state.chartMode === "1rm" ? COLORS2.ink : COLORS2.paperDim };
  COLORS2 = module_594.COLORS;
  items8[1] = obj20;
  items6[1] = jsx5(Pressable2, obj18);
  items3[1] = jsxs6(View6, obj14);
  items9 = [jsxs5(View5, obj12), ];
  if (kgKeysResult.length === 0) {
    jsxResult = <state.Text style={closure_10.empty}>{"Each exercise gets a line once you finish a day with its weight logged."}</state.Text>;
  } else {
    let jsxs7Result;
    const obj22 = { children: items10 };
    const obj23 = { horizontal: true, showsHorizontalScrollIndicator: false, style: obj24, children: jsx13(View13, obj25) };
    obj24 = { marginTop: 14 };
    ({ jsxs: jsxs16, Fragment: Fragment3, jsx: jsx12 } = Fragment);
    const ScrollView2 = state.ScrollView;
    jsx13 = Fragment.jsx;
    View13 = state.View;
    obj25 = {
      style: { flexDirection: "row", gap: 6, paddingBottom: 2 },
      children: kgKeysResult.map((item) => {
          let COLORS;
          let COLORS2;
          let str;
          state = item;
          const items = [closure_1_10.chip, ];
          const obj2 = { backgroundColor: str, borderColor: item === chartEx ? COLORS.paper : COLORS.hairlineStrong };
          str = "transparent";
          const jsx = Fragment.jsx;
          const Pressable = state.Pressable;
          if (item === chartEx) {
            str = constants.COLORS.paper;
          }
          COLORS = constants.COLORS;
          items[1] = obj2;
          const items1 = [closure_1_10.chipText, ];
          const obj4 = { color: item === chartEx ? COLORS2.ink : COLORS2.paperDim };
          COLORS2 = constants.COLORS;
          items1[1] = obj4;
          return <Pressable key={arg0} onPress={function onPress() {
            return chartEx.setChartEx(closure_0);
          }} style={items}><state.Text style={items1}>{state.kgHist[arg0].n}</state.Text></Pressable>;
        })
    };
    items10 = [jsx12(ScrollView2, obj23), ];
    if (kgChartResult) {
      const jsxs7 = obj62.jsxs;
      const obj26 = { children: items13 };
      const obj27 = { style: { flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 16 }, children: items11 };
      ({ Fragment: Fragment2, jsxs: jsxs8 } = Fragment);
      const View7 = state.View;
      items11 = [<state.Text style={closure_10.kgLast}>{kgChartResult.last}</state.Text>, , , ];
      const obj29 = { style: items12, children: kgChartResult.delta };
      items12 = [closure_10.kgDelta, ];
      const jsx6 = Fragment.jsx;
      let Text = state.Text;
      const obj30 = { color: str6 };
      if (kgChartResult.rising > 0) {
        str6 = module_594.COLORS.up;
      } else {
        str6 = "rgba(242,244,247,0.5)";
        if (kgChartResult.rising < 0) {
          str6 = module_594.COLORS.down;
        }
      }
      items12[1] = obj30;
      items11[1] = jsx6(Text, obj29);
      const obj32 = { flex: 1 };
      items11[2] = <state.View style={obj32} />;
      items11[3] = <state.Text style={closure_10.kgSessions}>{kgChartResult.sessions}</state.Text>;
      items13 = [jsxs8(View7, obj27), ];
      const obj34 = { style: closure_10.chartBox, children: items15 };
      let size = { viewBox: "0 0 " + closure_6.CHART_W + " " + closure_6.CHART_H, width: "100%", height: 110, children: items14 };
      let _HermesInternal = HermesInternal;
      const jsxs9 = Fragment.jsxs;
      const View8 = state.View;
      const jsxs10 = Fragment.jsxs;
      items14 = [<actions.Line x1={0} y1={12} x2={closure_6.CHART_W} y2={12} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />, , , ];
      const _default = chartEx.default;
      items14[1] = <actions.Line x1={0} y1={88} x2={closure_6.CHART_W} y2={88} stroke="rgba(255,255,255,0.07)" strokeDasharray="3 4" />;
      const xy = kgChartResult.xy;
      const jsx7 = Fragment.jsx;
      const Polyline = actions.Polyline;
      const obj37 = { points: mapped.join(" "), fill: "none", stroke: module_594.COLORS.accent, strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" };
      mapped = xy.map((item) => {
        const first = item[0];
        const obj2 = item[1];
        const toFixedResult = first.toFixed(1);
        return "" + toFixedResult + "," + obj2.toFixed(1);
      });
      items14[2] = jsx7(Polyline, obj37);
      const xy1 = kgChartResult.xy;
      items14[3] = xy1.map((cx, index) => {
        let num = 2.5;
        const jsx = Fragment.jsx;
        const Circle = actions.Circle;
        if (index === kgChartResult.xy.length - 1) {
          num = 4;
        }
        return <Circle key={arg1} cx={arg0[0]} cy={arg0[1]} r={num} fill={constants.COLORS.accent} />;
      });
      items15 = [jsxs10(_default, size), , ];
      items15[1] = <state.Text style={closure_10.axisTop}>{kgChartResult.max}</state.Text>;
      items15[2] = <state.Text style={closure_10.axisBottom}>{kgChartResult.min}</state.Text>;
      items13[1] = jsxs9(View8, obj34);
      jsxs7Result = jsxs7(Fragment2, obj26);
    } else {
      jsxs7Result = <state.Text style={closure_10.empty}>{"1RM estimates start from your next finished session with reps logged."}</state.Text>;
    }
    items10[1] = jsxs7Result;
    jsxResult = jsxs16(Fragment3, obj22);
  }
  items9[1] = jsxResult;
  items[3] = jsxs4(View4, obj11);
  const jsxs11 = Fragment.jsxs;
  const obj41 = { label: "MUSCLES \u00B7 LAST 7 DAYS", children: items16 };
  items16 = [, , , ];
  items16[0] = <BodyMap.BodyMap front={bodyViewResult.front} back={bodyViewResult.back} />;
  items16[1] = <BodyMap.BodyLegend />;
  const top = bodyViewResult.top;
  items16[2] = <state.View style={{ gap: 8, marginTop: 16 }}>{top.map((children) => {
    const jsxs = Fragment.jsxs;
    const View = state.View;
    const items = [, ];
    items[0] = <state.Text style={closure_1_10.topName}>{arg0.name}</state.Text>;
    items[1] = <state.Text style={closure_1_10.topValue}>{arg0.value}</state.Text>;
    return <View key={arg0.name} style={{ flexDirection: "row", justifyContent: "space-between" }}>{items}</View>;
  })}</state.View>;
  let jsxs12Result = bodyViewResult.missing.length > 0;
  const tmp65 = Card;
  if (jsxs12Result) {
    const jsxs12 = Fragment.jsxs;
    const View9 = state.View;
    const obj44 = { style: closure_10.missBox, children: items17 };
    items17 = [<state.Text style={closure_10.missLabel}>{"NOT TRAINED THIS WEEK"}</state.Text>, ];
    const missingTips = bodyViewResult.missingTips;
    items17[1] = missingTips.map((muscle) => {
      let items;
      let moves;
      const jsxs = Fragment.jsxs;
      const View = state.View;
      const jsxs2 = Fragment.jsxs;
      const Text = state.Text;
      const obj2 = { style: closure_1_10.missList, children: items };
      items = [, ];
      const str = muscle.muscle;
      items[0] = str.toUpperCase();
      let jsxResult = !(!muscle.area);
      if (jsxResult) {
        const jsx = Fragment.jsx;
        const Text2 = state.Text;
        const _HermesInternal = HermesInternal;
        const str2 = muscle.area;
        jsxResult = <Text2 style={closure_1_10.missArea}>{"  \u00B7  " + str2.toUpperCase()}</Text2>;
      }
      items[1] = jsxResult;
      const items1 = [jsxs2(Text, obj2), ];
      let jsx2Result = muscle.moves.length > 0;
      if (jsx2Result) {
        const obj4 = { style: closure_1_10.missMoves, children: "TRY  " + moves.join("  \u00B7  ") };
        moves = muscle.moves;
        const jsx2 = Fragment.jsx;
        const Text3 = state.Text;
        const _HermesInternal2 = HermesInternal;
        jsx2Result = jsx2(Text3, obj4);
      }
      items1[1] = jsx2Result;
      return <View key={arg0.muscle} style={{ marginTop: 8 }}>{items1}</View>;
    });
    jsxs12Result = jsxs12(View9, obj44);
  }
  items16[3] = jsxs12Result;
  items[4] = jsxs11(tmp65, obj41);
  const obj46 = { label: "CYCLE COMPLETION", children: <state.View {...obj47} /> };
  obj47 = {
    style: { flexDirection: "row", gap: 5, marginTop: 12 },
    children: DAYS.map((exs, index) => {
      let str;
      let str2;
      const sum = index + 1;
      const countDoneResult = closure_1_6.countDone(state, sum);
      const size = { width: "100%", height: 52, borderRadius: 9, borderWidth: 1, borderColor: str, backgroundColor: str2 };
      str = "rgba(255,255,255,0.2)";
      const jsxs = Fragment.jsxs;
      const View = state.View;
      const jsx = Fragment.jsx;
      const View2 = state.View;
      const length = exs.exs.length;
      if (sum !== state.day) {
        str = constants.COLORS.borderSoft;
      }
      if (countDoneResult === length) {
        str2 = constants.COLORS.paper;
      } else {
        str2 = "rgba(255,255,255,0.14)";
        if (!countDoneResult) {
          str2 = constants.COLORS.fillSoft;
        }
      }
      const items = [<View2 style={size} />, ];
      items[1] = <state.Text style={closure_1_10.cycleNum}>{sum}</state.Text>;
      return <View key={sum} style={{ flex: 1, alignItems: "center", gap: 7 }}>{items}</View>;
    })
  };
  DAYS = module_593.DAYS;
  const jsx8 = Fragment.jsx;
  items[5] = jsx8(Card, obj46);
  const obj48 = { label: "SKILL LADDERS", children: jsx10(state.View, obj49) };
  ({ jsx: jsx9, jsx: jsx10 } = Fragment);
  obj49 = {
    style: { gap: 16, marginTop: 14 },
    children: holdStatsResult.map((children) => {
      let items;
      const jsxs = Fragment.jsxs;
      const View = state.View;
      const jsxs2 = Fragment.jsxs;
      const View2 = state.View;
      const obj2 = { style: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", gap: 8 }, children: items };
      items = [, ];
      items[0] = <state.Text style={closure_1_10.holdName}>{arg0.name}</state.Text>;
      items[1] = <state.Text style={closure_1_10.holdBest}>{arg0.best}</state.Text>;
      const items1 = [jsxs2(View2, obj2), , ];
      const items2 = [closure_1_10.holdFill, ];
      const jsx = Fragment.jsx;
      const View3 = state.View;
      items2[1] = { width: "" + Math.round(children.frac * 100) + "%" };
      ({ width: "" + Math.round(children.frac * 100) + "%" });
      items1[1] = <View3 style={closure_1_10.holdTrack}><state.View style={items2} /></View3>;
      items1[2] = <state.Text style={closure_1_10.holdGoal}>{arg0.goal}</state.Text>;
      return <View key={arg0.name}>{items1}</View>;
    })
  };
  items[6] = jsx9(Card, obj48);
  const obj50 = { label: "SUBSTITUTIONS THIS CYCLE", children: jsxs13(View10, obj51) };
  obj51 = { style: { gap: 10, marginTop: 14 }, children: items18 };
  ({ jsx: jsx11, jsxs: jsxs13 } = Fragment);
  View10 = state.View;
  items18 = [
    substitutionsResult.map((children, index) => {
      let str;
      const items = ["D", children.day];
      const jsxs = Fragment.jsxs;
      const View = state.View;
      const items1 = [<state.Text style={closure_1_10.subDay}>{items}</state.Text>, , ];
      items1[1] = <state.Text style={closure_1_10.subLine}>{arg0.line}</state.Text>;
      const items2 = [closure_1_10.subDelta, ];
      const obj5 = { color: str };
      str = "rgba(242,244,247,0.35)";
      const jsx = Fragment.jsx;
      const Text = state.Text;
      if (children.better) {
        str = constants.COLORS.paperDim;
      }
      items2[1] = obj5;
      items1[2] = <Text style={items2}>{arg0.delta}</Text>;
      return <View key={arg1} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>{items1}</View>;
    }),

  ];
  let jsxResult1 = substitutionsResult.length === 0;
  const tmp73 = Card;
  if (jsxResult1) {
    jsxResult1 = <state.Text style={closure_10.empty}>{"None yet. Swap an exercise when a machine is taken and it shows up here."}</state.Text>;
  }
  items18[1] = jsxResult1;
  items[7] = jsx11(tmp73, obj50);
  items[8] = <UpdateCard.UpdateCard />;
  const jsxs14 = Fragment.jsxs;
  const View11 = state.View;
  const obj53 = { style: closure_10.card, children: items19 };
  items19 = [, ];
  items19[0] = <state.Text style={closure_10.privacyText}>{"Everything is stored on this device only. Save a backup file now and then so reinstalling does not wipe your history."}</state.Text>;
  const jsxs15 = Fragment.jsxs;
  const View12 = state.View;
  const obj55 = { style: { flexDirection: "row", gap: 8, marginTop: 14 }, children: items20 };
  items20 = [, ];
  items20[0] = <state.Pressable onPress={actions.exportBackup} style={closure_10.backupBtn}><state.Text style={closure_10.backupBtnText}>{"SAVE BACKUP"}</state.Text></state.Pressable>;
  items20[1] = <state.Pressable onPress={actions.restoreBackup} style={closure_10.restoreBtn}><state.Text style={closure_10.restoreBtnText}>{"RESTORE"}</state.Text></state.Pressable>;
  items19[1] = jsxs15(View12, obj55);
  items[9] = jsxs14(View11, obj53);
  return <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 18, paddingTop: 20, paddingBottom: 30, gap: 12 }}>{items}</ScrollView>;
}
