// Module ID: 860
// Function ID: 9408
// Dependencies: [114, 74, 786, 797]

// Module 860
import react2 from "react" /* 114 */;
import _mod786 from "module_786" /* 786 */;
import _mod797 from "module_797" /* 797 */;
import react_native from "react-native" /* 74 */;

function extractFeFlood(arg0) {
  let floodColor;
  let floodOpacity;
  const obj = {};
  ({ floodColor, floodOpacity } = arg0);
  if (floodColor != null) {
    if (!floodColor) {
      let defaultResult;
      if (typeof floodColor !== "number") {
        defaultResult = action;
      }
      obj.floodColor = defaultResult;
    }
    defaultResult = module_786.default(floodColor);
  } else {
    obj.floodColor = action;
  }
  if (floodOpacity != null) {
    obj.floodOpacity = module_797.default(floodOpacity);
  }
  return obj;
}
let react = _interopDefault(react2);
const module_786 = _interopDefault(_mod786);
const module_797 = _interopDefault(_mod797);
const re3 = /\s+/;
function extractFilter(props) {
  const size = { x: props.x, y: props.y, width: props.width, height: props.height, result: props.result };
  return size;
}
function extractIn(props) {
  if (props.in) {
    return { in1: props.in };
  } else {
    return {};
  }
}
function extractFeBlend(props) {
  const obj = {};
  if (props.in2) {
    obj.in2 = props.in2;
  }
  if (props.mode) {
    obj.mode = props.mode;
  }
  return obj;
}
function extractFeColorMatrix(props) {
  const obj = {};
  if (props.values !== undefined) {
    const _Array = Array;
    const values = props.values;
    if (Array.isArray(props.values)) {
      obj.values = values.map((item) => {
        let parsed = item;
        if (typeof item !== "number") {
          const _parseFloat = parseFloat;
          parsed = parseFloat(item);
        }
        return parsed;
      });
    } else if (typeof values === "number") {
      const items = [props.values];
      obj.values = items;
    } else if (typeof props.values === "string") {
      const str4 = props.values;
      const parts = str4.split(closure_3);
      let _parseFloat = parseFloat;
      const mapped = parts.map(parseFloat);
      obj.values = mapped.filter((item) => !isNaN(item));
    } else {
      const _console = console;
      console.warn("Invalid value for FeColorMatrix `values` prop");
    }
  }
  if (props.type) {
    obj.type = props.type;
  }
  return obj;
}
function extractFeComposite(props) {
  let tmp;
  let tmp2;
  let tmp3;
  const obj = { in1: tmp, in2: tmp2, operator1: tmp3 };
  tmp = props.in || "";
  const items = ["k1", "k2", "k3", "k4"];
  tmp2 = props.in2 || "";
  tmp3 = props.operator || "over";
  const item = items.forEach((item) => {
    if (props[item] !== undefined) {
      const _Number = Number;
      obj[item] = Number(props[item]) || 0;
      Number(props[item]) || 0;
    }
  });
  return obj;
}
const action = { type: 0, payload: react_native.processColor("black") };
function extractFeGaussianBlur(props) {
  const obj = {};
  if (Array.isArray(props.stdDeviation)) {
    const _Number5 = Number;
    obj.stdDeviationX = Number(props.stdDeviation[0]) || 0;
    const _Number6 = Number;
    Number(props.stdDeviation[0]) || 0;
    obj.stdDeviationY = Number(props.stdDeviation[1]) || 0;
    Number(props.stdDeviation[1]) || 0;
  } else {
    if (typeof props.stdDeviation === "string") {
      const str2 = props.stdDeviation;
      if (str2.match(closure_3)) {
        const str4 = props.stdDeviation;
        const parts = str4.split(closure_3);
        const _Number3 = Number;
        obj.stdDeviationX = Number(parts[0]) || 0;
        const _Number4 = Number;
        Number(parts[0]) || 0;
        obj.stdDeviationY = Number(parts[1]) || 0;
        Number(parts[1]) || 0;
      }
    }
    if (typeof props.stdDeviation === "number") {
      const _Number = Number;
      obj.stdDeviationX = Number(props.stdDeviation) || 0;
      const _Number2 = Number;
      Number(props.stdDeviation) || 0;
      obj.stdDeviationY = Number(props.stdDeviation) || 0;
      Number(props.stdDeviation) || 0;
    }
  }
  if (props.edgeMode) {
    obj.edgeMode = props.edgeMode;
  }
  return obj;
}
function extractFeMerge(props, parent) {
  let mapped;
  let num;
  react = parent;
  const nodes = [];
  if (props.children) {
    const Children = react.default.Children;
    mapped = Children.map(props.children, (arg0) => {
      const _default = parent.default;
      const obj = { parent };
      return _default.cloneElement(arg0, obj);
    });
  } else {
    mapped = [];
  }
  const length = mapped.length;
  for (let num = 0; num < length; num = num + 1) {
    let str = mapped[num].props.in;
    let push = nodes.push;
    if (!str) {
      str = "";
    }
    let arr = push(str);
  }
  return { nodes };
}

export default extractFeFlood;
export { extractFilter };
export { extractIn };
export { extractFeBlend };
export { extractFeColorMatrix };
export { extractFeComposite };
export { extractFeGaussianBlur };
export { extractFeMerge };
