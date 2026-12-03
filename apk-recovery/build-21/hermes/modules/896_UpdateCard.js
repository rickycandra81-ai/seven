// Module ID: 896
// Function ID: 9672
// Name: UpdateCard
// Dependencies: [114, 74, 594, 897, 288]
// Exports: UpdateCard

// Module 896 (UpdateCard)
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_594 from "module_594" /* 594 */;
import module_897 from "module_897" /* 897 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
let obj = { backgroundColor: module_594.COLORS.card, borderWidth: 1, borderColor: module_594.COLORS.hairline, borderRadius: 18, padding: 16 };
let obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
let obj6 = { height: "100%", borderRadius: 100, backgroundColor: module_594.COLORS.accent };
let obj8 = { fontFamily: module_594.FONT.condensed700, fontSize: 13, letterSpacing: 1.8 };
const obj3 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.4, color: module_594.COLORS.paperFaint };
const obj4 = { fontFamily: module_594.FONT.body400, fontSize: 14, lineHeight: 21, color: module_594.COLORS.paperDim, marginTop: 8 };
const obj5 = { fontFamily: module_594.FONT.body400, fontSize: 13, lineHeight: 19, color: module_594.COLORS.paperFaint, marginTop: 6 };
const obj7 = { backgroundColor: module_594.COLORS.accent };
const styles = StyleSheet.create({ card: obj, head: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, label: obj2, build: obj3, line: obj4, notes: obj5, track: { height: 6, borderRadius: 100, backgroundColor: "rgba(255,255,255,0.07)", marginTop: 12, overflow: "hidden" }, fill: obj6, btn: { height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center", marginTop: 14 }, btnHot: obj7, btnQuiet: { borderWidth: 1, borderColor: "rgba(255,255,255,0.16)" }, btnText: obj8 });

export function UpdateCard() {
  let View4;
  let items;
  let items4;
  let jsx3;
  let obj9;
  let tmp43;
  const updateState = module_897.useUpdateState();
  if (module_897.canUpdate()) {
    function onPress() {
      module_897.checkForUpdate();
    }
    let str = "Checking GitHub\u2026";
    let str2 = "CHECKING\u2026";
    let onPress2 = null;
    let num2 = -1;
    if (updateState.phase !== "checking") {
      str = "You are on the newest build.";
      str2 = "CHECK FOR UPDATE";
      onPress2 = onPress;
      num2 = -1;
      if (updateState.phase !== "latest") {
        if (updateState.phase === "available") {
          const build2 = updateState.info.build;
          let str11 = "";
          if (updateState.info.size) {
            const result = updateState.info.size / 1048576;
            const _HermesInternal3 = HermesInternal;
            str11 = " \u00B7 " + result.toFixed(0) + " MB";
          }
          const _HermesInternal4 = HermesInternal;
          str = "Build " + build2 + " is available" + str11 + ".";
          onPress2 = function onPress() {
            module_897.downloadAndInstall();
          };
          str2 = "UPDATE NOW";
          num2 = -1;
        } else if (updateState.phase === "downloading") {
          const build = updateState.info.build;
          const _Math = Math;
          const _HermesInternal2 = HermesInternal;
          str = "Downloading build " + build + "\u2026 " + Math.round(updateState.progress * 100) + "%";
          num2 = updateState.progress;
          str2 = "DOWNLOADING\u2026";
          onPress2 = null;
        } else if (updateState.phase === "ready") {
          const _HermesInternal = HermesInternal;
          str = "Build " + updateState.info.build + " downloaded. Confirm \u201CUpdate\u201D in the Android dialog.";
          onPress2 = function onPress() {
            module_897.downloadAndInstall();
          };
          str2 = "INSTALL";
          num2 = -1;
        } else {
          str = "Tap to look for a newer build.";
          str2 = "CHECK FOR UPDATE";
          onPress2 = onPress;
          num2 = -1;
          if (updateState.phase === "error") {
            str = updateState.message;
            str2 = "TRY AGAIN";
            onPress2 = onPress;
            num2 = -1;
          }
        }
      }
    }
    const notes = (updateState.phase === "available" || updateState.phase === "ready" || updateState.phase === "downloading") && updateState.info.notes;
    const obj = { style: closure_4.card };
    const jsxs = Fragment.jsxs;
    const View = react_native.View;
    const jsxs2 = Fragment.jsxs;
    const View2 = react_native.View;
    const obj2 = { style: closure_4.head, children: items };
    items = [<react-native.Text style={closure_4.label}>{"APP UPDATE"}</react-native.Text>, ];
    const items1 = ["BUILD ", module_897.CURRENT_BUILD];
    items[1] = <react-native.Text style={closure_4.build}>{items1}</react-native.Text>;
    const items2 = [jsxs2(View2, obj2), , , , ];
    const items3 = [closure_4.line, ];
    let tmp26 = updateState.phase === "error";
    const jsx = Fragment.jsx;
    const Text = react_native.Text;
    if (tmp26) {
      tmp26 = { color: module_594.COLORS.danger };
      const obj6 = { color: module_594.COLORS.danger };
    }
    items3[1] = tmp26;
    items2[1] = <Text style={items3}>{str}</Text>;
    let jsxResult = !(!notes);
    if (jsxResult) {
      jsxResult = <react-native.Text style={closure_4.notes} numberOfLines={4}>{notes}</react-native.Text>;
    }
    items2[2] = jsxResult;
    let jsx2Result = num2 >= 0;
    if (jsx2Result) {
      const obj8 = { style: closure_4.track, children: jsx3(View4, obj9) };
      obj9 = { style: items4 };
      items4 = [closure_4.fill, ];
      const _Math2 = Math;
      const jsx2 = Fragment.jsx;
      const View3 = react_native.View;
      jsx3 = Fragment.jsx;
      View4 = react_native.View;
      const _HermesInternal5 = HermesInternal;
      items4[1] = { width: "" + Math.round(num2 * 100) + "%" };
      const obj10 = { width: "" + Math.round(num2 * 100) + "%" };
      jsx2Result = jsx2(View3, obj8);
    }
    items2[3] = jsx2Result;
    const obj11 = { onPress: tmp43, disabled: !onPress2 };
    const jsx4 = Fragment.jsx;
    const Pressable = react_native.Pressable;
    const items5 = [closure_4.btn, , ];
    tmp43 = onPress2;
    if (updateState.phase !== "available") {
      let btnHot;
      if (updateState.phase !== "ready") {
        btnHot = closure_4.btnQuiet;
      }
      items5[1] = btnHot;
      let tmp47 = !onPress2;
      if (tmp47) {
        tmp47 = { opacity: 0.5 };
        const obj12 = { opacity: 0.5 };
      }
      items5[2] = tmp47;
      obj11.style = items5;
      const obj13 = {};
      const items6 = [closure_4.btnText, ];
      const obj14 = {};
      if (updateState.phase !== "available") {
        let accentInk;
        if (updateState.phase !== "ready") {
          accentInk = module_594.COLORS.paper;
        }
        obj14.color = accentInk;
        items6[1] = obj14;
        obj13.style = items6;
        obj13.children = str2;
        obj11.children = tmp49(tmp51, obj13);
        items2[4] = jsx4(Pressable, obj11);
        obj.children = items2;
        return <View {...obj} />;
      }
      accentInk = module_594.COLORS.accentInk;
    }
    btnHot = closure_4.btnHot;
  } else {
    return null;
  }
}
