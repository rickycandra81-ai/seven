// Module ID: 908
// Function ID: 9902
// Name: ExerciseCard
// Dependencies: [909, 114, 74, 600, 593, 920, 598, 601, 619, 594, 618, 924, 925, 288]
// Exports: ExerciseCard

// Module 908 (ExerciseCard)
import module_909 from "module_909" /* 909 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_600 from "module_600" /* 600 */;
import module_593 from "module_593" /* 593 */;
import DemoImage_mod from "DemoImage" /* 920 */;
import closure_6 from "P" /* 598 */;
import module_601_mod from "module_601" /* 601 */;
import restRemaining_mod from "restRemaining" /* 619 */;
import module_594_mod from "module_594" /* 594 */;
import module_618_mod from "module_618" /* 618 */;
import RestPill_mod from "RestPill" /* 924 */;
import SetRow_mod from "SetRow" /* 925 */;
import Fragment_mod from "Fragment" /* 288 */;

let DemoImage = DemoImage_mod;
let module_601 = module_601_mod;
let restRemaining = restRemaining_mod;
let module_594 = module_594_mod;
let module_618 = module_618_mod;
let RestPill = RestPill_mod;
let SetRow = SetRow_mod;
let Fragment = Fragment_mod;
const StyleSheet = react_native.StyleSheet;
let obj = { backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, borderRadius: 20, padding: 14, gap: 14 };
let obj2 = { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: module_594.COLORS.hairline, backgroundColor: module_594.COLORS.inner };
let obj3 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.4, color: module_594.COLORS.paperDim, textAlign: "center" };
let obj4 = { alignSelf: "flex-start", backgroundColor: module_594.COLORS.paperDim, borderRadius: 5, paddingVertical: 4, paddingHorizontal: 6 };
let obj5 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1.2, color: module_594.COLORS.accentInk };
let obj6 = { fontFamily: module_594.FONT.condensed700, fontSize: 30, color: module_594.COLORS.paper };
let obj7 = { fontFamily: module_594.FONT.body400, fontSize: 13, color: module_594.COLORS.paperFaint };
let obj8 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.1, backgroundColor: module_594.COLORS.fillMed, paddingVertical: 6, paddingHorizontal: 8, borderRadius: 7, overflow: "hidden" };
let obj9 = { fontFamily: module_594.FONT.condensed600, fontSize: 12, lineHeight: 17, letterSpacing: 0.7, color: module_594.COLORS.paperFaint };
let obj10 = { fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 20, color: module_594.COLORS.paperDim };
let obj11 = { alignSelf: "flex-start", backgroundColor: module_594.COLORS.accent, borderRadius: 100, paddingVertical: 9, paddingHorizontal: 12 };
let obj12 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.2, color: module_594.COLORS.accentInk };
let obj13 = { gap: 6, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 12, backgroundColor: module_594.COLORS.inner };
let obj14 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 16, letterSpacing: 0.9, color: module_594.COLORS.paperDim };
let obj15 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 16, letterSpacing: 0.9, color: module_594.COLORS.load };
let obj16 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 16, letterSpacing: 0.9, color: module_594.COLORS.paperFaint };
let obj17 = { flex: 1, fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 16, letterSpacing: 0.7, color: module_594.COLORS.good };
let obj18 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.3, color: module_594.COLORS.goodInk, backgroundColor: module_594.COLORS.good, paddingVertical: 7, paddingHorizontal: 10, borderRadius: 100, overflow: "hidden" };
let obj19 = { flex: 1, fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 16, letterSpacing: 0.7, color: module_594.COLORS.warn };
let obj20 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.3, color: module_594.COLORS.warnInk, backgroundColor: module_594.COLORS.warn, paddingVertical: 7, paddingHorizontal: 10, borderRadius: 100, overflow: "hidden" };
let obj24 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 0.9, color: module_594.COLORS.ink };
let obj25 = { flex: 1, minWidth: 140, fontFamily: module_594.FONT.condensed600, fontSize: 11, lineHeight: 15, letterSpacing: 0.9, color: module_594.COLORS.paperFaint };
let obj27 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, color: module_594.COLORS.load };
let obj28 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, lineHeight: 17, letterSpacing: 0.9, color: module_594.COLORS.paperDim };
let obj30 = { fontFamily: module_594.FONT.condensed700, fontSize: 17, letterSpacing: 2.4 };
let obj31 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
let obj32 = { width: 18, fontFamily: module_594.FONT.condensed700, fontSize: 12 };
let obj34 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 0.9 };
let obj36 = { fontFamily: module_594.FONT.condensed700, fontSize: 16 };
let obj37 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1, opacity: 0.7 };
let obj38 = { fontFamily: module_594.FONT.condensed700, fontSize: 12, letterSpacing: 1.2, color: module_594.COLORS.paperDim };
let obj40 = { fontFamily: module_594.FONT.condensed600, fontSize: 11, lineHeight: 15, letterSpacing: 1.1, color: module_594.COLORS.paperFaint, paddingTop: 2, paddingBottom: 6 };
let obj42 = { fontFamily: module_594.FONT.body500, fontSize: 14, lineHeight: 16 };
let obj44 = { fontFamily: module_594.FONT.condensed700, fontSize: 15 };
const obj21 = { width: 30, fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
const obj22 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8 };
const obj23 = { backgroundColor: module_594.COLORS.load, borderRadius: 4, paddingVertical: 3, paddingHorizontal: 5 };
const obj26 = { borderWidth: 1, borderColor: module_594.COLORS.loadLine, borderRadius: 100, paddingVertical: 8, paddingHorizontal: 12 };
const obj29 = { fontFamily: module_594.FONT.condensed700, fontSize: 16 };
const obj33 = { flex: 1, minWidth: 0, fontFamily: module_594.FONT.body500, fontSize: 14, lineHeight: 16 };
const obj35 = { width: 30, textAlign: "right", fontFamily: module_594.FONT.condensed700, fontSize: 13 };
const obj39 = { fontFamily: module_594.FONT.condensed700, fontSize: 16, color: module_594.COLORS.paperDim };
const obj41 = { width: 20, fontFamily: module_594.FONT.condensed700, fontSize: 12 };
const obj43 = { height: 3, backgroundColor: module_594.COLORS.borderSoft, marginTop: 7, borderRadius: 100, overflow: "hidden" };
const styles = StyleSheet.create({ card: obj, lockBanner: obj2, lockText: obj3, swapTag: obj4, swapTagText: obj5, stepImg: { width: "100%", aspectRatio: 2, borderRadius: 14, backgroundColor: "#E8DFF5" }, name: obj6, mandarin: obj7, groupChip: obj8, muscleLine: obj9, howto: obj10, levelUp: obj11, levelUpText: obj12, lastBox: obj13, lastLine: obj14, bestLine: obj15, e1Line: obj16, suggest: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 12, backgroundColor: "rgba(74,222,128,0.08)", borderWidth: 1, borderColor: "rgba(74,222,128,0.4)" }, suggestText: obj17, suggestApply: obj18, block: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 12, backgroundColor: "rgba(251,191,36,0.08)", borderWidth: 1, borderColor: "rgba(251,191,36,0.4)" }, blockText: obj19, blockGo: obj20, headRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 8 }, headSet: obj21, headLoad: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }, headLabel: obj22, unitChip: obj23, unitChipText: obj24, hint: obj25, adjustBtn: obj26, adjustText: obj27, isoTarget: obj28, isoSet: { flex: 1, height: 40, borderRadius: 11, alignItems: "center", justifyContent: "center" }, isoSetText: obj29, isoBtn: { height: 56, borderRadius: 14, borderWidth: 1, alignItems: "center", justifyContent: "center" }, isoBtnText: obj30, sectionLabel: obj31, ladderRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 11, borderWidth: 1 }, ladderNum: obj32, ladderName: obj33, ladderBest: obj34, ladderTarget: obj35, pill: { flex: 1, height: 38, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }, pillLeft: { borderTopLeftRadius: 10, borderBottomLeftRadius: 10, borderTopRightRadius: 3, borderBottomRightRadius: 3 }, pillRight: { borderTopRightRadius: 10, borderBottomRightRadius: 10, borderTopLeftRadius: 3, borderBottomLeftRadius: 3 }, pillNum: obj36, pillWord: obj37, altsToggle: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 44, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.16)" }, altsLabel: obj38, altsCaret: obj39, altsHint: obj40, altRow: { flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 11, paddingHorizontal: 12, borderRadius: 11, borderWidth: 1 }, altRank: obj41, altName: obj42, altTrack: obj43, altFill: { height: "100%", borderRadius: 100 }, altPct: obj44 });

export function ExerciseCard(day) {
  let COLORS;
  let COLORS2;
  let COLORS3;
  let COLORS4;
  let COLORS5;
  let COLORS6;
  let COLORS7;
  let StringResult;
  let Text10;
  let Text11;
  let Text13;
  let Text2;
  let Text5;
  let Text6;
  let Text9;
  let bd;
  let closure_10;
  let closure_7;
  let closure_9;
  let combined;
  let combined1;
  let convResult;
  let first;
  let fitLoadResult;
  let items;
  let items11;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let items24;
  let items26;
  let items27;
  let items29;
  let items3;
  let items31;
  let items32;
  let items33;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let jsx11;
  let jsx15;
  let jsx17;
  let jsx19;
  let jsx23;
  let jsx5;
  let jsx9;
  let loadText;
  let mapped;
  let name;
  let num14;
  let obj10;
  let obj15;
  let obj17;
  let obj19;
  let obj31;
  let obj38;
  let obj50;
  let obj52;
  let obj54;
  let obj57;
  let obj6;
  let obj60;
  let obj64;
  let obj82;
  let obj87;
  let padStartResult;
  let paper;
  let readOnly;
  let ref;
  let repTarget;
  let str39;
  let str45;
  let str46;
  let str47;
  let str50;
  let str51;
  let str58;
  let str61;
  let sub;
  let suggestionResult;
  day = day.day;
  const idx = day.idx;
  const onTitleBottom = day.onTitleBottom;
  const store = restRemaining.useStore();
  const state = store.state;
  const actions = store.actions;
  DemoImage = idx.useRef({ block: -1, name: -1 });
  function reportTitle(block, arg1) {
    let name;
    ref.current[block] = arg1;
    ({ block, name } = ref.current);
    if (block >= 0) {
      if (name >= 0) {
        if (onTitleBottom != null) {
          tmp(block + name);
        }
      }
    }
  }
  let num = 1;
  let tmp2 = actions.DAYS[day - 1].exs[idx];
  module_601 = tmp2;
  const idResult = reportTitle.id(day, idx);
  restRemaining = idResult;
  const tmp4 = state.prog[idResult] || {};
  module_594 = tmp4;
  let jsxs13Result = tmp2.k === "hold";
  const L = tmp2.L;
  module_618 = L;
  let tmp6 = null;
  if (jsxs13Result) {
    tmp6 = null;
    if (L) {
      const tmp7 = module_601;
      tmp6 = module_601.SK[L];
    }
  }
  let num2 = 0;
  if (tmp6) {
    num2 = 0;
    if (L) {
      let tmp8 = reportTitle;
      num2 = reportTitle.lv(state, L);
    }
  }
  let tmp9 = null;
  if (tmp6) {
    tmp9 = tmp6.steps[num2];
  }
  let num3 = 0;
  if (tmp9) {
    num3 = tmp9[num];
  }
  Fragment = tmp10;
  const setsForResult = reportTitle.setsFor(state, day, idx);
  const doneOfResult = reportTitle.doneOf(state, day, idx);
  if (tmp9) {
    name = tmp9[0];
  } else {
    name = tmp4.sub || tmp2.n;
  }
  if (tmp2.n === "Pull up" || jsxs13Result) {
    items = [];
  } else {
    let tmp15 = reportTitle;
    items = reportTitle.ranked(state, day, idx, tmp2.n);
  }
  let str = state.unit;
  if (!str) {
    str = module_618.SETTINGS.weightUnit;
  }
  function conv(step) {
    let result = step;
    if (str !== "kg") {
      const _Math = Math;
      result = Math.round(step * 2.20462 * 10) / 10;
    }
    return result;
  }
  const key = reportTitle.loadKey(name);
  let num4 = 0;
  if (!tmp4.sub) {
    num4 = 0;
    if (tmp4.kg !== undefined) {
      num4 = tmp4.kg;
    }
  }
  const load = reportTitle.getLoad(state, name, num4);
  if (key in state.loadText) {
    StringResult = state.loadText[key];
  } else {
    const _String = String;
    StringResult = String(tmp22);
  }
  const parsed = parseFloat(StringResult);
  if (key in state.loadText) {
    const _isNaN = isNaN;
    if (!isNaN(parsed)) {
      if (parsed >= 0) {
        let str2 = "kg";
        let result = parsed;
        const fitLoad = reportTitle.fitLoad;
        if (str !== "kg") {
          result = parsed / 2.20462;
        }
        fitLoad(name, result);
      }
    }
  }
  const viewOnlyResult = reportTitle.viewOnly(state, day);
  let eligibleHeavyResult = reportTitle.eligibleHeavy(day, idx) && !reportTitle.autoHeavy(day) && !viewOnlyResult;
  const isHeavyBlockedResult = reportTitle.isHeavyBlocked(state, day, idx);
  let jsxs18Result = !tmp14 && tmp10 === 0 && !viewOnlyResult;
  let jsxs20Result = state.altsOpen === idResult;
  const busyOtherResult = tmp36 && reportTitle.busyOther(state, day, idx);
  let jsx24Result = state.restId === idResult;
  const tmp40 = jsx24Result && !restRemaining.restDone(state);
  const resting = tmp40;
  const restDoneResult = jsx24Result && restRemaining.restDone(state);
  if (tmp6) {
    bd = tmp6.bd;
  } else {
    bd = state.breakdownFor(name, tmp2.g);
  }
  const cnForResult = state.cnFor(name);
  const CANONResult = actions.CANON(name);
  let str3 = "";
  const repsValResult = reportTitle.repsVal(state, idResult);
  if (!jsxs13Result) {
    str3 = reportTitle.lastLine(state, CANONResult, str);
  }
  let str4 = "";
  if (!jsxs13Result) {
    str4 = reportTitle.bestLine(state, CANONResult, str);
  }
  let str5 = "";
  if (!jsxs13Result) {
    str5 = reportTitle.e1rmLine(state, CANONResult, load, repsValResult, str);
  }
  if (jsxs13Result) {
    suggestionResult = { show: false, kg: 0 };
  } else {
    suggestionResult = reportTitle.suggestion(state, CANONResult, setsForResult, load, tmp10);
  }
  let jsxs3Result = !jsxs13Result;
  let jsxs11Result = jsxs3Result;
  if (!jsxs13Result) {
    jsxs11Result = tmp10 > 0;
  }
  if (jsxs11Result) {
    jsxs11Result = tmp10 < setsForResult;
  }
  const midIdxResult = reportTitle.midIdx(state, day);
  let jsxs6Result = midIdxResult >= 0 && midIdxResult !== idx && !doneOfResult && tmp36;
  let items1 = [day, idx];
  const effect = idx.useEffect(() => {
    let exs;
    let prog;
    exs = actions.DAYS[exs - 1].exs;
    const items = [reportTitle.stepIdx(state, exs, idx, -1), reportTitle.stepIdx(state, exs, idx, 1)];
    const found = items.filter((item) => item !== idx && !exs[item].k);
    ref.prefetchDemos(found.map((item) => {
      let sub;
      const tmp2 = prog.prog[reportTitle.id(undefined, exs, item)];
      if (tmp2 != null) {
        sub = tmp2.sub;
      }
      if (!sub) {
        sub = exs[item].n;
      }
      return sub;
    }));
  }, items1);
  let closure_27 = tmp4.secs || [];
  let num6 = 0;
  if (tmp9) {
    num6 = state.holdBest[tmp9[0]] || 0;
  }
  let canLevelUpResult = reportTitle.canLevelUp(state, day, idx);
  let str6 = "";
  if (tmp6) {
    str6 = "";
    if (num2 < tmp6.steps.length - num) {
      str6 = tmp6.steps[num2 + num][0];
    }
  }
  let tmp70 = !tmp44;
  if (tmp70) {
    tmp70 = doneOfResult || busyOtherResult || tmp40 || state.timerId || viewOnlyResult;
  }
  const obj = { style: doneOfResult.card };
  let jsxResult = jsxs3Result;
  let jsxs = Fragment.jsxs;
  let View = onTitleBottom.View;
  if (!jsxs13Result) {
    jsxResult = tmp4.sub;
  }
  if (jsxResult) {
    let jsx = Fragment.jsx;
    let View2 = onTitleBottom.View;
    jsxResult = <View2 style={doneOfResult.swapTag}><onTitleBottom.Text style={doneOfResult.swapTagText}>{"SWAPPED"}</onTitleBottom.Text></View2>;
  }
  let items2 = [jsxResult, , , , , , , , , , , ];
  if (jsxs13Result) {
    let jsx2Result;
    if (tmp9) {
      let obj4 = { recyclingKey: tmp9[3], source: module_601.SK_IMG(tmp9[3]), style: doneOfResult.stepImg, contentFit: "contain", transition: 0, accessibilityLabel: name };
      let jsx2 = Fragment.jsx;
      const Image = day.Image;
      jsx2Result = jsx2(Image, obj4, tmp9[3]);
    }
    items2[1] = jsx2Result;
    let obj5 = {
      style: obj6,
      onLayout(nativeEvent) {
          reportTitle("block", nativeEvent.nativeEvent.layout.y);
        },
      children: items3
    };
    obj6 = { gap: 7 };
    let jsxs2 = Fragment.jsxs;
    let View3 = onTitleBottom.View;
    items3 = [
      <onTitleBottom.Text style={doneOfResult.name} onLayout={function onLayout(nativeEvent) {
          reportTitle("name", nativeEvent.nativeEvent.layout.y + nativeEvent.nativeEvent.layout.height);
        }}>{name}</onTitleBottom.Text>,
  ,
  ,

    ];
    let jsx3Result = !(!cnForResult);
    if (jsx3Result) {
      let obj8 = { style: doneOfResult.mandarin, children: "" + cnForResult[0] + " \u00B7 " + cnForResult[num] };
      let _HermesInternal = HermesInternal;
      let jsx3 = Fragment.jsx;
      let Text = onTitleBottom.Text;
      jsx3Result = jsx3(Text, obj8);
    }
    items3[1] = jsx3Result;
    let obj9 = { style: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 2 }, children: jsx5(Text2, obj10) };
    obj10 = { style: items4, children: combined };
    items4 = [doneOfResult.groupChip, ];
    let obj11 = { color: paper };
    let str10 = "BALANCE";
    const jsx4 = Fragment.jsx;
    const View4 = onTitleBottom.View;
    jsx5 = Fragment.jsx;
    Text2 = onTitleBottom.Text;
    const GROUP_HUE = module_594.GROUP_HUE;
    if (!jsxs13Result) {
      str10 = tmp2.g;
    }
    paper = GROUP_HUE[str10] || module_594.COLORS.paper;
    items4[1] = obj11;
    if (tmp6) {
      const _HermesInternal3 = HermesInternal;
      combined = "SKILL \u00B7 " + tmp6.label + " \u00B7 LEVEL " + num2 + num + "/" + tmp6.steps.length;
    } else {
      const _HermesInternal2 = HermesInternal;
      const str11 = bd[0][0];
      combined = "" + tmp2.g + " \u00B7 " + str11.toUpperCase() + " " + bd[0][num] + "%";
    }
    items3[2] = jsx4(View4, obj9);
    let jsx6Result = jsxs3Result;
    if (!jsxs13Result) {
      let obj12 = { style: doneOfResult.muscleLine, children: mapped.join("  \u00B7  ") };
      const jsx6 = Fragment.jsx;
      let Text3 = onTitleBottom.Text;
      mapped = bd.map((item) => {
        str = item[0];
        return "" + str.toUpperCase() + " " + item[1] + "%";
      });
      jsx6Result = jsx6(Text3, obj12);
    }
    items3[3] = jsx6Result;
    items2[2] = jsxs2(View3, obj5);
    const jsx7 = Fragment.jsx;
    const Text4 = onTitleBottom.Text;
    const obj13 = { style: doneOfResult.howto, children: combined1 };
    if (tmp9) {
      const _HermesInternal4 = HermesInternal;
      combined1 = "" + tmp9[2] + " Roll the wrists for a minute first.";
    } else {
      combined1 = state.cueFor(name, tmp2.g);
    }
    items2[3] = jsx7(Text4, obj13);
    let jsx8Result = !(!viewOnlyResult);
    if (jsx8Result) {
      const obj14 = { style: doneOfResult.lockBanner, children: jsx9(Text5, obj15) };
      const _HermesInternal5 = HermesInternal;
      const jsx8 = Fragment.jsx;
      const View5 = onTitleBottom.View;
      jsx9 = Fragment.jsx;
      Text5 = onTitleBottom.Text;
      obj15 = { style: doneOfResult.lockText, children: "VIEW ONLY \u00B7 " + viewOnlyResult };
      jsx8Result = jsx8(View5, obj14);
    }
    items2[4] = jsx8Result;
    if (canLevelUpResult) {
      canLevelUpResult = !viewOnlyResult;
    }
    if (canLevelUpResult) {
      const obj16 = {
        onPress() {
              return actions.setLevel(closure_10, num2 + 1);
            },
        style: doneOfResult.levelUp,
        children: jsx11(Text6, obj17)
      };
      const jsx10 = Fragment.jsx;
      let Pressable = onTitleBottom.Pressable;
      jsx11 = Fragment.jsx;
      Text6 = onTitleBottom.Text;
      const _HermesInternal6 = HermesInternal;
      obj17 = { style: doneOfResult.levelUpText, children: "MOVE UP \u2192 " + str6.toUpperCase() };
      canLevelUpResult = jsx10(Pressable, obj16);
    }
    items2[5] = canLevelUpResult;
    if (!jsxs13Result) {
      const obj18 = { style: obj19, children: items6 };
      let tmp127 = str3;
      let jsxs3 = Fragment.jsxs;
      const View6 = onTitleBottom.View;
      obj19 = { gap: 12 };
      if (!str3) {
        tmp127 = str4;
      }
      let jsxs4Result = !(!tmp127);
      if (jsxs4Result) {
        let jsxResult1 = !tmp133;
        let jsxs4 = Fragment.jsxs;
        const View7 = onTitleBottom.View;
        const obj20 = { style: doneOfResult.lastBox, children: items5 };
        if (!(!str3)) {
          jsxResult1 = <onTitleBottom.Text style={doneOfResult.lastLine}>{str3}</onTitleBottom.Text>;
        }
        items5 = [jsxResult1, , ];
        let jsxResult2 = !(!str4);
        if (jsxResult2) {
          jsxResult2 = <onTitleBottom.Text style={doneOfResult.bestLine}>{str4}</onTitleBottom.Text>;
        }
        items5[1] = jsxResult2;
        let jsxResult3 = !(!str5);
        if (jsxResult3) {
          jsxResult3 = <onTitleBottom.Text style={doneOfResult.e1Line}>{str5}</onTitleBottom.Text>;
        }
        items5[2] = jsxResult3;
        jsxs4Result = jsxs4(View7, obj20);
      }
      items6 = [jsxs4Result, , , , ];
      let jsxs5Result = suggestionResult.show && !viewOnlyResult;
      if (jsxs5Result) {
        const obj24 = {
          onPress() {
                  return actions.applySuggest(first, suggestionResult.kg);
                },
          style: doneOfResult.suggest,
          children: items7
        };
        const obj25 = { style: doneOfResult.suggestText, children: "ALL SETS HIT " + repTarget + " REPS LAST TIME \u00B7 TRY " + convResult + " " + str.toUpperCase() };
        repTarget = module_618.SETTINGS.repTarget;
        const jsxs5 = Fragment.jsxs;
        const Pressable2 = onTitleBottom.Pressable;
        const jsx12 = Fragment.jsx;
        const Text7 = onTitleBottom.Text;
        const _HermesInternal7 = HermesInternal;
        convResult = conv(suggestionResult.kg);
        items7 = [jsx12(Text7, obj25), ];
        items7[1] = <onTitleBottom.Text style={doneOfResult.suggestApply}>{"APPLY"}</onTitleBottom.Text>;
        jsxs5Result = jsxs5(Pressable2, obj24);
      }
      items6[1] = jsxs5Result;
      if (jsxs6Result) {
        jsxs6Result = !viewOnlyResult;
      }
      if (jsxs6Result) {
        const obj27 = {
          onPress() {
                  return actions.goEx(closure_26);
                },
          style: doneOfResult.block,
          children: items8
        };
        const _String2 = String;
        const jsxs6 = Fragment.jsxs;
        const Pressable3 = onTitleBottom.Pressable;
        const jsx13 = Fragment.jsx;
        const Text8 = onTitleBottom.Text;
        const obj28 = { style: doneOfResult.blockText, children: "FINISH " + padStartResult + " " + sub.toUpperCase() + " FIRST" };
        const StringResult1 = String(reportTitle.posOf(state, day, midIdxResult) + num);
        padStartResult = StringResult1.padStart(2, "0");
        const tmp170 = state.prog[reportTitle.id(undefined, day, midIdxResult)];
        sub = undefined;
        if (tmp170 != null) {
          sub = tmp170.sub;
        }
        if (!sub) {
          sub = actions.DAYS[day - num].exs[midIdxResult].n;
        }
        const _HermesInternal8 = HermesInternal;
        items8 = [jsx13(Text8, obj28), ];
        items8[1] = <onTitleBottom.Text style={doneOfResult.blockGo}>{"GO"}</onTitleBottom.Text>;
        jsxs6Result = jsxs6(Pressable3, obj27);
      }
      items6[2] = jsxs6Result;
      const obj30 = { style: obj31, children: items14 };
      const jsxs7 = Fragment.jsxs;
      const View8 = onTitleBottom.View;
      const jsxs8 = Fragment.jsxs;
      const View9 = onTitleBottom.View;
      const obj32 = { style: doneOfResult.headRow, children: items9 };
      items9 = [<onTitleBottom.Text style={doneOfResult.headSet}>{"SET"}</onTitleBottom.Text>, , , ];
      const items10 = [doneOfResult.headLabel, ];
      obj31 = { gap: 6 };
      const obj34 = { style: doneOfResult.headLoad, children: items11 };
      const obj36 = { color: module_594.COLORS.load };
      items10[1] = obj36;
      const jsxs9 = Fragment.jsxs;
      const View10 = onTitleBottom.View;
      items11 = [<onTitleBottom.Text style={items10}>{"LOAD"}</onTitleBottom.Text>, , ];
      const obj37 = { onPress: actions.toggleUnit, style: doneOfResult.unitChip, children: jsx15(Text9, obj38) };
      const jsx14 = Fragment.jsx;
      const Pressable4 = onTitleBottom.Pressable;
      jsx15 = Fragment.jsx;
      Text9 = onTitleBottom.Text;
      obj38 = { style: doneOfResult.unitChipText, children: str.toUpperCase() };
      items11[1] = jsx14(Pressable4, obj37);
      let isPerSideResult = actions.isPerSide(name);
      if (isPerSideResult) {
        const items12 = [doneOfResult.headLabel, ];
        const obj40 = { color: module_594.COLORS.load };
        items12[1] = obj40;
        isPerSideResult = <onTitleBottom.Text style={items12}>{"/ SIDE"}</onTitleBottom.Text>;
      }
      items11[2] = isPerSideResult;
      items9[1] = jsxs9(View10, obj34);
      const items13 = [doneOfResult.headLabel, ];
      const obj42 = { color: module_594.COLORS.accent, flex: 1, textAlign: "center" };
      items13[1] = obj42;
      items9[2] = <onTitleBottom.Text style={items13}>{"REPS"}</onTitleBottom.Text>;
      const obj44 = { width: 42 };
      items9[3] = <onTitleBottom.View style={obj44} />;
      items14 = [jsxs8(View9, obj32), ];
      const _Array = Array;
      const obj45 = { length: setsForResult };
      items14[1] = Array.from(obj45, (arg0, arg1) => {
        let closure_0 = arg1;
        const tmp2 = arg1 === React && !closure_14 && !readOnly;
        if (arg1 < React) {
          let tmp8;
          let tmp13;
          const tmp6 = closure_9.kgs || [];
          if (tmp6[arg1] != null) {
            tmp8 = closure_9.kgs[arg1];
          }
          str = "logged";
          const jsx = React.jsx;
          SetRow = num3.SetRow;
          if (arg1 >= React) {
            let str2 = "later";
            if (tmp2) {
              str2 = "now";
            }
            str = str2;
          }
          if (arg1 < React) {
            num2 = 0;
            const tmp15 = closure_9.reps || [];
            if (tmp15[arg1] != null) {
              num2 = closure_9.reps[arg1];
            }
            tmp13 = num2;
          } else {
            tmp13 = closure_24;
          }
          return <SetRow key={arg1} n={arg1 + 1} stage={str} kg={conv(tmp8)} reps={tmp13} loadText={loadText} blocked={closure_22 || resting} readOnly={readOnly} resting={resting} onLoadText={function onLoadText(arg0) {
            return actions.onLoadText(key, arg0);
          }} onLoadBlur={function onLoadBlur() {
            return actions.onLoadBlur(first, loadText);
          }} onLoadStep={function onLoadStep(arg0) {
            return actions.bumpLoad(first, arg0);
          }} onRepsStep={function onRepsStep(arg0) {
            return actions.setReps(closure_1_8, closure_1_24 + arg0);
          }} onTap={function onTap() {
            return actions.tapSet(closure_1_8, closure_0);
          }} onForce={function onForce() {
            return actions.forceSet(closure_1_8, closure_0);
          }} onPressStart={function onPressStart() {
            return actions.pressStart(closure_1_8, closure_0);
          }} onPressCancel={actions.pressCancel} />;
        }
        tmp8 = closure_20;
      });
      items6[3] = jsxs7(View8, obj30);
      let jsxResult4 = !viewOnlyResult;
      const jsxs10 = Fragment.jsxs;
      const View11 = onTitleBottom.View;
      const obj46 = { style: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: items15 };
      if (jsxResult4) {
        jsxResult4 = <onTitleBottom.Text style={doneOfResult.hint}>{"TAP \u2713 TO LOG \u00B7 HOLD A LOGGED \u2713 TO UNDO"}</onTitleBottom.Text>;
      }
      items15 = [jsxResult4, ];
      if (jsxs11Result) {
        jsxs11Result = !viewOnlyResult;
      }
      if (jsxs11Result) {
        const obj48 = { style: { flexDirection: "row", gap: 6 }, children: items16 };
        const obj49 = {
          onPress() {
                  return actions.bumpLoad(first, -1);
                },
          style: doneOfResult.adjustBtn,
          children: jsx17(Text10, obj50)
        };
        const jsxs11 = Fragment.jsxs;
        const View12 = onTitleBottom.View;
        const jsx16 = Fragment.jsx;
        const Pressable5 = onTitleBottom.Pressable;
        jsx17 = Fragment.jsx;
        Text10 = onTitleBottom.Text;
        const _HermesInternal9 = HermesInternal;
        obj50 = { style: doneOfResult.adjustText, children: "\u2212" + conv(reportTitle.loadStep(name)) };
        items16 = [jsx16(Pressable5, obj49), ];
        const obj51 = {
          onPress() {
                  return actions.bumpLoad(first, 1);
                },
          style: doneOfResult.adjustBtn,
          children: jsx19(Text11, obj52)
        };
        const jsx18 = Fragment.jsx;
        const Pressable6 = onTitleBottom.Pressable;
        jsx19 = Fragment.jsx;
        Text11 = onTitleBottom.Text;
        const _HermesInternal10 = HermesInternal;
        obj52 = { style: doneOfResult.adjustText, children: "+" + conv(reportTitle.loadStep(name)) };
        items16[1] = jsx18(Pressable6, obj51);
        jsxs11Result = jsxs11(View12, obj48);
      }
      items15[1] = jsxs11Result;
      items6[4] = jsxs10(View11, obj46);
      jsxs3Result = jsxs3(View6, obj18);
    }
    items2[6] = jsxs3Result;
    let jsxs12Result = jsxs13Result && tmp6 && tmp9;
    if (jsxs12Result) {
      const obj53 = { style: obj54, children: items17 };
      obj54 = { gap: 12 };
      const obj55 = { style: doneOfResult.isoTarget, children: "TARGET " + setsForResult + " \u00D7 " + num3 + "S" + str39 };
      str39 = "";
      const jsxs12 = Fragment.jsxs;
      const View13 = onTitleBottom.View;
      const jsx20 = Fragment.jsx;
      const Text12 = onTitleBottom.Text;
      if (num6) {
        const _HermesInternal11 = HermesInternal;
        str39 = "  \u00B7  BEST " + num6 + "S";
      }
      const _HermesInternal12 = HermesInternal;
      items17 = [jsx20(Text12, obj55), , ];
      const _Array2 = Array;
      const obj56 = {
        style: { flexDirection: "row", gap: 6 },
        children: Array.from(obj57, (arg0, arg1) => {
              let ink;
              let items1;
              let str2;
              const items = [doneOfResult.isoSet, ];
              const jsx = React.jsx;
              const View = onTitleBottom.View;
              const obj2 = { backgroundColor: str };
              const tmp2 = tmp != null && tmp >= num3;
              if (closure_27[arg1] == null) {
                str = closure_9.COLORS.fillSoft;
              } else {
                str = "rgba(242,244,247,0.35)";
                if (tmp2) {
                  str = closure_9.COLORS.paper;
                }
              }
              items[1] = obj2;
              const obj3 = { style: items1, children: str2 };
              items1 = [doneOfResult.isoSetText, ];
              const jsx2 = React.jsx;
              const Text = onTitleBottom.Text;
              const obj4 = { color: ink };
              if (closure_27[arg1] == null) {
                ink = closure_9.COLORS.paperFaint;
              } else {
                ink = closure_9.COLORS.ink;
              }
              items1[1] = obj4;
              str2 = "\u2014";
              if (closure_27[arg1] != null) {
                const _HermesInternal = HermesInternal;
                str2 = "" + tmp + "s";
              }
              return <View key={arg1} style={items}>{jsx2(Text, obj3)}</View>;
            })
      };
      const jsx21 = Fragment.jsx;
      const View14 = onTitleBottom.View;
      obj57 = { length: setsForResult };
      items17[1] = jsx21(View14, obj56);
      const obj58 = {
        disabled: tmp70,
        onPress() {
              return actions.tapIso(closure_8);
            },
        style: items18,
        children: jsx23(Text13, obj60)
      };
      items18 = [doneOfResult.isoBtn, ];
      const obj59 = { backgroundColor: str45, borderColor: str46, opacity: num14 };
      str45 = "rgba(56,189,248,0.1)";
      const jsx22 = Fragment.jsx;
      const Pressable7 = onTitleBottom.Pressable;
      if (state.timerId === idResult) {
        str45 = module_594.COLORS.accent;
      }
      str46 = "rgba(56,189,248,0.5)";
      if (state.timerId === idResult) {
        str46 = module_594.COLORS.accent;
      }
      num14 = num;
      if (tmp70) {
        num14 = 0.35;
      }
      items18[1] = obj59;
      obj60 = { style: items19, children: str47 };
      items19 = [doneOfResult.isoBtnText, ];
      const obj61 = { color: state.timerId === idResult ? COLORS.accentInk : COLORS.accent };
      COLORS = module_594.COLORS;
      items19[1] = obj61;
      jsx23 = Fragment.jsx;
      Text13 = onTitleBottom.Text;
      if (state.timerId === idResult) {
        const _HermesInternal14 = HermesInternal;
        str47 = "STOP \u00B7 " + module_594.fmtTime(state.elapsed);
      } else {
        str47 = "DONE";
        if (!doneOfResult) {
          const _HermesInternal13 = HermesInternal;
          str47 = "START SET " + tmp10 + num;
        }
      }
      items17[2] = jsx22(Pressable7, obj58);
      jsxs12Result = jsxs12(View13, obj53);
    }
    items2[7] = jsxs12Result;
    if (jsx24Result) {
      const obj62 = { kind: str50, expired: restDoneResult, label: str51 };
      str50 = "REST";
      const jsx24 = Fragment.jsx;
      RestPill = num2.RestPill;
      if (state.restBetween) {
        str50 = "NEXT UP";
      }
      str51 = "GO";
      if (!restDoneResult) {
        str51 = module_594.fmtTime(restRemaining.restRemaining(state));
      }
      jsx24Result = jsx24(RestPill, obj62);
    }
    items2[8] = jsx24Result;
    if (jsxs13Result) {
      jsxs13Result = tmp6;
    }
    if (jsxs13Result) {
      const obj63 = { style: obj64, children: items20 };
      const jsxs13 = Fragment.jsxs;
      const View15 = onTitleBottom.View;
      items20 = [<onTitleBottom.Text style={doneOfResult.sectionLabel}>{"PROGRESSION \u00B7 TAP A STEP TO SET YOUR LEVEL"}</onTitleBottom.Text>, ];
      const steps = tmp6.steps;
      obj64 = { gap: 6 };
      items20[1] = steps.map((item, index) => {
        let COLORS;
        let items3;
        let items4;
        let level;
        let str2;
        let str3;
        let str4;
        let closure_0 = index;
        str = "rgba(12,11,10,0.55)";
        if (index !== num2) {
          str = closure_9.COLORS.paperFaint;
        }
        const items = [doneOfResult.ladderRow, ];
        const obj2 = { backgroundColor: str2, borderColor: index === num2 ? COLORS.paper : COLORS.borderSoft };
        str2 = "transparent";
        const jsxs = React.jsxs;
        const Pressable = onTitleBottom.Pressable;
        if (index === num2) {
          str2 = closure_9.COLORS.paper;
        }
        COLORS = closure_9.COLORS;
        items[1] = obj2;
        const items1 = [doneOfResult.ladderNum, ];
        const obj4 = { color: str };
        items1[1] = obj4;
        const jsx = React.jsx;
        const Text = onTitleBottom.Text;
        const items2 = [<Text style={items1}>{String(arg1 + 1).padStart(2, "0")}</Text>, , , ];
        const obj5 = { style: items3, children: item[0] };
        items3 = [doneOfResult.ladderName, ];
        const jsx2 = React.jsx;
        const Text2 = onTitleBottom.Text;
        const StringResult = String(index + 1);
        const obj6 = { color: str3 };
        if (index === num2) {
          str3 = closure_9.COLORS.ink;
        } else {
          str3 = "rgba(242,244,247,0.4)";
          if (index >= num2) {
            str3 = closure_9.COLORS.paper;
          }
        }
        items3[1] = obj6;
        items2[1] = jsx2(Text2, obj5);
        const obj7 = { style: items4, children: str4 };
        items4 = [doneOfResult.ladderBest, ];
        const obj8 = { color: str };
        items4[1] = obj8;
        str4 = "";
        const jsx3 = React.jsx;
        const Text3 = onTitleBottom.Text;
        if (state.holdBest[item[0]]) {
          const _HermesInternal = HermesInternal;
          str4 = "BEST " + tmp2 + "S";
        }
        items2[2] = jsx3(Text3, obj7);
        const items5 = [doneOfResult.ladderTarget, ];
        const obj10 = { color: str };
        items5[1] = obj10;
        items2[3] = <onTitleBottom.Text style={items5}>{"" + arg0[1] + "S"}</onTitleBottom.Text>;
        return <Pressable key={arg0[0]} onPress={function onPress() {
          return level.setLevel(closure_1_10, closure_0);
        }} style={items}>{items2}</Pressable>;
      });
      jsxs13Result = jsxs13(View15, obj63);
    }
    items2[9] = jsxs13Result;
    if (eligibleHeavyResult) {
      const jsxs14 = Fragment.jsxs;
      const View16 = onTitleBottom.View;
      const obj66 = { style: { flexDirection: "row", alignItems: "center", gap: 10 }, children: items21 };
      items21 = [<onTitleBottom.Text style={doneOfResult.sectionLabel}>{"SETS"}</onTitleBottom.Text>, ];
      const obj69 = {
        onPress() {
              return actions.setHeavy(day, idx, false);
            },
        style: items22,
        children: items24
      };
      items22 = [doneOfResult.pill, doneOfResult.pillLeft, ];
      const obj70 = { backgroundColor: setsForResult === 4 ? COLORS2.fillSoft : COLORS2.paper };
      COLORS2 = module_594.COLORS;
      const obj68 = { style: { flexDirection: "row", gap: 3, flex: 1 }, children: items26 };
      items22[2] = obj70;
      const items23 = [doneOfResult.pillNum, ];
      const obj72 = { color: setsForResult === 4 ? COLORS3.paper : COLORS3.ink };
      COLORS3 = module_594.COLORS;
      items23[1] = obj72;
      const jsxs15 = Fragment.jsxs;
      const View17 = onTitleBottom.View;
      const jsxs16 = Fragment.jsxs;
      const Pressable8 = onTitleBottom.Pressable;
      items24 = [<onTitleBottom.Text style={items23}>{"3"}</onTitleBottom.Text>, ];
      const items25 = [doneOfResult.pillWord, ];
      const obj74 = { color: setsForResult === 4 ? COLORS4.paper : COLORS4.ink };
      COLORS4 = module_594.COLORS;
      items25[1] = obj74;
      items24[1] = <onTitleBottom.Text style={items25}>{"STANDARD"}</onTitleBottom.Text>;
      items26 = [jsxs16(Pressable8, obj69), ];
      const obj75 = {
        disabled: isHeavyBlockedResult,
        onPress() {
              return actions.setHeavy(day, idx, true);
            },
        style: items27,
        children: items29
      };
      items27 = [doneOfResult.pill, doneOfResult.pillRight, ];
      const obj76 = { backgroundColor: setsForResult === 4 ? COLORS5.paper : COLORS5.fillSoft, opacity: num };
      COLORS5 = module_594.COLORS;
      const jsxs17 = Fragment.jsxs;
      const Pressable9 = onTitleBottom.Pressable;
      if (isHeavyBlockedResult) {
        num = 0.35;
      }
      items27[2] = obj76;
      const items28 = [doneOfResult.pillNum, ];
      const obj78 = { color: setsForResult === 4 ? COLORS6.ink : COLORS6.paper };
      COLORS6 = module_594.COLORS;
      items28[1] = obj78;
      items29 = [<onTitleBottom.Text style={items28}>{"4"}</onTitleBottom.Text>, ];
      const items30 = [doneOfResult.pillWord, ];
      const obj80 = { color: setsForResult === 4 ? COLORS7.ink : COLORS7.paper };
      COLORS7 = module_594.COLORS;
      items30[1] = obj80;
      items29[1] = <onTitleBottom.Text style={items30}>{"HEAVY SLOT"}</onTitleBottom.Text>;
      items26[1] = jsxs17(Pressable9, obj75);
      items21[1] = jsxs15(View17, obj68);
      eligibleHeavyResult = jsxs14(View16, obj66);
    }
    items2[10] = eligibleHeavyResult;
    if (jsxs18Result) {
      const obj81 = { style: obj82, children: items32 };
      const obj84 = { style: doneOfResult.altsLabel, children: str58 };
      str58 = "CLOSE ALTERNATIVES";
      const jsxs18 = Fragment.jsxs;
      const View18 = onTitleBottom.View;
      const jsxs19 = Fragment.jsxs;
      const Pressable10 = onTitleBottom.Pressable;
      const jsx25 = Fragment.jsx;
      const Text14 = onTitleBottom.Text;
      obj82 = { gap: 4 };
      const obj83 = {
        onPress() {
              return actions.toggleAlts(closure_8);
            },
        style: doneOfResult.altsToggle,
        children: items31
      };
      if (!jsxs20Result) {
        const _HermesInternal15 = HermesInternal;
        str58 = "MACHINE TAKEN? " + items.length + " OPTIONS";
      }
      items31 = [jsx25(Text14, obj84), ];
      const obj85 = { style: doneOfResult.altsCaret, children: str61 };
      str61 = "+";
      const jsx26 = Fragment.jsx;
      const Text15 = onTitleBottom.Text;
      if (jsxs20Result) {
        str61 = "\u00D7";
      }
      items31[1] = jsx26(Text15, obj85);
      items32 = [jsxs19(Pressable10, obj83), ];
      if (jsxs20Result) {
        const obj86 = { style: obj87, children: items33 };
        obj87 = { gap: 4 };
        const _HermesInternal16 = HermesInternal;
        const jsxs20 = Fragment.jsxs;
        const View19 = onTitleBottom.View;
        const jsx27 = Fragment.jsx;
        const Text16 = onTitleBottom.Text;
        const obj88 = { style: doneOfResult.altsHint, children: "RANKED BY " + tmp2.g + " EMPHASIS \u00B7 PICK THE HIGHEST FREE ONE" };
        items33 = [
          jsx27(Text16, obj88),
          items.map((children, index) => {
                  let COLORS;
                  let COLORS2;
                  let items1;
                  let items2;
                  let items5;
                  let items6;
                  let items7;
                  let items8;
                  let paperDim2;
                  let str2;
                  let str3;
                  const items = [doneOfResult.altRow, ];
                  const obj2 = { backgroundColor: str, borderColor: children.n === first ? COLORS.paper : COLORS.borderSoft };
                  str = "rgba(255,255,255,0.035)";
                  const jsxs = React.jsxs;
                  const Pressable = onTitleBottom.Pressable;
                  if (children.n === first) {
                    str = closure_9.COLORS.paper;
                  }
                  COLORS = closure_9.COLORS;
                  items[1] = obj2;
                  const obj3 = { style: items1, children: items2 };
                  items1 = [doneOfResult.altRank, ];
                  const obj4 = { color: str2 };
                  str2 = "rgba(242,244,247,0.35)";
                  const jsxs2 = React.jsxs;
                  const Text = onTitleBottom.Text;
                  if (children.n === first) {
                    str2 = closure_9.COLORS.ink;
                  }
                  items1[1] = obj4;
                  items2 = ["P", index + 1];
                  const items3 = [jsxs2(Text, obj3), , ];
                  const items4 = [doneOfResult.altName, ];
                  const obj7 = { color: children.n === first ? COLORS2.ink : COLORS2.paper };
                  COLORS2 = closure_9.COLORS;
                  const obj5 = { style: { flex: 1, minWidth: 0 }, children: items5 };
                  items4[1] = obj7;
                  const jsxs3 = React.jsxs;
                  const View = onTitleBottom.View;
                  items5 = [<onTitleBottom.Text style={items4}>{arg0.n}</onTitleBottom.Text>, ];
                  const obj9 = { style: items6 };
                  items6 = [doneOfResult.altFill, ];
                  const jsx = React.jsx;
                  const View2 = onTitleBottom.View;
                  const jsx2 = React.jsx;
                  const View3 = onTitleBottom.View;
                  const obj10 = { width: "" + children.p + "%", backgroundColor: str3 };
                  str3 = "rgba(12,11,10,0.35)";
                  if (children.n !== first) {
                    const paperDim = closure_9.GROUP_HUE[n.g] || closure_9.COLORS.paperDim;
                    str3 = paperDim;
                  }
                  items6[1] = obj10;
                  items5[1] = <View2 style={doneOfResult.altTrack}>{jsx2(View3, obj9)}</View2>;
                  items3[1] = jsxs3(View, obj5);
                  const obj11 = { style: items7, children: items8 };
                  items7 = [doneOfResult.altPct, ];
                  const jsxs4 = React.jsxs;
                  const Text2 = onTitleBottom.Text;
                  const obj12 = { color: paperDim2 };
                  if (children.n === first) {
                    paperDim2 = tmp7.COLORS.ink;
                  } else {
                    paperDim2 = tmp7.GROUP_HUE[n.g] || closure_9.COLORS.paperDim;
                  }
                  items7[1] = obj12;
                  items8 = [children.p, "%"];
                  items3[2] = jsxs4(Text2, obj11);
                  return <Pressable key={arg0.n} onPress={function onPress() {
                    return actions.pick(closure_1_8, n.n, children.n);
                  }} style={items}>{items3}</Pressable>;
                })
        ];
        jsxs20Result = jsxs20(View19, obj86);
      }
      items32[1] = jsxs20Result;
      jsxs18Result = jsxs18(View18, obj81);
    }
    items2[11] = jsxs18Result;
    obj.children = items2;
    return <View {...obj} />;
  }
  jsx2Result = <DemoImage.DemoImage name={name} />;
}
