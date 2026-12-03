// Module ID: 920
// Function ID: 10037
// Name: DemoImage
// Dependencies: [38, 909, 114, 74, 921, 594, 288]
// Exports: DemoImage, prefetchDemos

// Module 920 (DemoImage)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import module_909_mod from "module_909" /* 909 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import photoFallback from "photoFallback" /* 921 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

let obj3;
let obj4;
let obj5;
let obj6;
let tmp3;
function PhotoPair(uri) {
  const id = uri.id;
  const b = uri.b;
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const items = [, ];
  items[0] = <module_909.Image recyclingKey={`${id}0`} source={{ uri: arg0.a }} style={closure_6.photo} contentFit="cover" transition={0} cachePolicy="disk" />;
  items[1] = <module_909.Image recyclingKey={`${id}1`} source={{ uri: b }} style={closure_6.photo} contentFit="cover" transition={0} cachePolicy="disk" />;
  return <View key={id} style={closure_6.pair}>{items}</View>;
}
function Empty(children) {
  return <react-native.View style={closure_6.empty}><react-native.Text style={closure_6.emptyText}>{arg0.text}</react-native.Text></react-native.View>;
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let module_909 = module_909_mod;
const StyleSheet = react_native.StyleSheet;
const obj2 = { demo: { width: "100%", aspectRatio: 1.3333333333333333, borderRadius: 14, backgroundColor: "#fff" }, pair: { flexDirection: "row", gap: 2, borderRadius: 14, overflow: "hidden" }, photo: { flex: 1, aspectRatio: 0.75, backgroundColor: "#222" }, empty: obj3, emptyText: obj4, cover: obj5, coverText: obj6, tag: { position: "absolute", left: 8, bottom: 8, fontFamily: module_594.FONT.condensed700, fontSize: 9, letterSpacing: 1.1, color: "rgba(11,13,16,0.6)", backgroundColor: "rgba(255,255,255,0.85)", paddingVertical: 4, paddingHorizontal: 6, borderRadius: 5, overflow: "hidden" } };
obj4 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.5, color: module_594.COLORS.paperFaint };
obj5 = {};
const create = StyleSheet.create;
obj3 = { height: 120, borderRadius: 14, backgroundColor: module_594.COLORS.inner, alignItems: "center", justifyContent: "center" };
const merged = Object.assign(react_native.StyleSheet.absoluteFillObject);
obj5["borderRadius"] = 14;
obj5["backgroundColor"] = module_594.COLORS.inner;
obj5["alignItems"] = "center";
obj5["justifyContent"] = "center";
obj6 = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.5, color: module_594.COLORS.paperFaint };
let closure_6 = create(obj2);

export function DemoImage(name) {
  let closure_1;
  let items2;
  let obj14;
  let tmp;
  name = name.name;
  const demoForResult = photoFallback.demoFor(name);
  _slicedToArray = demoForResult;
  let str = "loading";
  const useState = react.useState;
  if (demoForResult.kind === "bundled") {
    str = "ok";
  }
  const defaultResult = _slicedToArray.default(useState(str), 2);
  const first = defaultResult[0];
  module_909 = defaultResult[1];
  const items = [, ];
  ({ key: arr[0], kind: arr[1] } = demoForResult);
  const effect = react.useEffect(() => {
    let str = "loading";
    const tmp = closure_1;
    if (demoForResult.kind === "bundled") {
      str = "ok";
    }
    tmp(str);
  }, items);
  if (demoForResult.kind === "none") {
    return <Empty text="NO DEMO GIF FOR THIS MOVE" />;
  } else if (demoForResult.kind === "bundled") {
    const obj4 = { position: "relative" };
    ({ key: obj9.recyclingKey, module: obj9.source } = demoForResult);
    const jsxs = Fragment.jsxs;
    const View2 = react_native.View;
    const items1 = [<module_909.Image key={demoForResult.key} style={closure_6.demo} contentFit="contain" transition={0} accessibilityLabel={name} />, ];
    items1[1] = <react-native.Text style={closure_6.tag}>{"BUNDLED"}</react-native.Text>;
    return <View2 style={obj4}>{items1}</View2>;
  } else if (demoForResult.kind === "pair") {
    ({ key: obj6.id, a: obj6.a, b: obj6.b } = demoForResult);
    return <PhotoPair />;
  } else if (first === "error") {
    const photoFallbackResult = photoFallback.photoFallback(name);
    const jsx2 = Fragment.jsx;
    if (photoFallbackResult) {
      const obj11 = { id: `alt:${tmp.key}` };
      ({ a: obj5.a, b: obj5.b } = photoFallbackResult);
      return jsx2(PhotoPair, obj11);
    } else {
      const obj12 = { text: "DEMO UNAVAILABLE OFFLINE" };
      return jsx2(Empty, obj12);
    }
  } else {
    const obj13 = { style: obj14, children: items2 };
    const jsxs2 = Fragment.jsxs;
    const View3 = react_native.View;
    items2 = [
      <module_909.Image key={demoForResult.key} recyclingKey={demoForResult.key} source={{ uri: demoForResult.uri }} style={closure_6.demo} contentFit="contain" transition={0} cachePolicy="disk" accessibilityLabel={name} onLoad={function onLoad() {
          return closure_1("ok");
        }} onError={function onError() {
          return closure_1("error");
        }} />,
  ,

    ];
    let jsxResult = first === "loading";
    obj14 = { position: "relative" };
    const obj29 = { uri: demoForResult.uri };
    if (jsxResult) {
      const jsx = Fragment.jsx;
      const View = react_native.View;
      jsxResult = <View style={closure_6.cover}><react-native.Text style={closure_6.coverText}>{"LOADING DEMO\u2026"}</react-native.Text></View>;
    }
    items2[1] = jsxResult;
    const jsxResult1 = first === "ok" && <react-native.Text style={closure_6.tag}>{demoForResult.source}</react-native.Text>;
    items2[2] = jsxResult1;
    return jsxs2(View3, obj13);
  }
}
export function prefetchDemos(arr) {
  const mapped = arr.map((item) => photoFallback.demoFor(item));
  const reduced = mapped.reduce((arr, kind) => {
    if (kind.kind === "gif") {
      arr.push(kind.uri);
    }
    if (kind.kind === "pair") {
      arr.push(kind.a, kind.b);
    }
    return arr;
  }, []);
  if (reduced.length) {
    const Image = module_909.Image;
    const obj = { cachePolicy: "disk" };
    const prefetchResult = Image.prefetch(reduced, obj);
    prefetchResult.catch(() => {

    });
  }
}
