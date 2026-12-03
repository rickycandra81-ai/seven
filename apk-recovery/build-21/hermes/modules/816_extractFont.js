// Module ID: 816
// Function ID: 9164
// Name: extractFont
// Dependencies: [114, 799, 805, 288]
// Exports: setTSpan

// Module 816 (extractFont)
import react from "react" /* 114 */;
import module_799_mod from "module_799" /* 799 */;
import warnOnce from "warnOnce" /* 805 */;
import Fragment from "Fragment" /* 288 */;

let tmp4;
function extractSingleFontFamily(fontFamily) {
  let replaced = null;
  if (fontFamily) {
    const str = fontFamily.split(closure_7)[0];
    const str3 = str.replace(closure_5, "");
    replaced = str3.replace(closure_6, "");
  }
  return replaced;
}
function parseFontString(font) {
  let num3;
  let str;
  let str2;
  if (hasOwnProperty.call(closure_8, font)) {
    return closure_8[font];
  } else {
    const match = regex.exec(font);
    if (match) {
      const obj = /bold/;
      const obj2 = /italic/;
      const match1 = obj.exec(match[1]);
      const obj3 = { fontSize: num3, fontWeight: str2, fontStyle: str, fontFamily: extractSingleFontFamily(match[3]) };
      num3 = match[2];
      const match2 = obj2.exec(match[1]);
      const tmp7 = closure_8;
      if (!num3) {
        num3 = 12;
      }
      str = "normal";
      str2 = "normal";
      if (match1) {
        str2 = "bold";
      }
      if (match2) {
        str = "italic";
      }
      tmp7[font] = obj3;
      return closure_8[font];
    } else {
      closure_8[font] = null;
      return null;
    }
  }
}
function extractFont(propsAndStylesResult) {
  let fontFeatureSettings;
  let fontVariantLigatures;
  let fontVariationSettings;
  let kerning;
  let letterSpacing;
  let textAnchor;
  let textDecoration;
  let wordSpacing;
  const font = propsAndStylesResult.font;
  const obj = { fontData: propsAndStylesResult.fontData, fontStyle: propsAndStylesResult.fontStyle, fontVariant: propsAndStylesResult.fontVariant, fontWeight: propsAndStylesResult.fontWeight, fontStretch: propsAndStylesResult.fontStretch, fontSize: propsAndStylesResult.fontSize, fontFamily: extractSingleFontFamily(propsAndStylesResult.fontFamily), textAnchor, textDecoration, letterSpacing, wordSpacing, kerning, fontFeatureSettings, fontVariantLigatures, fontVariationSettings };
  ({ textAnchor, textDecoration, letterSpacing, wordSpacing, kerning, fontFeatureSettings, fontVariantLigatures, fontVariationSettings } = propsAndStylesResult);
  let tmp2 = font;
  const pickNotNilResult = warnOnce.pickNotNil(obj);
  if (typeof font === "string") {
    tmp2 = parseFontString(font);
  }
  const obj2 = {};
  const merged = Object.assign(tmp2);
  const merged1 = Object.assign(pickNotNilResult);
  return obj2;
}
function getChild(arg0) {
  if (typeof arg0 !== "string") {
    if (typeof arg0 !== "number") {
      return arg0;
    }
  }
  return <closure_9>{String(arg0)}</closure_9>;
}
function extractText(children, arg1) {
  let StringResult;
  children = children.children;
  if (typeof children !== "string") {
    let mapped;
    if (typeof children !== "number") {
      const Children = react.Children;
      if (Children.count(children) > 1) {
        const Children1 = react.Children;
        mapped = Children1.map(children, getChild);
      } else {
        const _Array = Array;
        mapped = children;
      }
    }
    const obj2 = { content: StringResult, children: mapped, inlineSize: tmp6, baselineShift: tmp7, verticalAlign: tmp8, alignmentBaseline: tmp9, font: extractFont(children), x: module_799.default(tmp), y: module_799.default(tmp2), dx: module_799.default(tmp3), dy: module_799.default(tmp4), rotate: module_799.default(tmp5) };
    StringResult = null;
    if (mapped === null) {
      const _String2 = String;
      StringResult = String(children);
    }
    return obj2;
  }
  let jsxResult = null;
  if (arg1) {
    const _String = String;
    const jsx = Fragment.jsx;
    jsxResult = <closure_9>{String(children)}</closure_9>;
  }
  mapped = jsxResult;
}
let module_799 = module_799_mod;
if (!module_799) {
  let obj2 = { default: module_799 };
  tmp4 = obj2;
} else {
  tmp4 = module_799;
}
module_799 = tmp4;
const re4 = /^\s*((?:(?:normal|bold|italic)\s+)*)(?:(\d+(?:\.\d+)?(?:%|px|em|pt|pc|mm|cm|in]))*(?:\s*\/.*?)?\s+)?\s*"?([^"]*)/i;
const re5 = /^[\s"']*/;
const re6 = /[\s"']*$/;
const re7 = /\s*,\s*/g;
let closure_8 = {};

export default extractText;
export { extractFont };
export function setTSpan(arg0) {
  let closure_9 = arg0;
}
