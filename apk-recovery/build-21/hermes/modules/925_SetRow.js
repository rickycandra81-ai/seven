// Module ID: 925
// Function ID: 10062
// Name: SetRow
// Dependencies: [38, 114, 74, 594, 288]
// Exports: SetRow

// Module 925 (SetRow)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react_mod from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_594_mod from "module_594" /* 594 */;
import Fragment_mod from "Fragment" /* 288 */;

let tmp3;
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let react = react_mod;
let module_594 = module_594_mod;
let Fragment = Fragment_mod;
let c5 = 2000;
const StyleSheet = react_native.StyleSheet;
let obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 14 };
let obj4 = { flex: 1, minWidth: 0, height: 36, padding: 0, backgroundColor: "rgba(0,0,0,0.3)", textAlign: "center", alignItems: "center", justifyContent: "center", fontFamily: module_594.FONT.condensed700, fontSize: 18 };
let obj6 = { flex: 1, minWidth: 0, textAlign: "center", fontFamily: module_594.FONT.condensed700, fontSize: 18 };
let obj7 = { fontFamily: module_594.FONT.condensed800, fontSize: 18 };
const obj3 = { fontFamily: module_594.FONT.body500, fontSize: 18 };
const obj5 = { fontFamily: module_594.FONT.condensed700, fontSize: 18 };
const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 7, paddingHorizontal: 8, borderRadius: 13, borderWidth: 1 }, numBox: { width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" }, numText: obj2, stepper: { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 2 }, stepBtn: { width: 30, height: 36, alignItems: "center", justifyContent: "center" }, stepLeft: { borderTopLeftRadius: 8, borderBottomLeftRadius: 8, borderTopRightRadius: 2, borderBottomRightRadius: 2 }, stepRight: { borderTopRightRadius: 8, borderBottomRightRadius: 8, borderTopLeftRadius: 2, borderBottomLeftRadius: 2 }, stepSym: obj3, field: obj4, fieldText: obj5, value: obj6, check: { position: "relative", overflow: "hidden", width: 40, height: 40, borderRadius: 20, borderWidth: 2, alignItems: "center", justifyContent: "center" }, checkFill: { position: "absolute", left: 0, top: 0, bottom: 0, backgroundColor: "rgba(255,255,255,0.45)" }, checkText: obj7 });

export function SetRow(children) {
  let COLORS;
  let COLORS2;
  let COLORS4;
  let closure_1;
  let current;
  let hairlineStrong;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let items20;
  let items21;
  let items22;
  let items23;
  let items4;
  let items5;
  let items6;
  let items8;
  let items9;
  let jsxs2Result;
  let num;
  let obj12;
  let obj19;
  let obj24;
  let obj27;
  let obj31;
  let obj41;
  let ref;
  let ref2;
  let str;
  let str2;
  let str3;
  let str4;
  let str8;
  let str9;
  _slicedToArray = children;
  const tmp = children.stage === "logged";
  const defaultResult = _slicedToArray.default(react.useState(false), 2);
  let first = defaultResult[0];
  react = defaultResult[1];
  const useRef = react.useRef;
  const value = new current.Animated.Value(0);
  current = useRef(value).current;
  module_594 = react.useRef(null);
  Fragment = react.useRef(false);
  function clear() {
    if (ref.current) {
      const _clearTimeout = clearTimeout;
      clearTimeout(ref.current);
    }
    ref.current = null;
  }
  const effect = react.useEffect(() => clear, []);
  if (tmp) {
    str = module_594.COLORS.accentInk;
  } else {
    str = "rgba(242,244,247,0.45)";
    if (children.stage === "now") {
      str = module_594.COLORS.accent;
    }
  }
  const items = [closure_6.row, ];
  const obj2 = { backgroundColor: str2, borderColor: str3 };
  str2 = "rgba(56,189,248,0.07)";
  const jsxs = Fragment.jsxs;
  const View = current.View;
  if (children.stage !== "now") {
    str2 = module_594.COLORS.inner;
  }
  str3 = "rgba(56,189,248,0.5)";
  if (children.stage !== "now") {
    str3 = module_594.COLORS.fillSoft;
  }
  items[1] = obj2;
  const items1 = [closure_6.numBox, ];
  const jsx = Fragment.jsx;
  const View2 = current.View;
  const obj4 = { backgroundColor: str4 };
  if (tmp) {
    str4 = module_594.COLORS.accent;
  } else {
    str4 = "rgba(56,189,248,0.18)";
    if (children.stage !== "now") {
      str4 = module_594.COLORS.fillMed;
    }
  }
  items1[1] = obj4;
  const items2 = [closure_6.numText, ];
  const obj6 = { color: str };
  items2[1] = obj6;
  const items3 = [<View2 style={items1}><current.Text style={items2}>{arg0.n}</current.Text></View2>, , ];
  const jsxs2 = Fragment.jsxs;
  Fragment = Fragment.Fragment;
  const obj7 = {};
  if (children.stage === "now") {
    const obj10 = {
      onPress() {
          return children.onLoadStep(-1);
        },
      style: items4,
      children: <current.Text {...obj12} />
    };
    items4 = [closure_6.stepBtn, closure_6.stepLeft, ];
    const obj11 = { backgroundColor: module_594.COLORS.loadSoft };
    const obj9 = { style: closure_6.stepper, children: items6 };
    items4[2] = obj11;
    obj12 = { style: items5, children: "\u2212" };
    items5 = [closure_6.stepSym, ];
    const obj13 = { color: module_594.COLORS.load };
    items5[1] = obj13;
    const jsxs3 = obj8.jsxs;
    const View3 = current.View;
    const jsx2 = Fragment.jsx;
    const Pressable = current.Pressable;
    items6 = [jsx2(Pressable, obj10), , ];
    ({ loadText: obj18.value, onLoadText: obj18.onChangeText, onLoadBlur: obj18.onBlur } = children);
    const items7 = [closure_6.field, ];
    const obj15 = { color: module_594.COLORS.load };
    items7[1] = obj15;
    items6[1] = <current.TextInput keyboardType="decimal-pad" style={items7} />;
    const obj16 = {
      onPress() {
          return children.onLoadStep(1);
        },
      style: items8,
      children: <current.Text {...obj19} />
    };
    items8 = [closure_6.stepBtn, closure_6.stepRight, ];
    const obj17 = { backgroundColor: module_594.COLORS.loadSoft };
    items8[2] = obj17;
    obj19 = { style: items9, children: "+" };
    items9 = [closure_6.stepSym, ];
    const obj20 = { color: module_594.COLORS.load };
    items9[1] = obj20;
    const jsx3 = Fragment.jsx;
    const Pressable2 = current.Pressable;
    items6[2] = jsx3(Pressable2, obj16);
    const items10 = [jsxs3(View3, obj9), ];
    const obj22 = {
      onPress() {
          return children.onRepsStep(-1);
        },
      style: items11,
      children: <current.Text {...obj24} />
    };
    items11 = [closure_6.stepBtn, closure_6.stepLeft, ];
    const obj21 = { style: closure_6.stepper, children: items13 };
    const obj23 = { backgroundColor: module_594.COLORS.accentSoft };
    items11[2] = obj23;
    obj24 = { style: items12, children: "\u2212" };
    items12 = [closure_6.stepSym, ];
    const obj25 = { color: module_594.COLORS.accent };
    items12[1] = obj25;
    const jsxs4 = Fragment.jsxs;
    const View4 = current.View;
    const jsx4 = Fragment.jsx;
    const Pressable3 = current.Pressable;
    items13 = [jsx4(Pressable3, obj22), , ];
    const obj26 = { style: closure_6.field, children: <current.Text {...obj27} /> };
    obj27 = { style: items14, children: children.reps };
    items14 = [closure_6.fieldText, ];
    const obj28 = { color: module_594.COLORS.accent };
    items14[1] = obj28;
    const jsx5 = Fragment.jsx;
    const View5 = current.View;
    items13[1] = jsx5(View5, obj26);
    const obj29 = {
      onPress() {
          return children.onRepsStep(1);
        },
      style: items15,
      children: <current.Text {...obj31} />
    };
    items15 = [closure_6.stepBtn, closure_6.stepRight, ];
    const obj30 = { backgroundColor: module_594.COLORS.accentSoft };
    items15[2] = obj30;
    obj31 = { style: items16, children: "+" };
    items16 = [closure_6.stepSym, ];
    const obj32 = { color: module_594.COLORS.accent };
    items16[1] = obj32;
    const jsx6 = Fragment.jsx;
    const Pressable4 = current.Pressable;
    items13[2] = jsx6(Pressable4, obj29);
    items10[1] = jsxs4(View4, obj21);
    obj7.children = items10;
    jsxs2Result = jsxs2(Fragment, obj7);
  } else {
    const items17 = [closure_6.value, ];
    const obj34 = { color: children.stage === "later" ? COLORS.paperFainter : COLORS.load };
    COLORS = module_594.COLORS;
    items17[1] = obj34;
    const items18 = [<current.Text style={items17}>{arg0.kg}</current.Text>, ];
    const items19 = [closure_6.value, ];
    const obj36 = { color: children.stage === "later" ? COLORS2.paperFainter : COLORS2.accent };
    COLORS2 = module_594.COLORS;
    items19[1] = obj36;
    items18[1] = <current.Text style={items19}>{arg0.reps}</current.Text>;
    obj7.children = items18;
    jsxs2Result = jsxs2(Fragment, obj7);
  }
  items3[1] = jsxs2Result;
  const obj37 = {
    disabled: children.readOnly,
    onPressIn: function start() {
      closure_4.current = false;
      closure_1(true);
      children.onPressStart();
      current.setValue(0);
      const Animated = current.Animated;
      const obj = { toValue: 1, duration: clear, useNativeDriver: false };
      const timingResult = Animated.timing(current, obj);
      timingResult.start();
      closure_3.current = setTimeout(() => {
        ref2.current = true;
        closure_1_1(false);
        children.onForce();
      }, clear);
    },
    onPressOut: function end() {
      clear();
      closure_1(false);
      current.stopAnimation();
      children.onPressCancel();
      if (ref2.current) {
        ref2.current = false;
      } else {
        children.onTap();
      }
    },
    style: items20,
    children: items22
  };
  items20 = [closure_6.check, ];
  const obj38 = { backgroundColor: str8, borderColor: hairlineStrong, opacity: num };
  str8 = "transparent";
  const jsxs5 = Fragment.jsxs;
  const Pressable5 = current.Pressable;
  if (tmp) {
    str8 = module_594.COLORS.accent;
  }
  if (tmp) {
    hairlineStrong = module_594.COLORS.accent;
  } else if (children.stage === "now") {
    const COLORS3 = module_594.COLORS;
    hairlineStrong = children.blocked ? COLORS3.accentFaint : COLORS3.accent;
  } else {
    hairlineStrong = module_594.COLORS.hairlineStrong;
  }
  num = 1;
  if (children.stage === "now") {
    num = 1;
    if (children.blocked) {
      num = 0.5;
    }
  }
  items20[1] = obj38;
  if (first) {
    const obj39 = { style: items21 };
    items21 = [closure_6.checkFill, ];
    const obj40 = { width: current.interpolate(obj41) };
    const jsx7 = Fragment.jsx;
    const View6 = current.Animated.View;
    obj41 = { inputRange: [0, 1], outputRange: ["0%", "100%"] };
    items21[1] = obj40;
    first = jsx7(View6, obj39);
  }
  items22 = [first, ];
  const obj42 = { style: items23, children: str9 };
  items23 = [closure_6.checkText, ];
  const obj82 = { color: tmp ? COLORS4.accentInk : COLORS4.accent };
  COLORS4 = module_594.COLORS;
  items23[1] = obj82;
  str9 = "\u2713";
  const jsx8 = Fragment.jsx;
  const Text = current.Text;
  if (!tmp) {
    let str11 = "";
    if (children.stage === "now") {
      str11 = "";
      if (children.resting) {
        str11 = "\u2026";
      }
    }
    str9 = str11;
  }
  items22[1] = jsx8(Text, obj42);
  items3[2] = jsxs5(Pressable5, obj37);
  return <View style={items}>{items3}</View>;
}
