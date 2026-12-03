// Module ID: 895
// Function ID: 9664
// Name: BodyMap
// Dependencies: [38, 114, 74, 782, 594, 288]
// Exports: BodyLegend, BodyMap

// Module 895 (BodyMap)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_782 from "module_782" /* 782 */;
import module_594 from "module_594" /* 594 */;
import Fragment from "Fragment" /* 288 */;

function Side(polys) {
  let Polygon;
  let constants;
  polys = polys.polys;
  const label = polys.label;
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const jsx = Fragment.jsx;
  items = [<_default viewBox={arg0.viewBox} width="100%" height={200}>{polys.map((points, index) => <Polygon.Polygon key={arg1} points={arg0.pts} fill={fillOf(arg0.level)} stroke={constants.COLORS.card} strokeWidth={0.6} strokeLinejoin="round" />)}</_default>, ];
  items[1] = <react-native.Text style={closure_8.label}>{label}</react-native.Text>;
  return <View style={closure_8.side}>{items}</View>;
}
const _slicedToArray = _interopDefault(_slicedToArray2);
let closure_3 = _interopDefault(module_782);
let items = ["", "rgba(56,189,248,0.3)", "rgba(56,189,248,0.62)", module_594.COLORS.accent];
function fillOf(arg0) {
  let bodyOff;
  if (arg0 === -1) {
    bodyOff = module_594.COLORS.bodyScenery;
  } else if (arg0 === 0) {
    bodyOff = module_594.COLORS.bodyOff;
  } else {
    bodyOff = items[arg0];
  }
  return bodyOff;
}
const StyleSheet = react_native.StyleSheet;
let obj = { fontFamily: module_594.FONT.condensed700, fontSize: 11, letterSpacing: 1.8, color: module_594.COLORS.paperFaint };
const obj2 = { fontFamily: module_594.FONT.condensed700, fontSize: 10, letterSpacing: 1, color: module_594.COLORS.paperDim };
const styles = StyleSheet.create({ row: { flexDirection: "row", justifyContent: "center", gap: 18, marginTop: 16 }, side: { flex: 1, minWidth: 0, alignItems: "center", gap: 10 }, label: obj, legend: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 14 }, legendItem: { flexDirection: "row", alignItems: "center", gap: 5 }, swatch: { width: 10, height: 10, borderRadius: 3 }, legendText: obj2 });

export function BodyMap(viewBoxFront) {
  let back;
  let front;
  viewBoxFront = viewBoxFront.viewBoxFront;
  let str = "-2 -2 104 204";
  ({ front, back } = viewBoxFront);
  if (viewBoxFront !== undefined) {
    str = viewBoxFront;
  }
  const viewBoxBack = viewBoxFront.viewBoxBack;
  let str2 = "-2 -2 104 224";
  if (viewBoxBack !== undefined) {
    str2 = viewBoxBack;
  }
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  items = [<Side label="FRONT" polys={front} viewBox={str} />, ];
  items[1] = <Side label="BACK" polys={back} viewBox={str2} />;
  return <View style={closure_8.row}>{items}</View>;
}
export function BodyLegend() {
  let RN;
  let swatch;
  items = [module_594.COLORS.bodyOff, "NONE"];
  let items1 = [items, , , ];
  const items2 = [items[1], "1\u20133 SETS"];
  items1[1] = items2;
  const items3 = [items[2], "4\u20138"];
  items1[2] = items3;
  const items4 = [items[3], "9+"];
  items1[3] = items4;
  return <react-native.View style={closure_8.legend}>{items1.map((item) => {
    const defaultResult = _slicedToArray.default(item, 2);
    items = [swatch.swatch, { backgroundColor: defaultResult[0] }];
    const jsxs = React.jsxs;
    const View = RN.View;
    const items1 = [<RN.View style={items} />, ];
    items1[1] = <RN.Text style={closure_1_8.legendText}>{defaultResult[1]}</RN.Text>;
    return <View key={defaultResult[1]} style={closure_1_8.legendItem}>{items1}</View>;
  })}</react-native.View>;
}
