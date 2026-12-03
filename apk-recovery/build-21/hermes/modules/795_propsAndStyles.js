// Module ID: 795
// Function ID: 8947
// Name: propsAndStyles
// Dependencies: [796, 798, 800, 804, 797, 805]
// Exports: extract, withoutXY

// Module 795 (propsAndStyles)
import _mod796 from "module_796" /* 796 */;
import _mod797 from "module_797" /* 797 */;
import _mod798 from "module_798" /* 798 */;
import transformsArrayToProps2 from "transformsArrayToProps" /* 800 */;
import react_native from "react-native" /* 804 */;
import warnOnce from "warnOnce" /* 805 */;

function propsAndStyles(props) {
  const style = props.style;
  let tmp2 = props;
  if (style) {
    const _Array = Array;
    let applyResult = style;
    const obj = {};
    if (Array.isArray(style)) {
      const _Object = Object;
      const items = [{}];
      HermesBuiltin.arraySpread(items, style, 1);
      const _Object2 = Object;
      applyResult = HermesBuiltin.apply(assign, items, Object);
    }
    const merged = Object.assign(applyResult);
    const merged1 = Object.assign(props);
    tmp2 = obj;
  }
  return tmp2;
}
function getMarker(markerEnd) {
  const tmp = markerEnd;
  if (tmp) {
    const match = markerEnd.match(warnOnce.idPattern);
    let tmp4;
    if (match) {
      tmp4 = match[1];
    }
    return tmp4;
  }
}
function extractProps(markerMid, self) {
  let accessibilityLabel;
  let accessible;
  let clipPath;
  let clipRule;
  let display;
  let filter;
  let id;
  let marker;
  let markerStart;
  let mask;
  let onLayout;
  let opacity;
  let testID;
  ({ id, opacity, onLayout, clipPath, clipRule, display, mask, filter, marker, markerStart } = markerMid);
  if (markerStart === undefined) {
    markerStart = marker;
  }
  markerMid = markerMid.markerMid;
  if (markerMid === undefined) {
    markerMid = marker;
  }
  let markerEnd = markerMid.markerEnd;
  if (markerEnd === undefined) {
    markerEnd = marker;
  }
  ({ testID, accessibilityLabel, accessible } = markerMid);
  const obj = {};
  const items = [];
  react_native.default(obj, markerMid, self);
  module_796.default(obj, markerMid, items);
  module_798.default(obj, markerMid, items);
  if (markerMid.color) {
    obj.color = markerMid.color;
  }
  if (items.length) {
    obj.propList = items;
  }
  const defaultResult3 = transformsArrayToProps.default(markerMid);
  if (defaultResult3 !== null) {
    obj.matrix = defaultResult3;
  }
  if (opacity != null) {
    obj.opacity = module_797.default(opacity);
  }
  if (display != null) {
    let str2;
    if (display === "none") {
      str2 = "none";
    }
    obj.display = str2;
  }
  if (onLayout) {
    obj.onLayout = onLayout;
  }
  if (markerStart) {
    obj.markerStart = getMarker(markerStart);
  }
  if (markerMid) {
    obj.markerMid = getMarker(markerMid);
  }
  if (markerEnd) {
    obj.markerEnd = getMarker(markerEnd);
  }
  if (id) {
    const _String = String;
    obj.name = String(id);
  }
  if (testID) {
    obj.testID = testID;
  }
  if (accessibilityLabel) {
    obj.accessibilityLabel = accessibilityLabel;
  }
  if (accessible) {
    obj.accessible = accessible;
  }
  if (clipRule) {
    let num = 1;
    if (closure_6[clipRule] === 0) {
      num = 0;
    }
    obj.clipRule = num;
  }
  if (clipPath) {
    const match = clipPath.match(warnOnce.idPattern);
    if (match) {
      obj.clipPath = match[1];
    } else {
      const _console = console;
      console.warn(`Invalid \`clipPath\` prop, expected a clipPath like "#id", but got: "${clipPath}"`);
    }
  }
  if (mask) {
    const match1 = mask.match(warnOnce.idPattern);
    if (match1) {
      obj.mask = match1[1];
    } else {
      const _console2 = console;
      console.warn(`Invalid \`mask\` prop, expected a mask like "#id", but got: "${mask}"`);
    }
  }
  if (filter) {
    const match2 = filter.match(warnOnce.idPattern);
    if (match2) {
      obj.filter = match2[1];
    } else {
      const _console3 = console;
      console.warn(`Invalid \`filter\` prop, expected a filter like "#id", but got: "${filter}"`);
    }
  }
  return obj;
}
const module_796 = _interopDefault(_mod796);
const module_798 = _interopDefault(_mod798);
const transformsArrayToProps = _interopDefault(transformsArrayToProps2);
const react_native2 = _interopDefault(react_native);
const module_797 = _interopDefault(_mod797);
let closure_6 = { evenodd: 0, nonzero: 1 };

export default extractProps;
export { propsAndStyles };
export function extract(self, props) {
  return extractProps(propsAndStyles(props), self);
}
export function withoutXY(self, props) {
  const obj = {};
  const merged = Object.assign(propsAndStyles(props));
  obj["x"] = null;
  obj["y"] = null;
  return extractProps(obj, self);
}
