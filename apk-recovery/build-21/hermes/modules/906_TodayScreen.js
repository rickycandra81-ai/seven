// Module ID: 906
// Function ID: 9874
// Name: TodayScreen
// Dependencies: [38, 114, 74, 907, 908, 926, 593, 598, 619, 594, 288]
// Exports: TodayScreen

// Module 906 (TodayScreen)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import DayPips_mod from "DayPips" /* 907 */;
import ExerciseCard_mod from "ExerciseCard" /* 908 */;
import ExerciseStrip_mod from "ExerciseStrip" /* 926 */;
import module_593 from "module_593" /* 593 */;
import closure_7 from "P" /* 598 */;
import restRemaining from "restRemaining" /* 619 */;
import module_594 from "module_594" /* 594 */;
import Fragment_mod from "Fragment" /* 288 */;

let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj18;
let obj19;
let obj20;
let obj21;
let obj22;
let obj23;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let tmp3;
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let DayPips = DayPips_mod;
let ExerciseCard = ExerciseCard_mod;
let ExerciseStrip = ExerciseStrip_mod;
let Fragment = Fragment_mod;
let c11 = 10;
let c12 = 1.5;
let c13 = 70;
let c14 = 0.5;
let c15 = 0.25;
const StyleSheet = react_native.StyleSheet;
let obj2 = { headerRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 20 }, dayNum: obj3, focus: obj4, doneCount: obj5, doneTotal: { color: "rgba(242,244,247,0.3)" }, doneLabel: obj6, sessLabel: obj7, sessPace: obj8, heavyBanner: obj9, heavyChip: obj10, heavyNames: obj11, strip: obj12, stripName: obj13, prevBtn: size, prevText: obj14, nextBtn: obj15, nextLabel: obj16, nextName: obj17, nextArrow: obj18, finishBtn: { height: 56, borderRadius: 14, borderWidth: 1, alignItems: "center", justifyContent: "center", marginTop: 14, marginBottom: 24 }, finishLabel: obj19, floatWrap: obj20, floatHalo: obj21, floatBtn: obj22, floatLabel: obj23, floatSub: { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1.6, color: module_594.COLORS.accentInk, opacity: 0.7 } };
obj3 = { fontFamily: module_594.FONT.condensed800, fontSize: 44, lineHeight: 40, color: module_594.COLORS.paper };
obj6 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint, marginTop: 4 };
obj7 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.3, color: module_594.COLORS.paperFaint };
obj10 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1.2, color: module_594.COLORS.accentInk, backgroundColor: module_594.COLORS.accent, paddingVertical: 5, paddingHorizontal: 6, borderRadius: 5, overflow: "hidden" };
obj11 = { flex: 1, minWidth: 0, fontFamily: module_594.FONT.body500, fontSize: 13, color: module_594.COLORS.paperDim };
size = { width: 56, height: 54, borderRadius: 14, backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, alignItems: "center", justifyContent: "center" };
obj14 = { fontFamily: module_594.FONT.body500, fontSize: 20, color: module_594.COLORS.paperDim };
obj16 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
obj19 = { fontFamily: module_594.FONT.condensed700, fontSize: 15, letterSpacing: 2.4 };
obj20 = {};
const create = StyleSheet.create;
obj12 = { marginTop: 14, marginHorizontal: -18, paddingVertical: 10, paddingHorizontal: 18, backgroundColor: module_594.COLORS.ink, borderBottomWidth: 1, borderBottomColor: module_594.COLORS.fillSoft };
obj13 = { fontFamily: module_594.FONT.condensed700, fontSize: 15, letterSpacing: 1.2, color: module_594.COLORS.paper, marginTop: 8 };
obj15 = { flex: 1, minWidth: 0, height: 54, paddingHorizontal: 16, borderRadius: 14, backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 };
obj17 = { fontFamily: module_594.FONT.body600, fontSize: 15, color: module_594.COLORS.paper };
obj18 = { fontFamily: module_594.FONT.body500, fontSize: 20, color: module_594.COLORS.accent };
obj4 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, letterSpacing: 2.1, color: module_594.COLORS.paperDim, marginTop: 8 };
obj5 = { fontFamily: module_594.FONT.condensed800, fontSize: 30, color: module_594.COLORS.paper };
obj8 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.3 };
obj9 = { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline };
let merged = Object.assign(react_native.StyleSheet.absoluteFillObject);
obj20["alignItems"] = "center";
obj20["justifyContent"] = "center";
obj21 = {};
const merged1 = Object.assign(react_native.StyleSheet.absoluteFillObject);
obj21["borderRadius"] = 18;
obj21["backgroundColor"] = module_594.COLORS.accent;
obj23 = { fontFamily: module_594.FONT.condensed800, fontSize: 22, letterSpacing: 2.6, color: module_594.COLORS.accentInk };
obj22 = { alignItems: "center", gap: 4, paddingVertical: 18, paddingHorizontal: 34, borderRadius: 18, backgroundColor: module_594.COLORS.accent, elevation: 12, shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 6 } };
let closure_16 = create(obj2);

export function TodayScreen() {
  let COLORS;
  let COLORS2;
  let Text4;
  let View10;
  let View14;
  let combined1;
  let current;
  let items11;
  let items13;
  let items14;
  let items16;
  let items17;
  let items18;
  let items19;
  let items2;
  let items20;
  let items21;
  let items22;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items4;
  let items5;
  let items6;
  let items8;
  let items9;
  let jsx3;
  let jsx7;
  let jsxs14;
  let obj27;
  let obj28;
  let obj29;
  let obj32;
  let obj40;
  let obj43;
  let obj44;
  let obj46;
  let obj49;
  let obj51;
  let obj53;
  let paperDim;
  let ref;
  let ref1;
  let ref2;
  let str6;
  const store = ref1.useStore();
  let state = store.state;
  const actions = store.actions;
  const day = state.day;
  const tmp2 = current.DAYS[day - 1];
  const countDoneResult = ref.countDone(state, day);
  DayPips = countDoneResult;
  const curIdxResult = ref.curIdx(state);
  ExerciseCard = curIdxResult;
  const rowOrderResult = ref.rowOrder(state, day);
  const index = rowOrderResult.indexOf(curIdxResult);
  const foursResult = ref.fours(state, day);
  let jsxs9Result = ref.heavyCount(day) > 0 && foursResult.length > 0;
  const substr = foursResult.slice();
  const sorted = substr.sort((arg0, arg1) => arg0 - arg1);
  const mapped = sorted.map((item) => ref.rowName(state, day, item));
  let tmp8 = !state.doneDays[day];
  let jsx8Result = countDoneResult === length;
  const joined = mapped.join("  \u00B7  ");
  if (jsx8Result) {
    jsx8Result = tmp8;
  }
  ExerciseStrip = jsx8Result;
  const viewOnlyResult = ref.viewOnly(state, day);
  const useRef = actions.useRef;
  const value = new day.Animated.Value(0);
  current = useRef(value).current;
  let items = [jsx8Result, current];
  const effect = actions.useEffect(() => {
    const tmp = closure_5;
    if (tmp) {
      const Animated = day.Animated;
      const Animated2 = day.Animated;
      const Animated3 = day.Animated;
      const loop = Animated.loop;
      const sequence = Animated2.sequence;
      const items = [Animated3.timing(current, { toValue: 1, duration: 650, useNativeDriver: true }), ];
      const Animated4 = day.Animated;
      items[1] = Animated4.timing(current, { toValue: 0, duration: 650, useNativeDriver: true });
      const loopResult = loop(sequence(items));
      state = loopResult;
      loopResult.start();
      return () => loopResult.stop();
    }
  }, items);
  const paceResult = ref.pace(state, day);
  if (paceResult.state === "over") {
    paperDim = ref2.COLORS.danger;
  } else if (paceResult.state === "behind") {
    paperDim = ref2.COLORS.warn;
  } else {
    paperDim = ref2.COLORS.paperDim;
  }
  actions.useRef(null);
  ref1 = actions.useRef(null);
  actions.useRef(null);
  Fragment = actions.useRef(58);
  ref = actions.useRef(curIdxResult);
  const items1 = [curIdxResult];
  const effect1 = actions.useEffect(() => {
    if (ref.current !== current) {
      ref.current = current;
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        current = ref2.current;
        current2 = ref3.current;
        if (current) {
          if (current2) {
            current.measureLayout(current2, (arg0, arg1) => {
              current = ref.current;
              let scrollToResult;
              if (current != null) {
                const _Math = Math;
                const scrollTo = current.scrollTo;
                const obj = { y: Math.max(0, arg1 - ref4.current), animated: true };
                scrollToResult = scrollTo(obj);
              }
              return scrollToResult;
            }, () => {

            });
          }
        }
      });
    }
  }, items1);
  const Dimensions = day.Dimensions;
  const width = Dimensions.get("window").width;
  let ref3 = actions.useRef({ first: true, last: true });
  ref3.current = { first: index <= 0, last: index >= rowOrderResult.length - 1 };
  const useRef2 = actions.useRef;
  const value3 = new day.Animated.Value(0);
  let current2 = useRef2(value3).current;
  const defaultResult = state.default(actions.useState(false), 2);
  let closure_15 = defaultResult[1];
  const PanResponder = day.PanResponder;
  let obj = {
    onMoveShouldSetPanResponder(arg0, dx) {
      let tmp = Math.abs(dx.dx) > ref;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const absolute = Math.abs(dx.dx);
        tmp = absolute > Math.abs(dx.dy) * width;
      }
      return tmp;
    },
    onPanResponderGrant() {
      return closure_15(true);
    },
    onPanResponderMove(touchHistory, dx) {
      let result;
      let first = dx.dx > 0 && ref3.current.first;
      if (!first) {
        const last = dx.dx < 0 && ref3.current.last;
        first = last;
      }
      dx = dx.dx;
      const setValue = current2.setValue;
      if (first) {
        result = dx * closure_15;
      } else {
        result = dx;
      }
      setValue(result);
    },
    onPanResponderRelease(arg0, dx) {
      let Easing;
      let first;
      let value;
      closure_15(false);
      let num = -1;
      if (dx.dx < 0) {
        num = 1;
      }
      if (num === 1) {
        first = ref3.current.last;
      } else {
        first = ref3.current.first;
      }
      let tmp4 = Math.abs(dx.dx) > ref3;
      if (!tmp4) {
        const _Math = Math;
        tmp4 = Math.abs(dx.vx) > current2;
      }
      if (tmp4) {
        if (!first) {
          let Animated = day.Animated;
          const obj = { toValue: -num * width, duration: 160, easing: Easing.out(day.Easing.quad), useNativeDriver: true };
          Easing = day.Easing;
          const timing = Animated.timing;
          const timingResult = timing(current2, obj);
          timingResult.start(() => {
            actions.goExRel(num);
            value.setValue(num * width * 0.5);
            const Animated = day.Animated;
            const springResult = Animated.spring(value, { toValue: 0, speed: 14, bounciness: 3, useNativeDriver: true });
            springResult.start();
          });
        }
      }
      const Animated2 = day.Animated;
      let springResult = Animated2.spring(current2, { toValue: 0, speed: 16, bounciness: 5, useNativeDriver: true });
      springResult.start();
    },
    onPanResponderTerminate() {
      closure_15(false);
      const Animated = day.Animated;
      const springResult = Animated.spring(current2, { toValue: 0, speed: 16, bounciness: 5, useNativeDriver: true });
      springResult.start();
    }
  };
  let first = defaultResult[0];
  const current3 = actions.useRef(PanResponder.create(obj)).current;
  ref2 = actions.useRef(0);
  ref3 = actions.useRef(0);
  const ref4 = actions.useRef(0);
  const useRef3 = actions.useRef;
  const value4 = new day.Animated.Value(0);
  const current4 = useRef3(value4).current;
  const ref5 = actions.useRef(false);
  function checkName() {
    let num;
    if ((ref4.current > 0 && ref2.current + React.current > ref3.current + ref4.current) !== ref5.current) {
      ref5.current = ref4.current > 0 && ref2.current + React.current > ref3.current + ref4.current;
      const Animated = day.Animated;
      const obj = { toValue: num, duration: 150, useNativeDriver: true };
      num = 0;
      const timing = Animated.timing;
      const tmp8 = current4;
      if (ref4.current > 0 && ref2.current + React.current > ref3.current + ref4.current) {
        num = 1;
      }
      const timingResult = timing(tmp8, obj);
      timingResult.start();
    }
  }
  let obj2 = { style: { flex: 1 } };
  const jsxs = Fragment.jsxs;
  let View = day.View;
  const merged = Object.assign(current3.panHandlers);
  const jsxs2 = Fragment.jsxs;
  const ScrollView = day.ScrollView;
  const obj3 = {
    ref,
    style: { flex: 1 },
    contentContainerStyle: { paddingHorizontal: 18 },
    scrollEnabled: !first,
    stickyHeaderIndices: [4],
    scrollEventThrottle: 16,
    onScroll(nativeEvent) {
      closure_16.current = nativeEvent.nativeEvent.contentOffset.y;
      checkName();
    },
    children: items2
  };
  items2 = [<day.View ref={ref2} />, , , , , , , ];
  items2[1] = <day.View style={{ marginTop: 14 }}><DayPips.DayPips state={state} currentDay={day} onPick={actions.goToDay} /></day.View>;
  const items3 = ["Day ", day];
  const jsxs3 = Fragment.jsxs;
  const View2 = day.View;
  const jsxs4 = Fragment.jsxs;
  const View3 = day.View;
  const obj7 = { children: items4 };
  items4 = [<day.Text style={ref2.dayNum}>{items3}</day.Text>, ];
  const obj6 = { style: ref2.headerRow, children: items5 };
  items4[1] = <day.Text style={ref2.focus}>{tmp2.focus}</day.Text>;
  items5 = [jsxs4(View3, obj7), ];
  const obj11 = { style: ref2.doneCount, children: items6 };
  items6 = [countDoneResult, ];
  const items7 = ["/", tmp2.exs.length];
  const jsxs5 = Fragment.jsxs;
  const View4 = day.View;
  const jsxs6 = Fragment.jsxs;
  const Text = day.Text;
  const obj10 = { style: { alignItems: "flex-end" }, children: items8 };
  items6[1] = <day.Text style={ref2.doneTotal}>{items7}</day.Text>;
  items8 = [jsxs6(Text, obj11), ];
  items8[1] = <day.Text style={ref2.doneLabel}>{"DONE"}</day.Text>;
  items5[1] = jsxs5(View4, obj10);
  items2[2] = jsxs3(View2, obj6);
  const jsxs7 = Fragment.jsxs;
  const View5 = day.View;
  const obj14 = { style: { gap: 8, marginTop: 14 }, children: items9 };
  items9 = [, , ];
  items9[0] = <day.View style={{ flexDirection: "row", gap: 3 }}>{Array.from({ length: tmp2.exs.length }, (arg0, arg1) => {
    let borderSoft;
    const jsx = React.jsx;
    const View = day.View;
    const obj2 = { flex: 1, height: 5, borderRadius: 100, backgroundColor: borderSoft };
    if (arg1 < closure_3) {
      borderSoft = ref2.COLORS.accent;
    } else {
      borderSoft = ref2.COLORS.borderSoft;
    }
    return <View key={arg1} style={obj2} />;
  })}</day.View>;
  let show = paceResult.show;
  if (show) {
    const items10 = ["SESSION ", paceResult.label];
    const jsxs8 = Fragment.jsxs;
    const View6 = day.View;
    const obj16 = { style: { flexDirection: "row", justifyContent: "space-between", gap: 10 }, children: items11 };
    items11 = [<day.Text style={ref2.sessLabel}>{items10}</day.Text>, ];
    const items12 = [ref2.sessPace, ];
    const obj19 = { color: paperDim };
    items12[1] = obj19;
    items11[1] = <day.Text style={items12}>{paceResult.text}</day.Text>;
    show = jsxs8(View6, obj16);
  }
  items9[1] = show;
  if (jsxs9Result) {
    const jsxs9 = Fragment.jsxs;
    const View7 = day.View;
    const obj20 = { style: ref2.heavyBanner, children: items13 };
    items13 = [<day.Text style={ref2.heavyChip}>{"4 SETS"}</day.Text>, ];
    items13[1] = <day.Text style={ref2.heavyNames} numberOfLines={1}>{joined}</day.Text>;
    jsxs9Result = jsxs9(View7, obj20);
  }
  items9[2] = jsxs9Result;
  items2[3] = jsxs7(View5, obj14);
  const jsxs10 = Fragment.jsxs;
  const View8 = day.View;
  const obj23 = {
    style: ref2.strip,
    onLayout(nativeEvent) {
      const height = nativeEvent.nativeEvent.layout.height;
      closure_10.current = height;
      return height;
    },
    children: items14
  };
  items14 = [, ];
  items14[0] = <ExerciseStrip.ExerciseStrip state={state} day={day} cur={curIdxResult} onPick={actions.goEx} />;
  const items15 = [ref2.stripName, { opacity: current4 }];
  let jsx = Fragment.jsx;
  const Text2 = day.Animated.Text;
  const StringResult = String(index + 1);
  items14[1] = <Text2 style={items15} numberOfLines={1}>{"" + StringResult.padStart(2, "0") + " \u00B7 " + ref.rowName(state, day, curIdxResult)}</Text2>;
  const padStartResult = StringResult.padStart(2, "0");
  items2[4] = jsxs10(View8, obj23);
  const obj26 = {
    ref: ref1,
    style: { marginTop: 14 },
    onLayout(nativeEvent) {
      closure_17.current = nativeEvent.nativeEvent.layout.y;
      checkName();
    },
    children: jsx3(View10, obj27)
  };
  obj27 = { style: obj28, children: <ExerciseCard.ExerciseCard {...obj29} /> };
  obj28 = { transform: items16, opacity: current2.interpolate({ inputRange: items17, outputRange: [0.35, 1, 0.35] }) };
  items16 = [{ translateX: current2 }];
  items17 = [-width, 0, width];
  const jsx2 = Fragment.jsx;
  const View9 = day.View;
  jsx3 = Fragment.jsx;
  View10 = day.Animated.View;
  obj29 = {
    day,
    idx: curIdxResult,
    onTitleBottom(current) {
      closure_18.current = current;
      checkName();
    }
  };
  items2[5] = jsx2(View9, obj26);
  let jsx4Result = index > 0;
  const jsxs11 = Fragment.jsxs;
  const View11 = day.View;
  const obj30 = { style: { flexDirection: "row", gap: 8, marginTop: 14 }, children: items18 };
  if (jsx4Result) {
    const obj31 = {
      onPress() {
          return actions.goExRel(-1);
        },
      style: ref2.prevBtn,
      children: <day.Text {...obj32} />
    };
    const jsx4 = Fragment.jsx;
    const Pressable = day.Pressable;
    obj32 = { style: ref2.prevText, children: "\u2190" };
    jsx4Result = jsx4(Pressable, obj31);
  }
  items18 = [jsx4Result, ];
  let jsxs12Result = index < rowOrderResult.length - 1;
  if (jsxs12Result) {
    const jsxs12 = Fragment.jsxs;
    const Pressable2 = day.Pressable;
    const jsxs13 = Fragment.jsxs;
    const View12 = day.View;
    const obj34 = { style: { minWidth: 0, gap: 4 }, children: items19 };
    items19 = [<day.Text style={ref2.nextLabel}>{"NEXT"}</day.Text>, ];
    const obj33 = {
      onPress() {
          return actions.goExRel(1);
        },
      style: ref2.nextBtn,
      children: items20
    };
    const jsx5 = Fragment.jsx;
    const Text3 = day.Text;
    const obj36 = { style: ref2.nextName, numberOfLines: 1, children: ref.rowName(state, day, rowOrderResult[index + 1]) };
    items19[1] = jsx5(Text3, obj36);
    items20 = [jsxs13(View12, obj34), ];
    items20[1] = <day.Text style={ref2.nextArrow}>{"\u2192"}</day.Text>;
    jsxs12Result = jsxs12(Pressable2, obj33);
  }
  items18[1] = jsxs12Result;
  items2[6] = jsxs11(View11, obj30);
  const obj38 = { onPress: actions.finish, disabled: viewOnlyResult, style: items21, children: jsx7(Text4, obj40) };
  items21 = [ref2.finishBtn, ];
  const obj39 = { backgroundColor: jsx8Result ? COLORS.accent : COLORS.card, borderColor: jsx8Result ? COLORS2.accent : COLORS2.hairline };
  COLORS = ref2.COLORS;
  COLORS2 = ref2.COLORS;
  items21[1] = obj39;
  obj40 = { style: items22, children: combined1 };
  items22 = [ref2.finishLabel, ];
  const jsx6 = Fragment.jsx;
  const Pressable3 = day.Pressable;
  jsx7 = Fragment.jsx;
  Text4 = day.Text;
  const obj41 = { color: str6 };
  if (jsx8Result) {
    str6 = ref2.COLORS.accentInk;
  } else {
    str6 = "rgba(242,244,247,0.45)";
    if (!tmp8) {
      str6 = ref2.COLORS.accent;
    }
  }
  items22[1] = obj41;
  if (tmp8) {
    let combined;
    if (viewOnlyResult) {
      const _HermesInternal4 = HermesInternal;
      combined = "VIEW ONLY \u00B7 " + viewOnlyResult;
    } else if (jsx8Result) {
      const _HermesInternal3 = HermesInternal;
      combined = "FINISH DAY " + day;
    } else {
      const _HermesInternal2 = HermesInternal;
      combined = "" + length - countDoneResult + " LEFT TO GO";
    }
    combined1 = combined;
  } else {
    const _HermesInternal = HermesInternal;
    combined1 = "DAY " + day + " DONE \u00B7 RESETS MONDAY";
  }
  items2[7] = jsx6(Pressable3, obj38);
  const items23 = [jsxs2(ScrollView, obj3), ];
  if (jsx8Result) {
    const obj42 = { pointerEvents: "box-none", style: ref2.floatWrap, children: jsxs14(View14, obj43) };
    obj43 = { style: obj44, children: items27 };
    obj44 = { transform: items24 };
    const obj45 = { scale: current.interpolate(obj46) };
    const jsx8 = Fragment.jsx;
    const View13 = day.View;
    jsxs14 = Fragment.jsxs;
    View14 = day.Animated.View;
    items24 = [obj45];
    const obj47 = { pointerEvents: "none", style: items25 };
    items25 = [ref2.floatHalo, ];
    obj46 = { inputRange: [0, 1], outputRange: [1, 1.05] };
    const obj48 = { opacity: current.interpolate(obj49), transform: items26 };
    const jsx9 = Fragment.jsx;
    const View15 = day.Animated.View;
    obj49 = { inputRange: [0, 1], outputRange: [0.15, 0.6] };
    const obj50 = { scaleX: current.interpolate(obj51) };
    items26 = [obj50, ];
    obj51 = { inputRange: [0, 1], outputRange: [1, 1.12] };
    const obj52 = { scaleY: current.interpolate(obj53) };
    obj53 = { inputRange: [0, 1], outputRange: [1, 1.3] };
    items26[1] = obj52;
    items25[1] = obj48;
    items27 = [jsx9(View15, obj47), ];
    const obj54 = { onPress: actions.finish, style: ref2.floatBtn, accessibilityRole: "button", children: items28 };
    const _HermesInternal5 = HermesInternal;
    const jsxs15 = Fragment.jsxs;
    const Pressable4 = day.Pressable;
    const jsx10 = Fragment.jsx;
    const Text5 = day.Text;
    const obj55 = { style: ref2.floatLabel, children: "FINISH DAY " + day };
    items28 = [jsx10(Text5, obj55), ];
    items28[1] = <day.Text style={ref2.floatSub}>{"TAP TO LOG THE SESSION"}</day.Text>;
    items27[1] = jsxs15(Pressable4, obj54);
    jsx8Result = jsx8(View13, obj42);
  }
  items23[1] = jsx8Result;
  obj2["children"] = items23;
  return <View style={{ flex: 1 }} />;
}
