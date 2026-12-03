// Module ID: 569
// Function ID: 6919
// Dependencies: [38, 570, 580, 114, 583, 74, 592, 595, 596, 597, 780, 593, 598, 781, 906, 619, 594, 897, 288, 927, 928, 929, 930, 931, 932]

// Module 569
import AssetRegistry from "AssetRegistry" /* 927 */;
import AssetRegistry2 from "AssetRegistry" /* 928 */;
import AssetRegistry3 from "AssetRegistry" /* 929 */;
import AssetRegistry4 from "AssetRegistry" /* 930 */;
import AssetRegistry5 from "AssetRegistry" /* 931 */;
import AssetRegistry6 from "AssetRegistry" /* 932 */;
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import module_570 from "module_570" /* 570 */;
import module_580 from "module_580" /* 580 */;
import react from "react" /* 114 */;
import module_583 from "module_583" /* 583 */;
import react_native from "react-native" /* 74 */;
import CelebrateOverlay_mod from "CelebrateOverlay" /* 592 */;
import PRToast from "PRToast" /* 595 */;
import PressBanner from "PressBanner" /* 596 */;
import Header from "Header" /* 597 */;
import TabBar from "TabBar" /* 780 */;
import module_593 from "module_593" /* 593 */;
import closure_14 from "P" /* 598 */;
import ProgressScreen from "ProgressScreen" /* 781 */;
import TodayScreen from "TodayScreen" /* 906 */;
import restRemaining from "restRemaining" /* 619 */;
import module_594 from "module_594" /* 594 */;
import module_897 from "module_897" /* 897 */;
import Fragment from "Fragment" /* 288 */;

let Alert;

let tmp4;
function App() {
  const obj = { Barlow_400Regular: AssetRegistry, Barlow_500Medium: AssetRegistry2, Barlow_600SemiBold: AssetRegistry3, BarlowCondensed_600SemiBold: AssetRegistry4, BarlowCondensed_700Bold: AssetRegistry5, BarlowCondensed_800ExtraBold: AssetRegistry6 };
  let first = _slicedToArray.default(module_570.useFonts(obj), 1)[0];
  const jsxs = Fragment.jsxs;
  const SafeAreaProvider = module_583.SafeAreaProvider;
  const items = [<module_580.StatusBar style="light" />, ];
  const jsx = Fragment.jsx;
  const View = react_native.View;
  const obj4 = { flex: 1, backgroundColor: module_594.COLORS.ink };
  if (first) {
    const jsx2 = Fragment.jsx;
    const StoreProvider = restRemaining.StoreProvider;
    const obj5 = { children: <Shell /> };
    first = jsx2(StoreProvider, obj5);
  }
  items[1] = <View style={obj4}>{first}</View>;
  return <SafeAreaProvider>{items}</SafeAreaProvider>;
}
function Shell() {
  let actions;
  let jsxResult;
  let obj7;
  let state;
  const store = restRemaining.useStore();
  ({ state, actions } = store);
  const rect = module_583.useSafeAreaInsets();
  const length = module_593.DAYS[state.day - 1].exs.length;
  const effect = react.useEffect(() => {
    if (module_897.canUpdate()) {
      module_897.pruneDownloads();
      const checkForUpdateResult = module_897.checkForUpdate();
      checkForUpdateResult.then((phase) => {
        if (phase.phase === "available") {
          Alert = Alert.Alert;
          let str2 = "";
          const _alert = Alert.alert;
          const build = phase.info.build;
          if (phase.info.notes) {
            const notes = phase.info.notes;
            str2 = `

        ${arr.slice(0, 300)}`;
          }
          const _HermesInternal = HermesInternal;
          const items = [{ text: "Later", style: "cancel" }, ];
          const obj = {
            text: "Update",
            onPress() {
                module_897.downloadAndInstall();
              }
          };
          items[1] = obj;
          _alert("Update available", "Build " + build + " is ready." + str2, items);
        }
      });
    }
  }, []);
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  let items = [, , , , , ];
  const obj2 = { flex: 1, paddingTop: rect.top };
  items[0] = <Header.Header onReset={actions.resetDay} />;
  const jsx = Fragment.jsx;
  const View2 = react_native.View;
  if (state.tab === "progress") {
    jsxResult = <ProgressScreen.ProgressScreen />;
  } else {
    jsxResult = <TodayScreen.TodayScreen />;
  }
  items[1] = <View2 style={{ flex: 1 }}>{jsxResult}</View2>;
  const jsx2 = Fragment.jsx;
  const View3 = react_native.View;
  const obj5 = { style: { paddingBottom: Math.max(rect.bottom, 12) }, children: <TabBar.TabBar {...obj7} /> };
  ({ paddingBottom: Math.max(rect.bottom, 12) });
  obj7 = { tab: state.tab, onPick: actions.setTab };
  items[2] = jsx2(View3, obj5);
  let jsxResult1 = !(!state.pressingId);
  if (jsxResult1) {
    jsxResult1 = <PressBanner.PressBanner label={state.pressLabel} />;
  }
  items[3] = jsxResult1;
  const jsxResult2 = !state.pressingId && state.toast && <PRToast.PRToast toast={state.toast} />;
  items[4] = jsxResult2;
  let celebrate = state.celebrate;
  if (celebrate) {
    const jsx3 = Fragment.jsx;
    CelebrateOverlay = CelebrateOverlay.CelebrateOverlay;
    const obj10 = { day: state.day, nextDay: closure_14.nextOpenDay(state, state.day), total: length, onDismiss: actions.dismiss };
    celebrate = jsx3(CelebrateOverlay, obj10);
  }
  items[5] = celebrate;
  return <View style={obj2}>{items}</View>;
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj2 = { default: _slicedToArray };
  tmp4 = obj2;
} else {
  tmp4 = _slicedToArray;
}
_slicedToArray = tmp4;
let CelebrateOverlay = CelebrateOverlay_mod;

export default App;
