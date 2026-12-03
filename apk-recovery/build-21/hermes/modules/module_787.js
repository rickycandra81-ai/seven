// Module ID: 787
// Function ID: 8811
// Dependencies: []

// Module 787
function parsePercentageRGBColor(replaced) {
  const match = regex.exec(replaced);
  if (match) {
    let combined1;
    const tmp4 = match[3];
    const tmp5 = match[5];
    const _HermesInternal2 = HermesInternal;
    const tmp8 = percentTo255(match[1]);
    const tmp10 = percentTo255(tmp4);
    const combined = "" + tmp8 + ", " + tmp10 + ", " + percentTo255(tmp5);
    if (match[7]) {
      const _HermesInternal4 = HermesInternal;
      combined1 = "rgba(" + combined + ", " + parseAlpha(tmp6) + ")";
    } else {
      const _HermesInternal3 = HermesInternal;
      combined1 = "rgb(" + combined + ")";
    }
    return combined1;
  } else {
    const _console = console;
    const _HermesInternal = HermesInternal;
    console.warn("\"" + replaced + "\" is not a valid percentage rgb/rgba color");
    return replaced;
  }
}
const re0 = /^rgba?\(\s*(100%|\d{1,2}(\.\d+)?%)\s*,\s*(100%|\d{1,2}(\.\d+)?%)\s*,\s*(100%|\d{1,2}(\.\d+)?%)\s*(?:,\s*(1|0(\.\d+)?|100%|\d{1,2}(\.\d+)?%)\s*)?\)$/;
function percentTo255(match) {
  return Math.round(parseFloat(match) * 2.55);
}
function parseAlpha(match) {
  let result;
  const endsWithResult = match.endsWith("%");
  const parsed = parseFloat(match);
  if (endsWithResult) {
    result = parsed / 100;
  } else {
    result = parsed;
  }
  return result;
}
function convertPercentageColor(str) {
  if (typeof str !== "string") {
    return str;
  } else {
    const replaced = str.replace(/\s/g, "");
    let tmp3 = str;
    if (regex.test(replaced)) {
      tmp3 = parsePercentageRGBColor(replaced);
    }
    return tmp3;
  }
}

export const RGB_RGBA_PATTERN = closure_0;
export { convertPercentageColor };
