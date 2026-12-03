// Module ID: 298
// Function ID: 4376
// Dependencies: [76, 299, 288, 114]

// Module 298
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import AndroidProgressBar2 from "AndroidProgressBar" /* 299 */;
import Fragment from "Fragment" /* 288 */;
import react from "react" /* 114 */;

let closure_0 = ["ref", "styleAttr", "indeterminate", "animating"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const AndroidProgressBar = _interopDefault(AndroidProgressBar2);
function ProgressBarAndroid(styleAttr) {
  styleAttr = styleAttr.styleAttr;
  let str = "Normal";
  const ref = styleAttr.ref;
  if (styleAttr !== undefined) {
    str = styleAttr;
  }
  const indeterminate = styleAttr.indeterminate;
  let flag = true;
  if (indeterminate !== undefined) {
    flag = indeterminate;
  }
  const animating = styleAttr.animating;
  let flag2 = true;
  if (animating !== undefined) {
    flag2 = animating;
  }
  const jsx = Fragment.jsx;
  const obj = { styleAttr: str, indeterminate: flag, animating: flag2 };
  const merged = Object.assign(_objectWithoutProperties.default(styleAttr, closure_0));
  obj["ref"] = ref;
  return <_default styleAttr={str} indeterminate={flag} animating={flag2} />;
}

export default ProgressBarAndroid;
