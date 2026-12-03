// Module ID: 820
// Function ID: 9187
// Dependencies: []

// Module 820
function extractViewBox(arg0) {
  let preserveAspectRatio;
  let str5;
  let tmp5;
  let viewBox;
  ({ viewBox, preserveAspectRatio } = arg0);
  if (viewBox) {
    const _Array = Array;
    let parts = viewBox;
    if (!Array.isArray(viewBox)) {
      const str = viewBox.trim();
      const str3 = str.replace(/,/g, " ");
      parts = str3.split(closure_2);
    }
    const _Number = Number;
    const mapped = parts.map(Number);
    if (mapped.length === 4) {
      const _isNaN = isNaN;
      if (!mapped.some(isNaN)) {
        let parts1;
        if (preserveAspectRatio) {
          const str4 = preserveAspectRatio.trim();
          parts1 = str4.split(closure_2);
        } else {
          parts1 = [];
        }
        const obj = { vbWidth: mapped[2], vbHeight: mapped[3], align: str5, meetOrSlice: closure_0[tmp5] || 0 };
        [obj.minX, obj.minY] = mapped;
        str5 = closure_1[parts1[0]];
        tmp5 = parts1[1];
        if (!str5) {
          str5 = "xMidYMid";
        }
        return obj;
      }
    }
    const _console = console;
    console.warn(`Invalid \`viewBox\` prop:${viewBox}`);
    return null;
  } else {
    return null;
  }
}
let closure_0 = { meet: 0, slice: 1, none: 2 };
const items = ["xMinYMin", "xMidYMin", "xMaxYMin", "xMinYMid", "xMidYMid", "xMaxYMid", "xMinYMax", "xMidYMax", "xMaxYMax", "none"];
let closure_1 = items.reduce((acc, item) => {
  acc[item] = item;
  return acc;
}, {});
const re2 = /\s+/;

export default extractViewBox;
export const meetOrSliceTypes = closure_0;
export const alignEnum = closure_1;
