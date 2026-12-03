// Module ID: 637
// Function ID: 7616
// Name: encodeURLChars
// Dependencies: [636]
// Exports: asUrl, encodeURLChars, isUrl

// Module 637 (encodeURLChars)
import format from "format" /* 636 */;

function encodePathChars(text) {
  let replaced = text;
  if (text.indexOf("%") !== -1) {
    replaced = text.replace(closure_1, "%25");
  }
  let replaced1 = replaced;
  if (replaced.indexOf("\\") !== -1) {
    replaced1 = replaced.replace(closure_2, "%5C");
  }
  let replaced2 = replaced1;
  if (replaced1.indexOf("\n") !== -1) {
    replaced2 = replaced1.replace(closure_3, "%0A");
  }
  let replaced3 = replaced2;
  if (replaced2.indexOf("\r") !== -1) {
    replaced3 = replaced2.replace(closure_4, "%0D");
  }
  let replaced4 = replaced3;
  if (replaced3.indexOf("\t") !== -1) {
    replaced4 = replaced3.replace(closure_5, "%09");
  }
  let replaced5 = replaced4;
  if (replaced4.indexOf(" ") !== -1) {
    replaced5 = replaced4.replace(closure_8, "%20");
  }
  return replaced5;
}
const re1 = /%/g;
const re2 = /\\/g;
const re3 = /\n/g;
const re4 = /\r/g;
const re5 = /\t/g;
const re6 = /\?/g;
const re7 = /#/g;
const re8 = / /g;

export function encodeURLChars(str) {
  const resolveResult = format.resolve(str);
  let text = resolveResult;
  if (str.charAt(str.length - 1) === "/") {
    text = resolveResult;
    if (resolveResult[resolveResult.length - 1] !== format.sep) {
      text = `${arr}/`;
    }
  }
  const arr2 = encodePathChars(text);
  let replaced = arr2;
  if (arr2.indexOf("?") !== -1) {
    replaced = arr2.replace(closure_6, "%3F");
  }
  let replaced1 = replaced;
  if (replaced.indexOf("#") !== -1) {
    replaced1 = replaced.replace(closure_7, "%23");
  }
  return replaced1;
}
export function isUrl(arg0) {
  try {
    const _URL = URL;
    const self = this;
    const self2 = this;
    const uRL = new URL(arg0);
    return uRL;
  } catch (err) {
    return false;
  }
}
export function asUrl(defaultResult) {
  try {
    const _URL = URL;
    const self = this;
    const self2 = this;
    const uRL = new URL(defaultResult);
    uRL.hash = "";
    return uRL;
  } catch (err) {
    return null;
  }
}
